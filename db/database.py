import os
from dotenv import load_dotenv
from supabase import create_client, Client

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

load_dotenv()
SUPABASE_URL = os.getenv('SUPABASE_URL')
SUPABASE_KEY = os.getenv('SUPABASE_KEY')
SUPABASE_JWT_SECRET = os.getenv('SUPABASE_JWT_SECRET')
DATABASE_URL = f"postgresql://postgres.onvqbgpqbieaqwhjrgjv:{os.getenv('DBPASS')}@aws-1-ap-northeast-2.pooler.supabase.com:6543/postgres"  # Connection pooling for web app (use for queries)
DIRECT_URL = f"postgresql://postgres.onvqbgpqbieaqwhjrgjv:{os.getenv('DBPASS')}@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres"    # Direct connection for migrations (creating tables, etc.)

#---------------------------SUPABASE SETUP---------------------------#
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)


#---------------------------SQLALCHEMY SETUP---------------------------#
# Use DIRECT_URL for metadata operations (create_all), DATABASE_URL for queries
from sqlalchemy.pool import NullPool

engine = create_engine(
    DIRECT_URL,
    poolclass=NullPool,
    connect_args={"connect_timeout": 10}
)
Base = declarative_base()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
