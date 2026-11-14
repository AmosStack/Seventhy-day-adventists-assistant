⛪ Seventh-day Adventist Church Smart Assistant

AI-Powered Biblical Knowledge and Church Information Assistant

"Python" (https://img.shields.io/badge/Python-3.11+-blue?logo=python)
"FastAPI" (https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi)
"React" (https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
"Groq" (https://img.shields.io/badge/AI-Groq-orange)
"ChromaDB" (https://img.shields.io/badge/VectorDB-ChromaDB-purple)
"License" (https://img.shields.io/badge/License-MIT-green)

📖 1. Project Overview

Seventh-day Adventist Church Smart Assistant is an AI-powered chatbot developed using Retrieval-Augmented Generation (RAG) to help church members, visitors, Bible study groups, youth, and other interested individuals access reliable biblical knowledge and information about the Seventh-day Adventist Church.

The assistant supports both English and Kiswahili and provides information about:

- Biblical teachings and Bible study.
- Seventh-day Adventist fundamental beliefs and doctrines.
- Sabbath observance.
- Church history and mission.
- Christian living and spiritual growth.
- Health principles and family life.
- Youth ministries.
- Worship services and church-related information.

The system uses RAG technology to retrieve relevant information from a curated knowledge base of approved biblical texts and church resources before generating responses.

This approach helps ensure that answers are grounded in available source materials rather than relying exclusively on general-purpose language model knowledge.

🎯 2. Project Objectives

The main objectives are:

1. Develop an intelligent chatbot for accessing biblical and Seventh-day Adventist information.
2. Implement Retrieval-Augmented Generation for context-aware responses.
3. Support English and Kiswahili communication.
4. Build a searchable knowledge base containing approved religious resources.
5. Provide relevant Bible passages and document references where available.
6. Improve access to Bible study and religious educational materials.
7. Promote spiritual learning through modern artificial intelligence technologies.

✨ 3. Key Features

Feature| Description
AI Chatbot| Interactive question-and-answer system.
RAG Architecture| Generates answers using retrieved documents.
Bilingual Support| Supports English and Kiswahili.
Bible Knowledge| Answers questions about biblical teachings and passages.
SDA Doctrines| Provides information about Seventh-day Adventist beliefs.
Source References| Displays available references for generated answers.
Document Ingestion| Processes PDF, TXT, and other supported documents.
Semantic Search| Retrieves relevant information using embeddings.
Conversation Interface| Provides an interactive chat experience.
Knowledge Base Management| Supports adding and removing authorized documents.

🛠️ 4. Technology Stack

Backend

- Python
- FastAPI
- Groq API
- Sentence Transformers
- ChromaDB
- PostgreSQL

Frontend

- React.js
- Vite
- JavaScript
- CSS / Tailwind CSS

AI and Machine Learning

- Retrieval-Augmented Generation (RAG)
- Large Language Models (LLMs)
- Text Embeddings
- Semantic Search
- Natural Language Processing (NLP)

Development and Deployment

- Git and GitHub
- Docker
- Streamlit Community Cloud
- Uvicorn

🏗️ 5. System Architecture

The application follows a client-server architecture with an independent React frontend and FastAPI backend.

                  USER
                    |
                    v
             REACT FRONTEND
                    |
                    v
               FASTAPI
                    |
                    v
               RAG ENGINE
                    |
          +---------+---------+
          |                   |
          v                   v
      EMBEDDINGS           RETRIEVER
          |                   |
          v                   v
    SENTENCE TRANSFORMERS   CHROMADB
                              |
                              v
                      RELEVANT DOCUMENTS
                              |
                              v
                         GROQ LLM
                              |
                              v
                       GENERATED ANSWER
                              |
                              v
                        FASTAPI API
                              |
                              v
                       REACT FRONTEND
                              |
                              v
                             USER

RAG Workflow

1. A user submits a question.
2. The backend receives and processes the question.
3. Sentence Transformers generate a query embedding.
4. ChromaDB searches for semantically relevant documents.
5. The retriever returns relevant passages.
6. Groq receives the question and retrieved context.
7. The language model generates a context-grounded response.
8. The backend returns the answer and available source references.
9. The frontend displays the response.

📂 6. Project Directory Structure

sda-smart-assistant/
│
├── backend/
│   │
│   ├── app/
│   │   ├── main.py
│   │   │
│   │   ├── api/
│   │   │   ├── rag.py
│   │   │   ├── documents.py
│   │   │   ├── health.py
│   │   │   └── chat.py
│   │   │
│   │   ├── middleware/
│   │   │   ├── error_handler.py
│   │   │   ├── logger.py
│   │   │   └── rate_limiter.py
│   │   │
│   │   ├── rag/
│   │   │   ├── pipeline.py
│   │   │   ├── retriever.py
│   │   │   ├── generator.py
│   │   │   └── prompt_builder.py
│   │   │
│   │   ├── ingestion/
│   │   │   ├── loader.py
│   │   │   ├── chunker.py
│   │   │   └── parser.py
│   │   │
│   │   ├── embeddings/
│   │   │   └── embedder.py
│   │   │
│   │   ├── vectorstore/
│   │   │   └── vector_db.py
│   │   │
│   │   ├── db/
│   │   │   ├── postgres.py
│   │   │   └── models.py
│   │   │
│   │   ├── config/
│   │   │   └── settings.py
│   │   │
│   │   └── utils/
│   │       └── helpers.py
│   │
│   ├── tests/
│   │   ├── test_rag.py
│   │   ├── test_api.py
│   │   └── test_ingestion.py
│   │
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── data/
│   ├── bible/
│   ├── doctrines/
│   ├── church_publications/
│   └── bible_study/
│
├── streamlit_demo/
│   └── app.py
│
├── docker/
│   └── docker-compose.yml
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .gitignore
├── README.md
└── Makefile

⚙️ 7. Installation and Setup

Prerequisites

Ensure that the following tools are installed:

- Python 3.11 or later.
- Node.js and npm.
- Git.
- PostgreSQL (if using the PostgreSQL integration).
- A Groq API key.

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate into the project:

cd sda-smart-assistant

Step 2: Backend Setup

Navigate to the backend directory:

cd backend

Create a virtual environment:

python -m venv venv

Activate the environment.

Windows:

venv\Scripts\activate

Linux / macOS:

source venv/bin/activate

Install dependencies:

pip install -r requirements.txt

Step 3: Environment Configuration

Create a ".env" file inside the backend directory.

# Application
APP_NAME=SDA Smart Assistant
DEBUG=True

# Groq Configuration
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_supported_groq_model

# Embedding Configuration
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2

# ChromaDB
CHROMA_PERSIST_DIRECTORY=./chroma_db

# PostgreSQL
DATABASE_URL=postgresql://username:password@localhost:5432/sda_assistant

# Security
SECRET_KEY=your_secret_key

# CORS
FRONTEND_URL=http://localhost:5173

Replace the placeholder values with your actual configuration.

Never upload your ".env" file or API keys to GitHub.

Step 4: Start the Backend

From the "backend" directory:

uvicorn app.main:app --reload

The backend will run at:

http://127.0.0.1:8000

FastAPI documentation:

http://127.0.0.1:8000/docs

Step 5: Frontend Setup

Open another terminal and navigate to the frontend directory:

cd frontend

Install Node.js dependencies:

npm install

Create a ".env" file inside the frontend directory:

VITE_API_BASE_URL=http://127.0.0.1:8000

Start the React development server:

npm run dev

The frontend will be available at:

http://localhost:5173

📚 8. Knowledge Base and Data Sources

The knowledge base will contain approved resources relevant to Seventh-day Adventist beliefs, biblical teachings, and church information.

Proposed categories include:

Bible Resources

- Biblical texts.
- Bible books and chapters.
- Bible study materials.

Church Doctrines

- Fundamental beliefs.
- Sabbath observance.
- Second Coming of Christ.
- Christian stewardship.
- Baptism and other church teachings.

Church Publications

- Official church publications.
- Authorized doctrinal documents.
- Church statements and educational resources.

Bible Study Resources

- Sabbath School study materials.
- Bible study guides.
- Spiritual growth resources.

All documents should be obtained from authorized sources and processed according to their applicable usage permissions.

🧠 9. AI and RAG Implementation

The system uses a Retrieval-Augmented Generation architecture.

Document Ingestion

Documents are loaded, parsed, cleaned, and divided into smaller chunks.

Embedding Generation

Sentence Transformers convert text chunks into vector representations.

Vector Storage

ChromaDB stores the embeddings and associated document metadata.

Information Retrieval

The retriever searches the vector database for relevant passages based on semantic similarity.

Response Generation

Groq provides access to a language model that generates responses using the retrieved context.

Source Attribution

The system returns available source information to help users verify generated answers.

🧪 10. Testing

Run backend tests from the backend directory:

pytest

Test API documentation:

http://127.0.0.1:8000/docs

Frontend development build:

cd frontend
npm run build

Testing should cover:

- API functionality.
- Document ingestion.
- Embedding generation.
- Semantic retrieval.
- RAG response generation.
- English and Kiswahili support.
- Source attribution.
- Error handling.

🚀 11. Deployment

The project supports independent deployment of its components.

Component| Deployment Option
React Frontend| Vercel / Netlify
FastAPI Backend| Render / Railway / VPS
PostgreSQL| Managed PostgreSQL service
ChromaDB| Persistent server storage or supported deployment
Streamlit Demo| Streamlit Community Cloud

The production deployment must configure environment variables, persistent database storage, CORS settings, and secure API credentials.

The ChromaDB persistence directory must be backed up or stored on persistent infrastructure to avoid losing the knowledge base.

🔮 12. Future Enhancements

Potential future improvements include:

- Voice-based Bible study assistant.
- Speech-to-text and text-to-speech support.
- Mobile application integration.
- Personalized Bible study plans.
- Advanced Bible verse search.
- Sabbath School study assistance.
- Church event and service information.
- Administrative knowledge base management.
- Improved Kiswahili language processing.

⚠️ 13. Responsible AI and Limitations

The assistant is intended to support biblical learning and access to church information.

It does not replace:

- The Bible and personal Bible study.
- Pastoral counselling.
- Personal prayer.
- Official church leadership.
- Professional medical or psychological advice.

AI-generated responses may contain errors. Users should verify important information against the original biblical and church sources.

The system should acknowledge when its knowledge base does not contain sufficient information to answer a question reliably.

👨‍💻 14. Contribution

Contributions and suggestions are welcome.

To contribute:

1. Fork the repository.
2. Create a new branch.
3. Implement your changes.
4. Test your changes.
5. Submit a pull request.

Example:

git checkout -b feature/new-feature
git add .
git commit -m "Add new feature"
git push origin feature/new-feature

📄 15. License

This project is intended to be distributed under the MIT License, subject to the licensing requirements of its dependencies and included resources.

See the "LICENSE" file for details.

🙏 16. Acknowledgement

This project demonstrates how Artificial Intelligence and modern software development technologies can support biblical learning, religious education, and access to trusted Seventh-day Adventist information.

Built with technology to support Bible study, knowledge, and spiritual growth.

---

⛪ Seventh-day Adventist Church Smart Assistant

Making biblical knowledge and church information more accessible through Artificial Intelligence.