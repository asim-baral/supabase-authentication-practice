from pydantic import BaseModel

class UserLogin(BaseModel):
    email: str
    password: str

class UserSignup(BaseModel):
    full_name: str
    username: str
    email: str
    password: str