from datetime import datetime, timezone, timedelta
from fastapi import APIRouter, status, Depends, Header, Request, Response
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from core.db import get_db
from auth.service import get_token, get_refresh_token
from typing import Annotated

from core.security import oauth2_scheme
from users.responses import UserResponse
from users.schema import SignInRequest

router = APIRouter(
    prefix = '/auth',
    tags = ['Auth'],
    responses={404: {"description":"Not found"}},
)

user_router = APIRouter(
    prefix='/users',
    tags=['User'],
    responses={404: {"description":"Not found"}},
    dependencies=[Depends(oauth2_scheme)]
)

@router.post("/signin", status_code=status.HTTP_200_OK)
async def authenticate_user(response:Response,data: SignInRequest, db:Session = Depends(get_db)):
    data= await get_token(data=data, db=db);
    expires = datetime.now(timezone.utc) + timedelta(days=30)
    response.set_cookie(key="auth-token", value=data.access_token, httponly=True, samesite=None, expires=expires, domain="127.0.0.1")
    response.set_cookie(key="auth-refresh-token", value=data.refresh_token, httponly=True, samesite=None, expires=expires, domain="127.0.0.1")
    return data


@router.post("/token", status_code=status.HTTP_200_OK)
async def authenticate_user(data: Annotated[OAuth2PasswordRequestForm, Depends()], db:Session = Depends(get_db)):
    return await get_token(data=data, db=db)


@router.post("/refresh", status_code=status.HTTP_200_OK)
async def refresh_access_token(refresh_token: str=Header(), db:Session = Depends(get_db)):
    return await get_refresh_token(token=refresh_token, db=db)


@user_router.post("/me", status_code=status.HTTP_200_OK, response_model=UserResponse)
def get_user_detail(request:Request):
    return request.user

@router.get("/logout")
async def logout(request: Request, response: Response, db:Session = Depends(get_db)):
    # Also tried following two comment lines
    # response.set_cookie(key="access_token", value="", max_age=1)
    # response.delete_cookie("access_token", domain="localhost")
    response.delete_cookie("auth-token", domain="127.0.0.1")
    response.delete_cookie("auth-refresh-token", domain="127.0.0.1")
    return {'response':"success"}