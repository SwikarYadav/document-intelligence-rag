# 🚀 RAG Chatbot with NestJS + Gemini + pgvector

A full-stack Retrieval-Augmented Generation (RAG) chatbot that allows users to upload PDFs and ask questions based strictly on document content.

---

## 📌 Overview

This project implements a full RAG pipeline using modern backend technologies. It enables:

* 📄 Uploading PDF documents
* 🔍 Extracting and chunking text
* 🧠 Generating embeddings using Google Gemini
* 🗄️ Storing vectors in PostgreSQL (pgvector)
* ⚡ Performing similarity search
* 🤖 Generating accurate, context-based answers

The system grounds responses using retrieved document context to reduce hallucinations.

---


## ✨ Features

- PDF document ingestion
- Semantic vector search using pgvector
- Gemini embedding generation
- Context-grounded AI responses
- Angular chat interface
- NestJS REST APIs


## 🏗️ Architecture

```
                ┌──────────────┐
                │   Angular UI │
                └──────┬───────┘
                       │
                       ▼
               ┌──────────────┐
               │   NestJS API │
               └──────┬───────┘
                      │
     ┌────────────────┼────────────────┐
     ▼                                ▼
Embedding API                  PostgreSQL + pgvector
(Gemini)                       (Vector Storage)
     │                                │
     ▼                                ▼
Query → Embedding → Similarity Search → Context
                              │
                              ▼
                      Gemini LLM (Answer)
```

---

## 🧠 Tech Stack

### Backend

* NestJS
* TypeORM
* PostgreSQL
* pgvector
* Axios
* pdf-parse

### AI

* Gemini Embedding: `gemini-embedding-001`
* LLM: `gemini-2.5-flash`

### Frontend

* Angular

---

## ⚙️ Setup Guide

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/SwikarYadav/document-intelligence-rag.git
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env`:

```
GEMINI_API_KEY=your_api_key
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=rag_db
```

Run server:

```bash
npm run start:dev
```

---

### 3️⃣ PostgreSQL + pgvector Setup

```sql
CREATE DATABASE rag_db;

CREATE EXTENSION vector;

CREATE TABLE document_chunks (
  id SERIAL PRIMARY KEY,
  content TEXT,
  embedding VECTOR(768)
);
```

---

### 4️⃣ Frontend Setup

```bash
cd frontend
npm install
ng serve
```

---

## 🔌 API Documentation

### 📄 Upload PDF

```
POST /upload
```

* Uploads PDF
* Extracts text
* Splits into chunks
* Stores embeddings

---

### ❓ Ask Question

```
POST /ask
```

**Request:**

```json
{
  "question": "What is the interest rate?"
}
```

**Flow:**

1. Convert question → embedding
2. Perform similarity search
3. Send context to Gemini
4. Return grounded answer

---

## 🖼️ Screenshots

### Chat Interface

![Chat UI](./screenshots/chatbot-ui.png)

### Context-Aware Response

![Chat Response](./screenshots/chatbot-response.png)

### Upload API

![Upload API](./screenshots/upload-api.png)

### Ask Question API

![Ask API](./screenshots/ask-api.png)

---


## 🔍 Retrieval Strategy

- Documents are parsed and split into text chunks
- Embeddings generated using Gemini Embedding API
- Embeddings stored in PostgreSQL using pgvector
- Cosine similarity search retrieves relevant chunks
- Retrieved context injected into Gemini prompt for grounded responses


## 🧩 Design Decisions

- pgvector chosen for native PostgreSQL vector similarity search
- NestJS used for modular backend architecture
- Gemini embeddings used for semantic document retrieval
- Angular used for responsive real-time chat UI




## 🚀 Future Improvements

* Chat memory (multi-turn conversations)
* Source citations
* Multi-document querying
* Streaming responses
* Hybrid search (keyword + vector)

---

## 🧑‍💻 Author

Swikar Yadav

---
