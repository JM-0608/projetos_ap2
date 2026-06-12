from typing import List
from django.shortcuts import render, get_object_or_404
from ninja_extra import route, api_controller
from controle_aluno.models import Aluno, Endereco, Disciplina, Nota
from controle_aluno.schemas import AlunoIn, AlunoOut, AlunoMatriculaOut, EnderecoIn, EnderecoOut, EnderecoDeleteOut, DisciplinaIn, DisciplinaOut, DisciplinaDeleteOut, NotaIn, NotaOut, NotaDeleteOut

@api_controller("/controle_aluno",)
class ControleAlunosView:
    @route.get("/consultar_alunos", response=List[AlunoOut])
    def consultar_alunos(self):
        return Aluno.objects.all()
    
    @route.get("/consultar_alunos/{id}", response=List[AlunoOut])
    def consultar_aluno_por_id(self, id: int):
        return Aluno.objects.filter(id=id)

    @route.post('/criar_aluno/', response=AlunoOut)
    def criar_aluno(self, data: AlunoIn):
        aluno = Aluno.objects.create(**data.dict())
        return aluno
    
    @route.delete('/deletar_aluno/{id}', response=AlunoMatriculaOut)
    def deletar_aluno(self, id: int):
        aluno = Aluno.objects.filter(id=id)
        if aluno:
            aluno.delete()
            return {"status": "Aluno deletado"}
        return {"status": "Aluno nao encontrado"}
    
    @route.put('/atualizar_aluno/{id}', response=AlunoOut)
    def atualizar_aluno(self, id: int, data: AlunoIn):
        aluno = get_object_or_404(Aluno, id=id)
        
        # Iteramos sobre os dados validados que vieram do payload (AlunoIn)
        # e atualizamos a instância do banco de dados dinamicamente.
        for atributo, valor in data.dict().items():
            setattr(aluno, atributo, valor)
            
        aluno.save()
        return aluno

    @route.get("/consultar_enderecos", response=List[EnderecoOut])
    def consultar_enderecos(self):
        return Endereco.objects.all()
    
    @route.get("/consultar_enderecos/{id}", response=List[EnderecoOut])
    def consultar_endereco_por_id(self, id: int):
        return Endereco.objects.filter(id=id)

    @route.post('/criar_endereco/', response=EnderecoOut)
    def criar_endereco(self, data: EnderecoIn):
        endereco = Endereco.objects.create(**data.dict())
        return endereco
    
    @route.delete('/deletar_endereco/{id}', response=EnderecoDeleteOut)
    def deletar_endereco(self, id: int):
        endereco = Endereco.objects.filter(id=id)
        if endereco:
            endereco.delete()
            return {"status": "Endereco deletado"}
        return {"status": "Endereco nao encontrado"}
    
    @route.put('/atualizar_endereco/{id}', response=EnderecoOut)
    def atualizar_endereco(self, id: int, data: EnderecoIn):
        endereco = get_object_or_404(Endereco, id=id)
        for atributo, valor in data.dict().items():
            setattr(endereco, atributo, valor)
        endereco.save()
        return endereco

    @route.get("/consultar_disciplinas", response=List[DisciplinaOut])
    def consultar_disciplinas(self):
        return Disciplina.objects.all()
    
    @route.get("/consultar_disciplinas/{id}", response=List[DisciplinaOut])
    def consultar_disciplina_por_id(self, id: int):
        return Disciplina.objects.filter(id=id)

    @route.post('/criar_disciplina/', response=DisciplinaOut)
    def criar_disciplina(self, data: DisciplinaIn):
        disciplina = Disciplina.objects.create(**data.dict())
        return disciplina
    
    @route.delete('/deletar_disciplina/{id}', response=DisciplinaDeleteOut)
    def deletar_disciplina(self, id: int):
        disciplina = Disciplina.objects.filter(id=id)
        if disciplina:
            disciplina.delete()
            return {"status": "Disciplina deletada"}
        return {"status": "Disciplina nao encontrada"}
    
    @route.put('/atualizar_disciplina/{id}', response=DisciplinaOut)
    def atualizar_disciplina(self, id: int, data: DisciplinaIn):
        disciplina = get_object_or_404(Disciplina, id=id)
        for atributo, valor in data.dict().items():
            setattr(disciplina, atributo, valor)
        disciplina.save()
        return disciplina

    @route.get("/consultar_notas", response=List[NotaOut])
    def consultar_notas(self):
        return Nota.objects.all()
    
    @route.get("/consultar_notas/{id}", response=List[NotaOut])
    def consultar_nota_por_id(self, id: int):
        return Nota.objects.filter(id=id)

    @route.post('/criar_nota/', response=NotaOut)
    def criar_nota(self, data: NotaIn):
        nota = Nota.objects.create(**data.dict())
        return nota
    
    @route.delete('/deletar_nota/{id}', response=NotaDeleteOut)
    def deletar_nota(self, id: int):
        nota = Nota.objects.filter(id=id)
        if nota:
            nota.delete()
            return {"status": "Nota deletada"}
        return {"status": "Nota nao encontrada"}
    
    @route.put('/atualizar_nota/{id}', response=NotaOut)
    def atualizar_nota(self, id: int, data: NotaIn):
        nota = get_object_or_404(Nota, id=id)
        for atributo, valor in data.dict().items():
            setattr(nota, atributo, valor)
        nota.save()
        return nota

    