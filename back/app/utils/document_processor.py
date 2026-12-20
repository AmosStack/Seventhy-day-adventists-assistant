from pathlib import Path
import fitz
from docx import Document


def extract_pdf(file_path):

    text = []

    pdf = fitz.open(file_path)

    for page_number, page in enumerate(pdf):

        page_text = page.get_text()

        if page_text.strip():

            text.append({
                "page": page_number + 1,
                "text": page_text
            })

    pdf.close()

    return text


def extract_docx(file_path):

    document = Document(file_path)

    text = []

    for paragraph in document.paragraphs:

        if paragraph.text.strip():
            text.append(paragraph.text)

    return [{
        "page": None,
        "text": "\n".join(text)
    }]


def extract_txt(file_path):

    with open(
        file_path,
        "r",
        encoding="utf-8"
    ) as file:

        content = file.read()

    return [{
        "page": None,
        "text": content
    }]


def process_document(file_path):

    file_path = Path(file_path)

    extension = file_path.suffix.lower()

    if extension == ".pdf":
        return extract_pdf(file_path)

    elif extension == ".docx":
        return extract_docx(file_path)

    elif extension == ".txt":
        return extract_txt(file_path)

    else:
        raise ValueError(
            f"Unsupported document format: {extension}"
        )