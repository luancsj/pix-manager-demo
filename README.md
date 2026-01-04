# React + Next + Tailwind + TanStack (Demo PIX)

Instruções rápidas:

1. Instale dependências:

```bash
npm install
```

2. Inicie em modo de desenvolvimento:

```bash
npm run dev
```

3. Abra http://localhost:3000

O projeto inclui:
- Next.js (páginas)
- Tailwind CSS
- TanStack Query (`@tanstack/react-query`) para fetch/caching
- TanStack Table (`@tanstack/react-table`) para exibir a lista
- API simples em `pages/api/pix.js` que grava/ler em `data/pix.json` (demo)

Observações:
- Para produção, substitua a persistência por um banco real (Postgres, SQLite, etc.)
- Para usar `shadcn` oficialmente, rode o setup do `shadcn/ui` e adapte os componentes em `components/`
 - Para produção, substitua a persistência por um banco real (Postgres, SQLite, etc.)
 - Projeto reorganizado: `components/ui`, `components/layout`, `components/auth`.
 - Login demo disponível em `/login` — credenciais: `user@example.com` / `password123`.
