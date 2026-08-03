from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

import os
import chromadb

from openai import OpenAI
from groq import Groq

from sentence_transformers import SentenceTransformer

# =========================
# LOAD ENV
# =========================

load_dotenv()

# =========================
# FASTAPI APP
# =========================

app = FastAPI()

# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# OPENROUTER
# =========================

client_openrouter = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/api/v1"
)

# =========================
# GROQ
# =========================

groq_client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

# =========================
# EMBEDDING MODEL
# =========================

embedding_model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

# =========================
# CHROMADB
# =========================

client = chromadb.PersistentClient(
    path="./chroma_db"
)

collection = client.get_collection(
    "ncert_books"
)

# =========================
# REQUEST MODELS
# =========================

class QuestionRequest(BaseModel):
    question: str
    class_name: str
    subject: str
    chapter: str


class FlashcardRequest(BaseModel):
    topic: str
    count: int
    class_name: str
    subject: str
    chapter: str


class QARequest(BaseModel):
    question: str
    count: int
    class_name: str
    subject: str
    chapter: str


class QuizRequest(BaseModel):
    topic: str
    type: str
    count: int
    class_name: str
    subject: str
    chapter: str


# =========================
# AI GENERATION FUNCTION
# =========================

def generate_ai_response(prompt):

    try:

        print("Using Groq...")

        response = groq_client.chat.completions.create(
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            model="llama-3.3-70b-versatile",
        )

        return response.choices[0].message.content

    except Exception as e:

        print("Groq Failed...")
        print(e)

        print("Switching to OpenRouter...")

        response = client_openrouter.chat.completions.create(
            model="openai/gpt-3.5-turbo",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
        )

        return response.choices[0].message.content


# =========================
# RAG RETRIEVAL
# =========================

def retrieve_docs(query, chapter=None):

    query_embedding = embedding_model.encode(
        query
    ).tolist()

    if chapter:

        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=3,
            where={
                "chapter_name": chapter
            }
        )

    else:

        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=3
        )

    documents = results["documents"][0]

    context = "\n\n".join(documents)

    return context, results


# =========================
# HOME
# =========================

@app.get("/")
def home():

    return {
        "message": "NCERT AI Backend Running"
    }


# =========================
# CHAPTERS
# =========================

@app.get("/chapters")
def get_chapters():

    results = collection.get()

    metadatas = results["metadatas"]

    structured_data = {}

    for meta in metadatas:

        class_name = str(
            meta.get("class", "Unknown")
        )

        subject = meta.get(
            "subject",
            "General"
        ).lower()

        chapter_name = meta.get(
            "chapter_name",
            "Unknown Chapter"
        )

        # CREATE CLASS
        if class_name not in structured_data:

            structured_data[class_name] = {}

        # CREATE SUBJECT
        if subject not in structured_data[class_name]:

            structured_data[class_name][subject] = []

        # CHECK DUPLICATES
        already_exists = any(
            ch["name"] == chapter_name
            for ch in structured_data[class_name][subject]
        )

        # ADD CHAPTER
        if not already_exists:

            structured_data[class_name][subject].append({
                "chapter": len(
                    structured_data[class_name][subject]
                ) + 1,
                "name": chapter_name
            })

    return structured_data

# =========================
# ASK AI
# =========================

@app.post("/ask")
def ask_question(request: QuestionRequest):

    question = request.question

    context, results = retrieve_docs(
        question,
        request.chapter
    )

    prompt = f"""
You are an NCERT educational AI assistant.

Use the NCERT textbook context below to answer the question.

NCERT CONTEXT:
{context}

QUESTION:
{question}

RULES:
-Give Detailed answer to the question based on the following retrieved   chunks from NCERT textbooks.
- Be direct and easy to understand
- Use simple educational language
- No long introductions
- Answer mainly from the NCERT context
"""

    answer = generate_ai_response(
        prompt
    )

    citations = []

    for meta in results["metadatas"][0]:

        citations.append({
            "chapter": meta["chapter_name"],
            "page": meta["page"],
            "pdf": meta["source_pdf"]
        })

    return {
        "question": question,
        "answer": answer,
        "citations": citations
    }


# =========================
# FLASHCARDS
# =========================

@app.post("/generate")
def generate_flashcards(
    request: FlashcardRequest
):

    topic = request.topic
    count = request.count

    context, results = retrieve_docs(
        topic,
        request.chapter
    )

#     prompt = f"""
# Use the NCERT textbook context below.

# NCERT CONTEXT:
# {context}

# Generate EXACTLY {count} flashcards.

# STRICT FORMAT:

# ---
# Question: Your question here
# Answer: Your answer here
# ---

