from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import supabase

app = FastAPI(title="Recipe Generator API")

# Configure CORS so the Vite frontend can access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For production, replace with specific origins like ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Recipe Generator Backend API"}

# Example route interacting with Supabase
@app.get("/api/recipes")
def get_recipes():
    """
    Fetch all recipes from the Supabase 'recipes' table.
    """
    if not supabase:
        raise HTTPException(status_code=503, detail="Database connection not configured")
    try:
        response = supabase.table("recipes").select("*").execute()
        return {"data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class RecipeCreate(BaseModel):
    title: str
    description: str | None = None
    ingredients: list[str] = []
    instructions: str | None = None

@app.post("/api/recipes")
def create_recipe(recipe: RecipeCreate):
    """
    Create a new recipe in the Supabase 'recipes' table.
    """
    if not supabase:
        raise HTTPException(status_code=503, detail="Database connection not configured")
    try:
        data = recipe.model_dump()
        response = supabase.table("recipes").insert(data).execute()
        return {"message": "Recipe created successfully", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
