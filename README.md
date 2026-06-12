# 🎓 Sistema de Gestão Acadêmica e Biblioteca

Este é um projeto *Full-Stack* desenvolvido para gerenciar dados acadêmicos (alunos, endereços, disciplinas e notas) e um sistema de biblioteca (livros). O sistema apresenta uma arquitetura robusta no backend com roteamento de múltiplos bancos de dados.

## 🚀 Tecnologias Utilizadas

### Backend
- **Python & Django:** Framework principal do servidor.
- **Django Ninja Extra:** Criação de APIs REST rápidas e modernas baseadas no FastAPI.
- **Múltiplos Bancos de Dados:**
  - **MySQL** (`db_escola`): Gerencia os dados do domínio de alunos, endereços e notas.
  - **PostgreSQL** (`db_biblioteca`): Gerencia os dados do domínio da biblioteca (livros).

### Frontend
- **React & TypeScript:** Interface de usuário dinâmica, tipada e componentizada.
- **Axios:** Consumo da API REST.
- **CSS:** Estilização das páginas e tabelas de dados.

---

## ⚙️ Arquitetura do Sistema

O backend está dividido em dois "domínios" principais através de apps do Django (`controle_aluno` e `controle_biblioteca`). O projeto utiliza uma classe customizada de roteamento (`BancoDadosRouter`) para garantir que as operações de leitura e escrita de cada domínio sejam direcionadas aos seus respectivos bancos de dados (MySQL ou PostgreSQL).

No frontend, a aplicação é dividida em páginas (`Alunos.tsx`, `Enderecos.tsx`, `Livros.tsx`) que consomem a API e gerenciam o estado usando Hooks do React (`useState`, `useEffect`).

---

## 🛠️ Como Executar o Projeto Localmente

### Pré-requisitos
- [Git](https://git-scm.com/)
- [Python 3.x](https://www.python.org/)
- [Node.js e npm](https://nodejs.org/)
- Servidor MySQL rodando localmente (porta padrão 3306)
- Servidor PostgreSQL rodando localmente (porta padrão 5432)

### 1. Clonando o Repositório
Em seu terminal, clone o projeto para a máquina local e acesse a pasta raiz:
```bash
git clone https://github.com/JM-0608/projetos_ap2.git
cd projetos_ap2
```

### 2. Configurando os Bancos de Dados
Certifique-se de ter os dois bancos criados em seus respectivos SGBDs locais:
```sql
-- No MySQL
CREATE DATABASE db_escola;

-- No PostgreSQL
CREATE DATABASE db_biblioteca;
```
*Nota: As credenciais de acesso aos bancos estão configuradas em `backend-1/core/settings.py`. Adapte-as conforme o seu ambiente.*

### 2. Rodando o Backend (Django)

Abra o terminal, navegue até a pasta do backend e siga os passos:

```bash
# Entre na pasta do backend
cd backend-1

# Crie e ative um ambiente virtual (recomendado)
python -m venv venv
source venv/Scripts/activate  # No Windows

# Instale as dependências (supondo que haja um requirements.txt)
pip install django django-ninja-extra django-cors-headers mysqlclient psycopg2

# Execute as migrações para o banco MySQL (Padrão)
python manage.py migrate

# Execute as migrações para o banco PostgreSQL (Biblioteca)
python manage.py migrate --database=biblioteca

# Inicie o servidor
python manage.py runserver
```
A API estará rodando em `http://127.0.0.1:8000/api/v1/`.

### 3. Rodando o Frontend (React)

Em um novo terminal, navegue até a pasta do frontend:

```bash
# Entre na pasta do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```
A aplicação estará disponível em `http://localhost:3000/`.

---
*Desenvolvido para a disciplina/projeto AP2.*