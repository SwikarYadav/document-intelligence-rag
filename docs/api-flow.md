# API Flow

## Upload PDF

POST /upload

- Accepts PDF file
- Extracts text
- Generates embeddings
- Stores vectors

## Ask Question

POST /ask

Request:
{
  "question": "..."
}

Flow:
- Convert question to embedding
- Search similar chunks
- Generate answer