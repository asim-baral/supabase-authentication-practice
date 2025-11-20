from fastapi import APIRouter, Depends, HTTPException, Request, Response, status, Header
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session
from db.database import supabase
from db.database import get_db
from db.models import User
import jwt
from db.database import SUPABASE_JWT_SECRET
from db.schemas import UserLogin, UserSignup

router = APIRouter()

# Dependency function to extract and verify JWT token from Authorization header or cookies
async def get_current_user(request: Request, authorization: str = Header(None)):
    token = None
    
    # Try Authorization header first
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization.split(" ", 1)[1]
    
    # Fallback to cookie
    if not token:
        token = request.cookies.get("sb-access-token")
    
    if not token:
        print("No token found in Authorization header or cookies")
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
    
    try:
        # Supabase JWT audience is usually 'authenticated'
        payload = jwt.decode(
            token,
            SUPABASE_JWT_SECRET,
            algorithms=["HS256"],
            audience="authenticated",
            options={"verify_aud": True}
        )
        return payload
    except jwt.ExpiredSignatureError:
        print("Token expired")
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token has expired, Please Login again")
    except jwt.InvalidTokenError as e:
        print(f"Invalid token: {e}")
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid authentication token")
    except Exception as e:
        print(f"Token decode error: {e}")
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")


@router.get("/get_user_info")
async def read_user(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    
    # JWT payload from Supabase uses 'sub' for user ID
    user_id = current_user.get("sub")
    print(f"User ID from token: {user_id}")
    
    if not user_id:
        raise HTTPException(status_code=401, detail="Unauthorized - no user ID in token")
    
    user = db.query(User).filter(User.supabase_user_id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found in database")
    
    return {"id": user.id, "username": user.username, "email": user.email, "full_name": user.full_name}