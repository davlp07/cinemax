
# 🎬 Cinemax

> 🚧 **Status do Projeto:** Em desenvolvimento

Plataforma web full-stack para gestão de cinemas e venda de ingressos, com portais separados para **clientes** e **administradores de cinema**.

---

## 🚀 Tecnologias Utilizadas

* **Front-end & Full-Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS
* **Back-end & Banco de Dados:** Prisma ORM, MySQL
* **Autenticação:** NextAuth.js (Credenciais e Google OAuth)
* **Infraestrutura:** Docker

---

## ✨ Funcionalidades Implementadas (Até o momento)

* **Autenticação e Controle de Acesso (RBAC):** Fluxos separados de login e proteção de rotas via middleware para clientes (`/cliente`) e administradores (`/cinema`).
* **Gestão de Cinemas:** Criação, listagem e seleção de unidades de cinema (`CinemaForm`, `CinemaSelectionList`, `CinemaSelector`).
* **Estrutura de Salas:** Base para configuração e gerenciamento de salas de exibição (`Rooms`).
* **Portal do Cliente:** Busca local de cinemas, visualização de sessões e seção de ingressos (`ClientCinemaSection`, `ClientTicketsSection`).

---

## 📂 Estrutura do Projeto

```text
├── app/
│   ├── api/auth/        # Rotas de autenticação (NextAuth)
│   ├── cinema/          # Portal administrativo (login, criar, selecionar)
│   └── cliente/         # Portal do cliente (login, visualização)
├── components/
│   ├── cinema/          # Componentes de gestão de cinema e salas
│   ├── client/          # Componentes de busca e ingressos do cliente
│   ├── common/          # Componentes compartilhados (Login Google, Modais)
│   └── layout/          # Menu, Providers e navegação
├── core/
│   ├── actions/         # Server Actions (cinema, login, room, user)
│   └── services/        # Regras de negócio e acesso a dados
├── prisma/              # Schema e configuração do banco de dados
└── utils/               # Validadores e funções auxiliares
```

---

## ⚙️ Como Rodar Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/davlp07/cinemax.git](https://github.com/davlp07/cinemax.git)
   cd cinemax
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com as credenciais do banco e autenticação:
   ```env
   DATABASE_URL="mysql://usuario:senha@localhost:3306/cinemax"
   AUTH_SECRET="sua_chave_secreta"
   AUTH_GOOGLE_ID="seu_google_client_id"
   AUTH_GOOGLE_SECRET="seu_google_client_secret"
   ```

4. **Sincronize o banco de dados com o Prisma:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000`.
