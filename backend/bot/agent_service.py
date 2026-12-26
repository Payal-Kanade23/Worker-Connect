from fastapi import FastAPI
from pydantic import BaseModel
from fastapi import HTTPException
from .agent_model import answer
from fastapi.middleware.cors import CORSMiddleware

import traceback
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)
class ChatRequest(BaseModel):
    message:str
    user_id: str
    role: str

@app.post("/chat")
def chat(request:ChatRequest):
    try:
        result = answer(
        question=request.message,
        authenticated_user_id=request.user_id,
        authenticated_role=request.role,
    )
        return {"answer": result}
    
    except Exception as e:
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )