from app.services.rag_service import index_knowledge_base


if __name__ == "__main__":

    print("Starting SDA Smart Assist Knowledge Base Indexing...")

    total = index_knowledge_base()

    print("----------------------------------")

    print(f"Total indexed chunks: {total}")

    print("Knowledge Base Indexing Completed!")