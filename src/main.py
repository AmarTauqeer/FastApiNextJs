import users.model as models
from core.db import engine
from auth.routes import router as AuthRouter
from auth.routes import user_router as GuestRouter
from users.routes import router as UserRouter
from posts.routes import router as PostRouter
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware

from core.security import JWTAuth
from starlette.middleware.authentication import AuthenticationMiddleware

app = FastAPI()

origins = [
    "http://localhost.tiangolo.com",
    "https://localhost.tiangolo.com",
    "http://localhost",
    "http://127.0.0.1",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.add_middleware(AuthenticationMiddleware, backend= JWTAuth())
routers = [UserRouter, AuthRouter, GuestRouter, PostRouter]
for router in routers:
    app.include_router(router)


models.Base.metadata.create_all(bind=engine)


@app.get("/")
def read_root():
    return "Hello World"
