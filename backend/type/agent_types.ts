// A model as reported by Google's ListModels endpoint.
export interface ModelInfo {
  id: string;
  methods: string[]; // e.g. ["generateContent"] or ["embedContent"]
}

// A piece of a document, before it has an embedding.
export interface Chunk {
  source: string; // file name, e.g. "03-worker-guide.md"
  text: string;
}

// A chunk together with its vector.
export interface EmbeddedChunk extends Chunk {
  embedding: number[];
}

// A chunk returned from a search, with how close it is (1 = same meaning).
export interface ScoredChunk extends Chunk {
  score: number;
}

// One message in the conversation history sent from the frontend.
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}