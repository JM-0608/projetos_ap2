from typing import Optional
from ninja import Schema
from decimal import Decimal

class CategoriaIn(Schema):
    nome_categoria: str

class CategoriaOut(Schema):
    id: int
    nome_categoria: str

class LivroOut(Schema):
    id: int
    titulo: str
    categoria_id: Optional[int] = None
    preco: Optional[Decimal] = None
    autor: Optional[str] = None

class LivroIn(Schema):
    titulo: str
    categoria_id: Optional[int] = None
    preco: Optional[Decimal] = None
    autor: Optional[str] = None

class StatusOut(Schema):
    status: str