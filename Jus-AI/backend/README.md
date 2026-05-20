# JusFlow AI Backend

FastAPI backend for advanced legal document analysis and petition generation using Google Gemini AI.

## Project Structure

```
backend/
├── app/
│   ├── main.py              # FastAPI application entry point
│   ├── config.py            # Environment configuration
│   ├── api/
│   │   └── routes/
│   │       └── upload.py    # File upload endpoint
│   ├── services/
│   │   ├── pdf_service.py   # PDF page counter and metadata
│   │   ├── gemini_service.py # Gemini File API integration
│   │   ├── prompt_engine.py # RAG contextual prompt engine
│   │   └── supabase_service.py # Supabase client
│   └── models/
│       └── schemas.py       # Pydantic models
├── uploads/                 # Temporary file storage
├── requirements.txt         # Python dependencies
└── .env.example            # Environment variables template
```

## Setup Instructions

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your values:
- `GEMINI_API_KEY`: Your Google Generative AI API key
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_KEY`: Your Supabase service role key
- `PRICE_PER_PAGE`: Price per page (default: 0.15)

### 4. Run the Application

```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Endpoints

### Health Check
- `GET /` - API information
- `GET /health` - Health check

### Upload
- `POST /api/upload` - Upload PDF file
  - Accepts: multipart/form-data with PDF file
  - Returns: file metadata, page count, and price

### Analysis
- `POST /api/analyze/{file_id}` - Analyze document with Gemini
  - Returns: structured JSON analysis

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Features

- **PDF Upload**: Upload and validate PDF files
- **Page Counting**: Extract page count and calculate pricing (R$ 0.15/page)
- **Gemini Integration**: Upload files to Gemini File API and analyze with Gemini 1.5 Pro
- **Structured Output**: JSON-structured analysis results
- **Supabase Ready**: Configured for user authentication and database operations
