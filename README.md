# Slotly

Sistema de agendamento para barbearias.

**Tecnologias:** Next.js, TypeScript, Tailwind CSS, Prisma e PostgreSQL.

## Rodando no seu computador

Você precisa do Node.js 22 ou mais recente e do Docker Desktop aberto.

1. Instale as dependências: `npm install`
2. Copie `.env.example` para `.env`
3. Suba o banco: `npm run db:up`
4. Crie as tabelas: `npm run db:deploy`
5. Gere o cliente do banco: `npx prisma generate`
6. Carregue os dados de exemplo: `npm run db:seed`
7. Inicie o site: `npm run dev` e abra http://localhost:3000

O banco local usa a porta **5433**, para não conflitar com um PostgreSQL já instalado na porta 5432.

## Arquitetura do frontend

Os componentes seguem o **Atomic Design**, do menor para o maior:

| Nível | Pasta | O que entra | Exemplos |
|---|---|---|---|
| Átomos | `components/atoms` | peças básicas e indivisíveis | `button`, `input`, `rating-badge` |
| Moléculas | `components/molecules` | átomos combinados com um único propósito | `search-form`, `barbershop-card` |
| Organismos | `components/organisms` | blocos completos da interface | `header`, `barbershop-section` |
| Templates | `components/templates` | a estrutura da tela, sem buscar dados | `home-template` |
| Páginas | `app` | buscam os dados e preenchem o template | `app/page.tsx` |

Cada nível pode usar componentes do próprio nível ou dos níveis abaixo, nunca dos de cima. O `npm run lint` acusa erro se essa regra for quebrada.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | inicia o site em modo de desenvolvimento |
| `npm run build` | gera a versão de produção |
| `npm test` | testa as regras de agenda |
| `npm run lint` / `npm run typecheck` | verificam o código |
| `npm run db:migrate` | cria uma migração após mudar o `schema.prisma` |
| `npm run db:deploy` | aplica as migrações existentes |
| `npm run db:seed` | carrega os dados de exemplo (fictícios) |

## Publicando (Vercel + Neon)

1. Envie o repositório para o GitHub.
2. Crie um banco PostgreSQL no Neon e copie a URL de conexão.
3. Importe o repositório na Vercel e cadastre a variável `DATABASE_URL` com essa URL.
4. Aplique as migrações no banco de produção: rode `npm run db:deploy` com `DATABASE_URL` apontando para ele.
5. Faça o deploy.

Repita o passo 4 sempre que houver uma migração nova. O `db:seed` cria barbearias e clientes fictícios: não o use em um banco com dados reais.
