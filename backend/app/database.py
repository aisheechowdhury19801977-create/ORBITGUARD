import os
from dotenv import load_dotenv
from supabase import create_client

# Load .env locally; Render uses its Environment Variables
load_dotenv()

SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError(
        "Missing SUPABASE_URL or SUPABASE_KEY environment variable"
    )

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

print("ORBITGUARD Supabase client initialized successfully!")