# IMPORTANT RULES:
# - Generate EXACTLY {count} flashcards
# - Every flashcard MUST contain Question and Answer
# - Separate every flashcard using ---
# - No introductions
# - No markdown
# - No extra text
# """

    prompt = f"""
You are an NCERT flashcard generator AI.

Use ONLY the NCERT context below.

NCERT CONTEXT:
{context}

TOPIC:
{topic}

Generate EXACTLY {count} flashcards.

OUTPUT FORMAT MUST BE EXACTLY LIKE THIS:

---

Question: What is photosynthesis?
Answer: Process by which plants make food.

---

Question: What is chlorophyll?
Answer: Green pigment in plants.

IMPORTANT:

* ALWAYS start with ---
* EVERY flashcard MUST contain:
  Question:
  Answer:
* Separate EVERY flashcard using ---
* Generate EXACTLY {count} flashcards
* Keep answers short
* No explanations
* No introductions
* No markdown
* No notes
* No extra text
* ONLY flashcards
  """


    answer = generate_ai_response(
        prompt
    )

    citations = []

    for meta in results["metadatas"][0]:

        citations.append({
            "chapter": meta["chapter_name"],
            "page": meta["page"],
            "pdf": meta["source_pdf"]
        })

    return {
        "response": answer,
        "citations": citations
    }


# =========================
# Q/A
# =========================

@app.post("/generate-answer")
def generate_answer(
    request: QARequest
):

    question = request.question
    count = request.count

    context, results = retrieve_docs(
        question,
        request.chapter
    )

    prompt = f"""
Generate EXACTLY {count} educational question-answer pairs about:

NCERT CONTEXT:
{context}

TOPIC:
{question}

STRICT FORMAT:

---
Question: Your question here
Answer: Your short answer here
---

IMPORTANT RULES:
- Generate EXACTLY {count} question-answer pairs
- Every question MUST start with 'Question:'
- Every answer MUST start with 'Answer:'
- Separate every pair using ---
- Answers should be ONLY one paragraph
- Answers should be maximum 2 lines
- No introductions
- No markdown
- No extra text
"""

    answer = generate_ai_response(
        prompt
    )

    citations = []

    for meta in results["metadatas"][0]:

        citations.append({
            "chapter": meta["chapter_name"],
            "page": meta["page"],
            "pdf": meta["source_pdf"]
        })

    return {
        "response": answer,
        "citations": citations
    }


# =========================
# QUIZ
# =========================

# =========================
# QUIZ
# =========================

@app.post("/generate-quiz")
def generate_quiz(
    request: QuizRequest
):

    topic = request.topic
    quiz_type = request.type
    count = request.count

    context, results = retrieve_docs(
        topic,
        request.chapter
    )

    # =========================
    # MCQ QUIZ
    # =========================

    if quiz_type == "mcq":

        prompt = f"""
Use the NCERT context below.

NCERT CONTEXT:
{context}

Generate EXACTLY {count} MCQ quiz questions about {topic}.

STRICT FORMAT:

---
Question: What is photosynthesis?
OptionA: Digestion
OptionB: Process by which plants make food
OptionC: Reproduction
OptionD: Water absorption
Answer: OptionB
---

IMPORTANT RULES:
- Generate EXACTLY {count} questions
- ALWAYS start the FIRST question using ---
- ALWAYS end EVERY question using ---
- EVERY question MUST contain:
Question:
OptionA:
OptionB:
OptionC:
OptionD:
Answer:

- Answer must ONLY be:
OptionA
OptionB
OptionC
OptionD

- No markdown
- No introductions
- No explanations
- No extra text
- Do NOT skip separators

If formatting breaks,
regenerate internally before responding.
"""

    # =========================
    # TRUE FALSE QUIZ
    # =========================

    else:

        prompt = f"""
Use the NCERT context below.

NCERT CONTEXT:
{context}

Generate EXACTLY {count} True/False questions.

STRICT FORMAT:

---
Question: Plants use sunlight for photosynthesis.
Answer: True
---

IMPORTANT RULES:
- Generate EXACTLY {count} questions
- ALWAYS start the FIRST question using ---
- ALWAYS end EVERY question using ---
- EVERY question MUST contain:
Question:
Answer:

- Answer must ONLY be:
True
False

- No markdown
- No introductions
- No explanations
- No extra text
- Do NOT skip separators

If formatting breaks,
regenerate internally before responding.
"""

    # =========================
    # AI RESPONSE
    # =========================

    answer = generate_ai_response(
        prompt
    )

    citations = []

    for meta in results["metadatas"][0]:

        citations.append({
            "chapter": meta["chapter_name"],
            "page": meta["page"],
            "pdf": meta["source_pdf"]
        })

    return {
        "response": answer,
        "citations": citations
    }