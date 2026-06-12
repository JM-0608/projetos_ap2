from typing import Optional
from ninja import Schema
from .models import Aluno, Endereco

# 1. Defina o Schema para o Aluno
class AlunoOut(Schema):
    id: int
    matricula: str
    nome_aluno: str
    email: Optional[str]
    # nome_mae: Optional[float] # Nota: No seu model está FloatField, é isso mesmo?
    # Se quiser o ID do endereço:
    endereco_id: Optional[int] = None

class AlunoIn(Schema):
    matricula: str
    nome_aluno: str
    email: Optional[str]
    # nome_mae: Optional[float] # Nota: No seu model está FloatField, é isso mesmo?
    # Se quiser o ID do endereço:
    endereco_id: Optional[int] = None

class AlunoMatriculaOut(Schema):
    status: str

# 2. Defina os Schemas para o Endereco
class EnderecoOut(Schema):
    id: int
    cep: str
    endereco: str
    bairro: Optional[str] = None
    cidade: str
    estado: str
    regiao: Optional[str] = None

class EnderecoIn(Schema):
    cep: str
    endereco: str
    bairro: Optional[str] = None
    cidade: str
    estado: str
    regiao: Optional[str] = None

class EnderecoDeleteOut(Schema):
    status: str

class DisciplinaOut(Schema):
    id: int
    nome_disciplina: str
    carga: int
    semestre: int

class DisciplinaIn(Schema):
    nome_disciplina: str
    carga: int
    semestre: int

class DisciplinaDeleteOut(Schema):
    status: str

class NotaOut(Schema):
    id: int
    aluno_id: int
    disciplina_id: int
    nota: Optional[float] = None

class NotaIn(Schema):
    aluno_id: int
    disciplina_id: int
    nota: Optional[float] = None

class NotaDeleteOut(Schema):
    status: str