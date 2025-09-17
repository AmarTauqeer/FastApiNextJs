from fastapi.testclient import TestClient
from sqlalchemy import StaticPool, create_engine
import sqlalchemy
from sqlalchemy.orm import sessionmaker
from core.db import get_db
from main import app
from core.config import get_settings

settings = get_settings()

SQLALCHEMY_DATABASE_URL = settings.DATABASE_URL

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    poolclass= StaticPool,)

TestingSessionLocal = sessionmaker(autocommit = False, 
                                   autoflush=False, bind=engine)

Base = sqlalchemy.orm.declarative_base()


client = TestClient(app)


def override_get_db():
    database = TestingSessionLocal()
    yield database
    database.close()

app.dependency_overrides[get_db] = override_get_db

Base = sqlalchemy.orm.declarative_base()


def test_read_root():
    response = client.get("/")
    assert response.status_code ==200
    assert response.json() == "Hello World"


def test_posts_create():
    response = client.post(
        "/posts/", json={"title":"test title", "content":"test content"
                         ,"published":False}
    )
    assert response.status_code == 201, response.text
    data = response.json()
    for d in data:
        print(f"d= {d["title"]}")
        assert d["title"] == "test title"
        assert d["content"] == "test content"
        assert d["published"] == False


def test_posts_update():
    id=12
    response = client.patch(
        f"/posts/{id}", json={"title":"test title testing", 
                         "content":"test content testing"
                         ,"published":True, "id":12}
    )
    assert response.status_code == 200, response.text
    data = response.json()
    # print(data["title"])
    assert data["title"] == "test title testing"
    assert data["content"] == "test content testing"
    assert data["published"] == True


def test_posts_get():
    response = client.get(
        f"/posts/"
    )
    assert response.status_code == 200, response.text

def test_posts_get():
    id=4
    response = client.get(
        f"/posts/{id}"
    )
    assert response.status_code == 200, response.text
    data = response.json()
    assert data["title"] == "testing"
    assert data["content"] == "testing"
    assert data["published"] == False


def test_posts_delete():
    id=39
    response = client.delete(
        f"/posts/{id}"
    )
    assert response.status_code == 204, response.text