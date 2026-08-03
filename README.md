# NCERT AI Learning Assistant

A Retrieval-Augmented Generation (RAG) chat assistant for NCERT textbook content. Ingests NCERT PDFs, chunks and embeds them into a vector store, and answers student questions grounded in that content.

## Stack

- **Backend**: FastAPI, ChromaDB (vector store), Groq / OpenRouter LLM APIs
- **Frontend**: React + Vite + Tailwind CSS

## Project Structure

```
backend/
  app/ingestion/     # PDF ingestion pipeline
  scripts/           # chunking, cleaning, embedding, retrieval scripts
  main.py            # FastAPI app entrypoint
  data/raw_pdfs/      # source NCERT PDFs
frontend/
  src/               # React app
```

## Setup

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # then fill in your API keys
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and set:

- `OPENROUTER_API_KEY`
- `GROQ_API_KEY`
