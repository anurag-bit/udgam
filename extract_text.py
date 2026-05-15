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

print("--- UDGAM 2026 Min to Min ---")
print(read_docx("UDGAM_2026_min to min.docx"))
print("\n--- Chief Guest Profile ---")
print(read_pdf("Chief Guest/Chief Guest Profile.pdf"))
print("\n--- Expert Talk Profile ---")
print(read_pdf("Expert Talk/DHRUV PROFILE (2)...pdf"))
print("\n--- Wing 1 Data ---")
print(read_docx("Wing wise student data/Wing 1/RESEARCH SOCIETY AIML DEPARTMENT.docx"))
