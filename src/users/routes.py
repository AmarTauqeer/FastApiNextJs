from typing import List, Optional
from fastapi import HTTPException, Depends, Request, status
from fastapi.responses import JSONResponse
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from starlette import status
import users.model as models
from users.responses import UserResponse
from users.schema import UserUpdate, CreateUserRequest
from fastapi import APIRouter
from core.db import get_db
from users.service import create_user_account
from core.security import get_password_hash
from core.security import oauth2_scheme


class OAuth2PasswordBearerWithCookie(OAuth2PasswordBearer):
    async def __call__(self, request: Request) -> Optional[str]:
        # Get from header for Swagger docs
        try:
            token = await super().__call__(request)
            return token
        except HTTPException:
            # Cookie for client app
            token = request.cookies.get("auth-token")
            if not token:
                if self.auto_error:
                    raise HTTPException(
                        status_code=401,
                        detail="Not authenticated",
                        headers={"WWW-Authenticate": "Bearer"},
                    )
                else:
                    return None
            return token

oauth2_scheme = OAuth2PasswordBearerWithCookie(tokenUrl="/auth/token")




router = APIRouter(
    prefix='/users',
    tags=['User']
)

# create
@router.post('', status_code=status.HTTP_201_CREATED)
async def register(data:CreateUserRequest, db: Session = Depends(get_db)):
   await create_user_account(data=data, db=db)
   message ='User account is created successfully.'
   return JSONResponse(content=message)

# get all
@router.get('/', response_model=List[UserResponse], dependencies=[Depends(oauth2_scheme)])
async def users_list(db: Session = Depends(get_db)):

    users = db.query(models.User).all()

    return  users

# get by id
@router.get('/{id}', response_model=UserResponse, status_code=status.HTTP_200_OK, dependencies=[Depends(oauth2_scheme)])
def get_user_by_id(id:int ,db:Session = Depends(get_db)):

    user = db.query(models.User).filter(models.User.id == id).first()

    if user is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"The id: {id} you requested for does not exist")
    return user

# delete
@router.delete('/{id}', status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(oauth2_scheme)])
def delete_user(id:int, db:Session = Depends(get_db)):

    deleted_user = db.query(models.User).filter(models.User.id == id)


    if deleted_user.first() is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=f"The id: {id} you requested for does not exist")
    deleted_user.delete(synchronize_session=False)
    db.commit()


# update
@router.patch('/update/{id}', response_model=UserResponse, dependencies=[Depends(oauth2_scheme)])
def update_test_user(update_user:UserUpdate, id:int, db:Session = Depends(get_db)):

    updated_user =  db.query(models.User).filter(models.User.id == id)
    # hashing password 
    update_user.password = get_password_hash(update_user.password)

    if updated_user.first() is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"The id:{id} does not exist")
    updated_user.update(update_user.dict(), synchronize_session=False)
    db.commit()


    return  updated_user.first()