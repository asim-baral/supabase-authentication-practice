from sqlalchemy import Column, Integer, String
from .database import Base

class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    # Store Supabase UUID so we can map JWT 'sub' claim to our local user
    supabase_user_id = Column(String, unique=True, index=True, nullable=False)
    # password_hash = Column(String, nullable=False)