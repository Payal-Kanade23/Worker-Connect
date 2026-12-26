
import os
from pathlib import Path

from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain.tools import tool
from langchain_chroma import Chroma
from langchain_community.document_loaders import DirectoryLoader, TextLoader
from langchain_groq import ChatGroq
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.messages import SystemMessage, HumanMessage

from .db_tools import create_db_tools

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
DOCS_DIR = BASE_DIR / "docs"
CHROMA_DIR = str(BASE_DIR / "chroma_db")

# --------------------------------------------------------------------------
# Model + embeddings (created once)
# --------------------------------------------------------------------------
llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0)

GENERAL_PROMPT = """
You are the friendly Worker Connect assistant.

Answer greetings and general questions naturally.
If the user asks about private bookings, profiles, payments,
or Worker Connect policies, do not guess or invent records.
Those questions must be handled by the appropriate tools.
"""

def general_answer(question: str) -> str:
    response = llm.invoke([
        SystemMessage(content=GENERAL_PROMPT),
        HumanMessage(content=question),
    ])
    return response.content

embeddings = OpenAIEmbeddings(
    model="jina-embeddings-v2-base-en",
    base_url="https://api.jina.ai/v1",
    api_key=os.getenv("JINA_API_KEY"),
    tiktoken_enabled=False,
    check_embedding_ctx_length=False,
)

# --------------------------------------------------------------------------
# Vector store (indexed once, reused afterwards)
# --------------------------------------------------------------------------
vector_store = Chroma(
    collection_name="worker_connect_docs",
    embedding_function=embeddings,
    persist_directory=CHROMA_DIR,
)

if vector_store._collection.count() == 0:
    documents = DirectoryLoader(
        str(DOCS_DIR),
        glob="**/*.md",
        loader_cls=TextLoader,
        loader_kwargs={"encoding": "utf-8"},
    ).load()
    splits = RecursiveCharacterTextSplitter(
        chunk_size=1000, chunk_overlap=200
    ).split_documents(documents)
    if splits:
        vector_store.add_documents(splits)
    print(f"Indexed {len(documents)} files into {len(splits)} chunks")

retriever = vector_store.as_retriever(search_kwargs={"k": 4})


# --------------------------------------------------------------------------
# RAG as a tool: the agent decides when it needs the documentation
# --------------------------------------------------------------------------
@tool
def search_docs(query: str) -> str:
    """Search the Worker Connect documentation (features, policies, how-tos).
    Use this for questions about how the platform works, e.g. how to book a worker."""
    docs = retriever.invoke(query)
    if not docs:
        return "No relevant documentation found."
    return "\n\n".join(d.page_content for d in docs)


SYSTEM_PROMPT = """
You are the Worker Connect assistant.

- For questions about the authenticated user's name, email, phone,
  or profile, always call user_detail.
- Answer personal-data questions using the returned database result.
- If the tool returns no records, clearly say that the user's profile
  information could not be found.
- Never invent an email address.
- Never reveal passwords or password hashes.
- Use search_docs for platform documentation and policies.
- Use booking tools for booking-related questions.
"""

def build_agent(user_id: str, role: str):
    # user_id and role MUST come from verified backend auth (JWT/session),
    # never from the chat message or the model.
    db_tools = create_db_tools(user_id=user_id, role=role) or []
    return create_agent(
        model=llm,
        tools=[search_docs, *db_tools],
        system_prompt=SYSTEM_PROMPT,
    )


# --------------------------------------------------------------------------
# Agent factory: built per request because DB tools are bound to the user
# --------------------------------------------------------------------------


from typing import Literal
from pydantic import BaseModel, Field

class RouteDecision(BaseModel):
    destination: Literal["general", "agent"] = Field(
        description=(
            "Use general for greetings and ordinary general knowledge. "
            "Use agent for Worker Connect records, platform features, "
            "policies, bookings, payments, or documentation."
        )
    )

router = llm.with_structured_output(RouteDecision)

def answer(
    question: str,
    authenticated_user_id: str,
    authenticated_role: str,
) -> str:
    try:
        decision = router.invoke([
            SystemMessage(content=(
                "Classify the user's intent. "
                "Choose agent whenever the answer requires "
                "Worker Connect documentation or database records. "
                "Never classify a request for private records as general."
            )),
            HumanMessage(content=question),
        ])

        if decision.destination == "general":
            return general_answer(question)

        agent = build_agent(
            authenticated_user_id,
            authenticated_role,
        )

        result = agent.invoke(
            {"messages": [{"role": "user", "content": question}]},
            config={"recursion_limit": 12},
        )

        return result["messages"][-1].content

    except Exception as exc:
        print("Assistant error:", exc)
        return "I could not complete that request."
    





