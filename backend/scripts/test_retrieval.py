import chromadb

from sentence_transformers import SentenceTransformer

# LOAD MODEL
model = SentenceTransformer("all-MiniLM-L6-v2")

# LOAD CHROMA
client = chromadb.PersistentClient(path="./chroma_db")

collection = client.get_collection("ncert_books")

# QUERY
query = "What are magnetic materials?"

# EMBEDDING
query_embedding = model.encode(query).tolist()

# SEARCH
results = collection.query(
    query_embeddings=[query_embedding],
    n_results=3
)

# SHOW RESULTS
for i in range(len(results["documents"][0])):

    print("\n====================")

    print("RESULT:", i + 1)

    print("\nTEXT:")
    print(results["documents"][0][i])

    print("\nMETADATA:")
    print(results["metadatas"][0][i])