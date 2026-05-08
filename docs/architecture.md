# System Architecture

## Flow

1. User uploads PDF
2. Backend extracts text
3. Text split into chunks
4. Gemini embedding generated
5. Embeddings stored in PostgreSQL pgvector
6. User asks question
7. Query converted to embedding
8. Similarity search performed
9. Relevant chunks sent to Gemini
10. Context-grounded answer returned