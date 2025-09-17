from posts import models

async def get_posts(db):
    posts = db.query(models.Post).all()
    return posts

async def get_post(id, db):
    post = db.query(models.Post).filter(models.Post.id == id).first()
    return post


async def posts_sent(post_post, db):
    new_post = models.Post(**post_post.dict())
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return new_post

async def edit_post(update_post,id, db):
    updated_post =  db.query(models.Post).filter(models.Post.id == id)
    return updated_post

async def delete_post(id, db):
    delete_post = db.query(models.Post).filter(models.Post.id == id)
    return delete_post