import os
from docx import Document
from pypdf import PdfReader

def read_docx(path):
    try:
        doc = Document(path)
        return "\n".join([p.text for p in doc.paragraphs])
    except Exception as e:
        return f"Error reading {path}: {e}"

def read_pdf(path):
    try:
        reader = PdfReader(path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        return f"Error reading {path}: {e}"

with open("udgam_min_to_min.txt", "w") as f:
    f.write(read_docx("UDGAM_2026_min to min.docx"))

with open("chief_guest.txt", "w") as f:
    f.write(read_pdf("Chief Guest/Chief Guest Profile.pdf"))

