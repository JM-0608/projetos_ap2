from typing import List
from django.shortcuts import get_object_or_404
from ninja_extra import route, api_controller
from .models import TbLivros, TbCategoria
from .schemas import LivroIn, LivroOut, CategoriaIn, CategoriaOut, StatusOut

@api_controller("/controle_biblioteca", tags=["Biblioteca"])
class ControleBibliotecaView:
    
    @route.get("/consultar_categorias", response=List[CategoriaOut])
    def consultar_categorias(self):
        return TbCategoria.objects.all()

    @route.post("/criar_categoria/", response=CategoriaOut)
    def criar_categoria(self, data: CategoriaIn):
        categoria = TbCategoria.objects.create(**data.dict())
        return categoria

    @route.get("/consultar_livros", response=List[LivroOut])
    def consultar_livros(self):
        return TbLivros.objects.all()
    
    @route.get("/consultar_livro/{id}", response=LivroOut)
    def consultar_livro_por_id(self, id: int):
        return get_object_or_404(TbLivros, id=id)

    @route.post('/criar_livro/', response=LivroOut)
    def criar_livro(self, data: LivroIn):
        livro = TbLivros.objects.create(**data.dict())
        return livro
    
    @route.delete('/deletar_livro/{id}', response=StatusOut)
    def deletar_livro(self, id: int):
        livro = TbLivros.objects.filter(id=id).first()
        if livro:
            livro.delete()
            return {"status": "Livro deletado"}
        return {"status": "Livro nao encontrado"}
    
    @route.put('/atualizar_livro/{id}', response=LivroOut)
    def atualizar_livro(self, id: int, data: LivroIn):
        livro = get_object_or_404(TbLivros, id=id)
        for atributo, valor in data.dict().items():
            setattr(livro, atributo, valor)
        livro.save()
        return livro