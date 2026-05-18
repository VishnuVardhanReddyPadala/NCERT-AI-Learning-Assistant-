import chromadb

from openai import OpenAI
from sentence_transformers import SentenceTransformer

# =========================
# OPENROUTER CLIENT
# =========================

client_openrouter = OpenAI(
    api_key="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",
    base_url="https://openrouter.ai/api/v1"
)

# =========================
# LOAD EMBEDDING MODEL
# =========================

embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

# =========================
# LOAD CHROMADB
# =========================

client = chromadb.PersistentClient(path="./chroma_db")

collection = client.get_collection("ncert_books")

# =========================
# USER QUESTION
# =========================

question = input("Ask Question: ")

# =========================
# CREATE QUERY EMBEDDING
# =========================

query_embedding = embedding_model.encode(question).tolist()

# =========================
# RETRIEVE CHUNKS
# =========================

results = collection.query(
    query_embeddings=[query_embedding],
    n_results=3
)

retrieved_chunks = results["documents"][0]

# =========================
# BUILD CONTEXT
# =========================

context = "\n\n".join(retrieved_chunks)

# =========================
# PROMPT
# =========================

prompt = f"""
You are an AI NCERT tutor.
Give Detailed answer to the question based on the following retrieved chunks from NCERT textbooks.
Answer ONLY from the textbook context below.

TEXTBOOK CONTEXT:
{context}

QUESTION:
{question}

ANSWER:
"""

# =========================
# GENERATE RESPONSE
# =========================

response = client_openrouter.chat.completions.create(
   model="openai/gpt-3.5-turbo",
    messages=[
        {
            "role": "user",
            "content": prompt
        }
    ]
)

answer = response.choices[0].message.content

# =========================
# OUTPUT
# =========================

print("\n========================")
print("AI ANSWER:\n")

print(answer)

print("\n========================")
print("CITATIONS:\n")

for meta in results["metadatas"][0]:

    print(
        f"""
Chapter: {meta['chapter_name']}
Page: {meta['page']}
PDF: {meta['source_pdf']}
"""
    )