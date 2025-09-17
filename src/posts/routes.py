from typing import List, Optional
from fastapi import HTTPException, Depends, Request
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from starlette import status
import posts.models as models
from posts.schema import CreatePost, PostBase, Post
from fastapi import APIRouter
from core.db import get_db
from core.security import oauth2_scheme
from posts.service import get_posts, posts_sent, get_post, delete_post, edit_post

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
    prefix='/posts',
    tags=['Posts'],
    dependencies=[Depends(oauth2_scheme)]
)

@router.get('/', response_model=List[Post])
async def get_posts_all(db: Session = Depends(get_db)):

    list_of_posts = await get_posts(db=db)
    return  list_of_posts

@router.post('/', status_code=status.HTTP_201_CREATED, response_model=List[Post])
async def test_posts_sent(post_post:CreatePost, db:Session = Depends(get_db)):

    new_post = await posts_sent(post_post=post_post, db=db)
    return [new_post]


@router.get('/{id}', response_model=Post, status_code=status.HTTP_200_OK)
async def get_one_post(id:int ,db:Session = Depends(get_db)):

    idv_post = await get_post(id=id, db=db)

    if idv_post is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"The id: {id} you requested for does not exist")
    return idv_post

@router.delete('/{id}', status_code=status.HTTP_204_NO_CONTENT)
async def delete_test_post(id:int, db:Session = Depends(get_db)):

    deleted_post = await delete_post(id=id, db=db)

    if deleted_post.first() is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=f"The id: {id} you requested for does not exist")
    deleted_post.delete(synchronize_session=False)
    db.commit()


@router.patch('/{id}', response_model=CreatePost)
async def update_post(update_post:PostBase, id:int, db:Session = Depends(get_db)):
    updated_post =  await edit_post(update_post,id,db)
    
    if updated_post.first() is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"The id:{id} does not exist")

    updated_post.update(update_post.dict(), synchronize_session=False)
    db.commit()
    
    return  updated_post.first()


