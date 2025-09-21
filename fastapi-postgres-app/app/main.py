from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from typing import List
import asyncpg
import os

app = FastAPI()

class Item(BaseModel):
    id: int | None = None
    name: str
    description: str | None = None

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@db:5432/mydb")

async def get_db():
    conn = await asyncpg.connect(DATABASE_URL)
    try:
        yield conn
    finally:
        await conn.close()

@app.on_event("startup")
async def startup():
    conn = await asyncpg.connect(DATABASE_URL)
    await conn.execute('''
        CREATE TABLE IF NOT EXISTS items (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT
        )
    ''')
    await conn.close()

@app.get("/")
async def read_root():
    return {"message": "API FastAPI avec docker"}

@app.get("/items", response_model=List[Item])
async def read_items(conn=Depends(get_db)):
    rows = await conn.fetch("SELECT * FROM items")
    return [Item(**dict(row)) for row in rows]

@app.post("/items", response_model=Item)
async def create_item(item: Item, conn=Depends(get_db)):
    row = await conn.fetchrow(
        "INSERT INTO items (name, description) VALUES ($1, $2) RETURNING *",
        item.name, item.description
    )
    return Item(**dict(row))

@app.get("/items/{item_id}", response_model=Item)
async def read_item(item_id: int, conn=Depends(get_db)):
    row = await conn.fetchrow("SELECT * FROM items WHERE id = $1", item_id)
    if not row:
        raise HTTPException(status_code=404, detail="Item not found")
    return Item(**dict(row))
