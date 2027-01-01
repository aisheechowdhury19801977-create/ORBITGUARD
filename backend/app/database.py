import os
from dotenv import load_dotenv
from supabase import create_client

# Load .env locally; Render uses its Environment Variables.
load_dotenv()

SUPABASE_URL = os.environ.get("SUPABASE_URL")
# Prefer the server-only secret key. Keep the publishable key as a local
# fallback for existing read-only/RLS-protected operations.
SUPABASE_KEY = (
    os.environ.get("SUPABASE_SECRET_KEY")
    or os.environ.get("SUPABASE_KEY")
)

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError(
        "Missing SUPABASE_URL and SUPABASE_SECRET_KEY/SUPABASE_KEY environment variable"
    )

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

print("ORBITGUARD Supabase client initialized successfully!")
