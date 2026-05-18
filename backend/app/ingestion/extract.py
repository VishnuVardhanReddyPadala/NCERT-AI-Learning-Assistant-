import fitz
import os
import json
import re

RAW_PDF_PATH = "data/raw_pdfs/class-6"
OUTPUT_FILE = "data/processed/documents.json"

all_documents = []


def clean_text(text):
    text = text.replace("\n", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip()


for subject in os.listdir(RAW_PDF_PATH):

    subject_path = os.path.join(RAW_PDF_PATH, subject)

    if not os.path.isdir(subject_path):
        continue

    for pdf_file in os.listdir(subject_path):

        if not pdf_file.endswith(".pdf"):
            continue

        if "contents" in pdf_file.lower():
            continue

        pdf_path = os.path.join(subject_path, pdf_file)

        print(f"Processing: {pdf_file}")

        try:
            doc = fitz.open(pdf_path)

            chapter_match = re.search(r"chapter(\d+)_(.*)\.pdf", pdf_file)

            if chapter_match:
                chapter_number = int(chapter_match.group(1))
                chapter_name = chapter_match.group(2)
            else:
                chapter_number = 0
                chapter_name = pdf_file.replace(".pdf", "")

            for page_num in range(len(doc)):

                page = doc[page_num]

                blocks = page.get_text("blocks")

                for block_id, block in enumerate(blocks):

                    x0, y0, x1, y1, text, *_ = block

                    cleaned = clean_text(text)

                    if len(cleaned) < 30:
                        continue

                    document = {
                        "class": 6,
                        "subject": subject,
                        "chapter_number": chapter_number,
                        "chapter_name": chapter_name,
                        "page": page_num + 1,
                        "block_id": block_id,
                        "bbox": [x0, y0, x1, y1],
                        "source_pdf": pdf_file,
                        "content": cleaned
                    }

                    all_documents.append(document)

        except Exception as e:
            print(f"Error processing {pdf_file}: {e}")



os.makedirs("data/processed", exist_ok=True)

with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(all_documents, f, indent=2, ensure_ascii=False)

print(f"\nDONE ✅")
print(f"Total documents: {len(all_documents)}")