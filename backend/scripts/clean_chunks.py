import json
import re

# LOAD CHUNKS
with open("data/chunks/smart_chunks.json", "r") as f:
    chunks = json.load(f)

cleaned_chunks = []

for chunk in chunks:

    text = chunk["content"]

    # REMOVE OCR SYMBOLS
    text = text.replace("", "")

    # REMOVE EXTRA SPACES
    text = re.sub(r"\s+", " ", text).strip()

    # REMOVE HEADER / FOOTER NOISE
    if "Curiosity | Textbook" in text:
        continue

    # SKIP EMPTY
    if len(text) < 5:
        continue

    chunk["content"] = text

    cleaned_chunks.append(chunk)

# SAVE
with open("data/chunks/cleaned_chunks.json", "w") as f:
    json.dump(cleaned_chunks, f, indent=2)

print("Cleaned chunks saved!")
print("Total cleaned chunks:", len(cleaned_chunks))