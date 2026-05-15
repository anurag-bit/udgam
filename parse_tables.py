import os
from docx import Document

def read_docx(path):
    try:
        doc = Document(path)
        text = []
        for p in doc.paragraphs:
            if p.text.strip():
                text.append(p.text)
        for table in doc.tables:
            for row in table.rows:
                row_data = []
                for cell in row.cells:
                    if cell.text.strip():
                        row_data.append(cell.text.strip())
                if row_data:
                    text.append(" | ".join(row_data))
        return "\n".join(text)
    except Exception as e:
        return f"Error reading {path}: {e}"

with open("udgam_min_to_min.txt", "w") as f:
    f.write(read_docx("UDGAM_2026_min to min.docx"))
