from fastapi import FastAPI
from db.database import Base, SessionLocal
from .auth import router as auth_routers
from db.database import engine
from db import models  # Import models to register them
from starlette.middleware.cors import CORSMiddleware


app = FastAPI()
# app.middleware("http")(auth_middleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this to your needs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routers, prefix="/user", tags=["users"])

Base.metadata.create_all(bind=engine)