
# 🎬 Cinemax

> 🚧 **Status do Projeto:** Em desenvolvimento

Plataforma web full-stack para gestão de cinemas e venda de ingressos, com portais separados para **clientes** e **administradores de cinema**[cite: 7].

---

## 🚀 Tecnologias Utilizadas

* **Front-end & Full-Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS
* **Back-end & Banco de Dados:** Prisma ORM, MySQL
* **Autenticação:** NextAuth.js (Credenciais e Google OAuth)
* **Infraestrutura:** Docker[cite: 7]

---

## ✨ Funcionalidades Implementadas (Até o momento)

* **Autenticação e Controle de Acesso (RBAC):** Fluxos separados de login e proteção de rotas via middleware para clientes (`/cliente`) e administradores (`/cinema`)[cite: 7].
* **Gestão de Cinemas:** Criação, listagem e seleção de unidades de cinema (`CinemaForm`, `CinemaSelectionList`, `CinemaSelector`)[cite: 7].
* **Estrutura de Salas:** Base para configuração e gerenciamento de salas de exibição (`Rooms`)[cite: 7].
* **Portal do Cliente:** Busca local de cinemas, visualização de sessões e seção de ingressos (`ClientCinemaSection`, `ClientTicketsSection`)[cite: 7].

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
```[cite: 7]

---

## ⚙️ Como Rodar Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/davlp07/cinemax.git](https://github.com/davlp07/cinemax.git)
   cd cinemax
