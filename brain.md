# Project Brain

This file serves as a central knowledge repository for the Recipe Generator project.

## Architecture

- **Frontend**: React (built with Vite), styling with TailwindCSS and Shadcn UI.
- **Backend**: Python (FastAPI).
- **Database**: Supabase.

## Setup Instructions

### Frontend
1. Run `npm install` or `pnpm install` in the root directory.
2. Start the dev server with `npm run dev`.

### Backend
1. Navigate to the `backend` directory.
2. Create a virtual environment: `python -m venv venv`.
3. Activate the virtual environment.
4. Install dependencies: `pip install -r requirements.txt`.
5. Copy `.env.example` to `.env` and fill in your Supabase credentials.
6. Start the server: `uvicorn main:app --reload`.
