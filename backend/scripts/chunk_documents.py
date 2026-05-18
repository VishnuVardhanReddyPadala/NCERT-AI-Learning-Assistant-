import json
import re

with open("data/processed/documents.json", "r") as f:
    documents = json.load(f)

chunks = []
chunk_id = 1

current_section = "General"

for doc in documents:

    text = doc["content"].strip()

    # DETECT SECTION HEADINGS
    if re.match(r"^\d+\.\d+", text):
        current_section = text

    # DETECT ACTIVITIES
    chunk_type = "content"

    if "Activity" in text:
        chunk_type = "activity"

    elif "Fig." in text:
        chunk_type = "figure"

    elif len(text.split()) < 12:
        chunk_type = "heading"

    # CREATE SMART CHUNK
    chunk = {
        "chunk_id": f"chunk_{chunk_id}",
        "chunk_type": chunk_type,
        "section": current_section,

        "content": text,

        # metadata
        "class": doc["class"],
        "subject": doc["subject"],
        "chapter_number": doc["chapter_number"],
        "chapter_name": doc["chapter_name"],
        "page": doc["page"],
        "block_id": doc["block_id"],
        "bbox": doc["bbox"],
        "source_pdf": doc["source_pdf"]
    }

    chunks.append(chunk)

    chunk_id += 1

# SAVE
with open("data/chunks/smart_chunks.json", "w") as f:
    json.dump(chunks, f, indent=2)

print("Smart chunking completed!")
print("Total chunks:", len(chunks))