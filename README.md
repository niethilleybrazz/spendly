# Spendly

> Gerencie suas finanças de maneira dinâmica.

**[Ver demonstração →](https://spendly-o2va.onrender.com)**

> O servidor da demonstração pode levar cerca de um minuto para responder no primeiro acesso (hospedagem gratuita). Depois disso, a navegação é normal.

![Painel do Spendly](docs/painel.png)

## Sobre

Spendly é uma aplicação web full-stack para controle de finanças pessoais. Cada usuário tem a própria conta, registra receitas e despesas e acompanha a evolução do saldo em um painel com gráficos.

## Funcionalidades

- Cadastro e login com autenticação JWT e senhas protegidas com bcrypt
- Painel individual por usuário, com foto de perfil
- Registro de receitas e despesas por categoria
- Resumo com saldo total, total de receitas, total de despesas e transações recentes
- Gráficos de linha, barras e pizza (despesas dos últimos 30 dias e receitas dos últimos 60 dias)
- Exportação de receitas e despesas para Excel

## Tecnologias

| Camada | Stack |
| --- | --- |
| Front-end | React 19, Vite, Tailwind CSS, React Router, Recharts, Axios |
| Back-end | Node.js, Express, JWT, bcrypt, Multer |
| Banco de dados | MongoDB (Mongoose) |
| Infraestrutura | Docker Compose (desenvolvimento), Render (deploy) |

## Como executar

```bash
git clone https://github.com/niethilleybrazz/spendly.git
cd spendly
```

Crie o arquivo `backend/.env` a partir do exemplo abaixo:

```env
MONGO_URI=sua_string_de_conexao
JWT_SECRET=uma_chave_secreta
PORT=8000
CLIENT_URL=http://localhost:5173
```

### Com Docker (recomendado)

```bash
docker compose up --build
```

- Interface: `http://localhost:5173`
- API: `http://localhost:8000`

### Sem Docker

**Pré-requisitos:** Node.js 20+ e uma instância do MongoDB (local ou Atlas).

```bash
# terminal 1: API
cd backend
npm install
npm run dev

# terminal 2: interface
cd frontend/spendly
npm install
npm run dev
```

A interface fica disponível em `http://localhost:5173`.

### Produção

Na raiz do projeto, o build do front-end é servido pelo próprio Express:

```bash
npm run build
npm start
```

## API

Todas as rotas, exceto registro e login, exigem o header `Authorization: Bearer <token>`.

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Cria uma conta |
| POST | `/api/v1/auth/login` | Autentica o usuário |
| GET | `/api/v1/auth/getUser` | Dados do usuário logado |
| POST | `/api/v1/auth/upload-image` | Envia a foto de perfil |
| GET | `/api/v1/dashboard` | Resumo do painel |
| POST | `/api/v1/income/add` | Adiciona uma receita |
| GET | `/api/v1/income/get` | Lista as receitas |
| GET | `/api/v1/income/downloadexcel` | Exporta as receitas (.xlsx) |
| DELETE | `/api/v1/income/:id` | Remove uma receita |
| POST | `/api/v1/expense/add` | Adiciona uma despesa |
| GET | `/api/v1/expense/get` | Lista as despesas |
| GET | `/api/v1/expense/downloadexcel` | Exporta as despesas (.xlsx) |
| DELETE | `/api/v1/expense/:id` | Remove uma despesa |

## Estrutura

```
spendly/
├── backend/
│   ├── config/        # conexão com o banco
│   ├── controllers/   # regras de negócio
│   ├── middleware/    # autenticação e upload
│   ├── models/        # schemas do Mongoose
│   └── routes/
└── frontend/spendly/
    └── src/
        ├── components/
        ├── context/
        ├── hooks/
        ├── pages/
        └── utils/
```

## Próximos passos

- [ ] Testes automatizados no back-end e no front-end
- [ ] Migração para TypeScript
- [ ] Armazenamento das fotos de perfil em nuvem

## Autora

**Niethilley Alves Braz Pereira**
[GitHub](https://github.com/niethilleybrazz) · [LinkedIn](https://linkedin.com/in/niethilleybraz)
