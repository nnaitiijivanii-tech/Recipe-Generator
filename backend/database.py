import os 
from typing import Optional
from supabase import create_client, Client
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY")

def get_supabase_client() -> Optional[Client]:
    """
    Returns a configured Supabase client, or None if credentials are not set.
    """
    if not SUPABASE_URL or not SUPABASE_KEY:
        print("Warning: SUPABASE_URL and SUPABASE_KEY are not set. Supabase client will not be initialized.")
        return None
    
    return create_client(SUPABASE_URL, SUPABASE_KEY)

# A global client instance (can be None if not configured)
supabase: Optional[Client] = get_supabase_client()
