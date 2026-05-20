# JusFlow AI Frontend

Next.js frontend for JusFlow AI - an advanced legal document analysis platform with AI-powered document processing.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Theme**: Dark mode with navy blue (#0f172a), slate gray, and emerald green accents

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Dashboard/Upload page
│   ├── globals.css          # Global styles with theme
│   └── analysis/            # Analysis page (to be created)
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── Header.tsx           # Header with logo and balance
│   ├── Dropzone.tsx         # Drag & drop PDF upload
│   └── PriceCard.tsx        # Pricing information
├── lib/
│   ├── api.ts               # API client configuration
│   └── utils.ts             # Utility functions
├── .env.example             # Environment variables template
└── .env.local               # Local environment (gitignored)
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

The `.env.local` file should contain:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm run dev
```

The frontend will be available at [http://localhost:3000](http://localhost:3000)

## API Integration

The frontend connects to the FastAPI backend running on port 8000:

- `POST http://localhost:8000/api/upload` - Upload PDF files
- `POST http://localhost:8000/api/analyze/{file_id}` - Analyze documents with Gemini

## Features

### Dashboard (Current Implementation)
- **Header**: Logo and user balance display with reload button
- **Dropzone**: Drag & drop area for PDF files with file validation
- **Price Card**: Transparent pricing information (R$ 0.15 per page)
- **Upload Flow**: Automatic upload to backend and redirect to analysis page

### Planned Features
- Analysis split-screen page with structured results
- Chat interface for additional document questions
- User authentication via Supabase
- Balance management system

## Styling

The application uses a dark theme with:
- **Primary**: Navy Blue (#0f172a)
- **Secondary**: Slate Gray
- **Accent**: Emerald Green for success/balance indicators

## Development

### Adding New Components

```bash
npx shadcn@latest add [component-name]
```

### Building for Production

```bash
npm run build
npm start
```

## Notes

- The backend must be running on `http://localhost:8000` for the frontend to function properly
- Only PDF files are accepted for upload
- File uploads are processed by the FastAPI backend with Gemini AI integration
