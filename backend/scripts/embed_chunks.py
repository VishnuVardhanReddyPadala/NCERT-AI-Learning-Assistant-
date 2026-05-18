import json
import chromadb

from sentence_transformers import SentenceTransformer

# LOAD CLEANED CHUNKS
with open("data/chunks/cleaned_chunks.json", "r") as f:
    chunks = json.load(f)

# LOAD EMBEDDING MODEL
model = SentenceTransformer("all-MiniLM-L6-v2")

# CREATE CHROMA CLIENT
client = chromadb.PersistentClient(path="./chroma_db")

# CREATE COLLECTION
collection = client.get_or_create_collection(
    name="ncert_books"
)

print("Creating embeddings...")

# LOOP THROUGH CHUNKS
for chunk in chunks:

    # CREATE EMBEDDING
    embedding = model.encode(chunk["content"]).tolist()

    # METADATA
    metadata = {
        "class": chunk["class"],
        "subject": chunk["subject"],
        "chapter_number": chunk["chapter_number"],
        "chapter_name": chunk["chapter_name"],
        "page": chunk["page"],
        "chunk_type": chunk["chunk_type"],
        "source_pdf": chunk["source_pdf"]
    }

    # STORE IN CHROMADB
    collection.add(
        ids=[chunk["chunk_id"]],
        embeddings=[embedding],
        documents=[chunk["content"]],
        metadatas=[metadata]
    )

print("DONE ✅")
print("Embeddings stored in ChromaDB!")