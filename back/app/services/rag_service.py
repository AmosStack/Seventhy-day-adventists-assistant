import chromadb

from sentence_transformers import SentenceTransformer

from pathlib import Path

from app.utils.document_processor import process_document


# ----------------------------------
# CONFIGURATION
# ----------------------------------

KNOWLEDGE_BASE = Path("knowledge_base")

CHROMA_PATH = Path("chroma_db")

COLLECTION_NAME = "sda_knowledge"


# ----------------------------------
# INITIALIZE VECTOR DATABASE
# ----------------------------------

chroma_client = chromadb.PersistentClient(
    path=str(CHROMA_PATH)
)

collection = chroma_client.get_or_create_collection(
    name=COLLECTION_NAME,
    metadata={"hnsw:space": "cosine"}
)


# ----------------------------------
# INITIALIZE EMBEDDING MODEL
# ----------------------------------

embedding_model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)


# ----------------------------------
# TEXT CHUNKING
# ----------------------------------

def split_text(text, chunk_size=1000, overlap=200):

    text = " ".join(text.split())

    chunks = []

    start = 0

    while start < len(text):

        end = start + chunk_size

        chunk = text[start:end]

        if chunk.strip():
            chunks.append(chunk)

        start += chunk_size - overlap

    return chunks


# ----------------------------------
# DOCUMENT INDEXING
# ----------------------------------

def index_document(file_path):

    file_path = Path(file_path)

    pages = process_document(file_path)

    documents = []
    metadatas = []
    ids = []

    for page_data in pages:

        chunks = split_text(page_data["text"])

        for index, chunk in enumerate(chunks):

            document_id = (
                f"{file_path.stem}_"
                f"{page_data['page']}_"
                f"{index}"
            )

            documents.append(chunk)


            metadatas.append({

                "source": file_path.name,
                "category": get_document_category(file_path.name),
                "page": page_data["page"] or 0

            })

            ids.append(document_id)

    if not documents:
        return 0

    embeddings = embedding_model.encode(
        documents
    ).tolist()

    collection.upsert(

        ids=ids,

        documents=documents,

        embeddings=embeddings,

        metadatas=metadatas

    )

    return len(documents)


# ----------------------------------
# INDEX ENTIRE KNOWLEDGE BASE
# ----------------------------------

def index_knowledge_base():

    supported_extensions = [
        ".pdf",
        ".docx",
        ".txt"
    ]

    total_chunks = 0

    for file_path in KNOWLEDGE_BASE.rglob("*"):

        if file_path.suffix.lower() in supported_extensions:

            count = index_document(file_path)

            total_chunks += count

            print(
                f"Indexed {file_path.name}: {count} chunks"
            )

    return total_chunks


# ----------------------------------
# RETRIEVE RELEVANT INFORMATION
# ----------------------------------

def retrieve_information(query, top_k=5):

    query_embedding = embedding_model.encode(
        [query]
    ).tolist()

    results = collection.query(

        query_embeddings=query_embedding,

        n_results=top_k

    )

    retrieved = []

    if not results["documents"]:
        return retrieved

    for index, document in enumerate(results["documents"][0]):

        metadata = results["metadatas"][0][index]

        distance = results["distances"][0][index]

        retrieved.append({

            "content": document,

            "source": metadata["source"],

            "category": metadata["category"],

            "page": metadata["page"],

            "distance": distance

        })

    return retrieved



def get_document_category(filename):

    name = filename.lower()

    categories = {
        "beliefs": ["belief", "doctrine"],
        "sabbath": ["sabbath"],
        "bible_study": ["bible", "study"],
        "health": ["health", "nutrition"],
        "family": ["family", "marriage"],
        "church": ["church", "manual"],
        "prophecy": ["prophecy", "daniel", "revelation"],
        "youth": ["youth", "young"]
    }

    for category, keywords in categories.items():

        if any(keyword in name for keyword in keywords):
            return category

    return "general"