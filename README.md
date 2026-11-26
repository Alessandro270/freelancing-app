# Bom de Freela

**Bom de Freela** é uma plataforma web de freelancing voltada para o mercado angolano. O projeto conecta **clientes** que publicam projectos a **freelancers** que apresentam propostas, gerem contratos e constroem uma reputação através de avaliações.

A aplicação é um frontend desenvolvido em Nuxt/Vue e comunica com uma API REST externa.

## Funcionalidades

### Para clientes

- Criar uma conta com perfil de cliente.
- Publicar projectos com título, descrição, orçamento, prazo, habilidades e categoria.
- Consultar, filtrar e pesquisar projectos.
- Gerir os próprios projectos e cancelar projectos abertos.
- Explorar freelancers.
- Receber propostas e aceitar ou rejeitar candidatos.
- Visualizar e gerir contratos.
- Avaliar freelancers ao concluir uma contratação.
- Criar e editar o perfil da empresa ou organização.

### Para freelancers

- Criar uma conta com perfil de freelancer.
- Consultar oportunidades por categoria, estado e orçamento.
- Enviar propostas com carta de apresentação, preço e prazo de entrega.
- Consultar e retirar propostas próprias.
- Gerir contratos associados.
- Avaliar clientes ao concluir uma contratação.
- Construir um perfil profissional com ocupação, habilidades, descrição, idiomas, certificações e portfólio.
- Acompanhar estatísticas de propostas, contratos, avaliações e conclusão do perfil.

### Experiência de utilização

- Landing page em português com apresentação da plataforma e categorias.
- Pesquisa global de projectos por texto.
- Filtros por categoria, estado e intervalo de orçamento.
- Paginação de projectos e freelancers.
- Navegação adaptada ao tipo de utilizador (`client`, `freelancer` ou `admin`).
- Layout responsivo para desktop e dispositivos móveis.
- Estados de carregamento, listas vazias, mensagens de erro e modais reutilizáveis.
- Tema escuro com paleta azul/magenta e componentes visuais personalizados.
- Valores apresentados em Kwanza angolano (AOA).

## Módulos da aplicação

| Módulo | Responsabilidade |
|---|---|
| Autenticação | Registo, login, persistência da sessão e logout |
| Projectos | Pesquisa, criação, detalhe, filtros, projecto próprio e cancelamento |
| Propostas | Envio, consulta, alteração de estado e retirada |
| Contratos | Listagem, detalhe e alteração do estado do contrato |
| Perfis | Perfis específicos de clientes e freelancers |
| Avaliações | Criação, consulta e cálculo da classificação média |
| Utilizadores | Pesquisa de utilizadores/freelancers e visualização de perfil público |
| Categorias | Navegação e associação de projectos a categorias |

## Rotas principais

| Rota | Descrição |
|---|---|
| `/` | Landing page |
| `/auth/login` | Iniciar sessão |
| `/auth/register` | Criar conta |
| `/projects` | Pesquisar projectos |
| `/projects/create` | Publicar projecto |
| `/projects/my` | Projectos do cliente autenticado |
| `/projects/:id` | Detalhe do projecto e propostas |
| `/freelancers` | Explorar freelancers |
| `/proposals/my` | Propostas do freelancer autenticado |
| `/contracts` | Contratos do utilizador autenticado |
| `/contracts/:id` | Detalhe do contrato, estado e avaliação |
| `/profile/client` | Perfil e painel do cliente |
| `/profile/freelancer` | Perfil e painel do freelancer |
| `/profile/user/:id` | Perfil público e avaliações do utilizador |

## Tecnologias

- **Nuxt 4.3** — framework SSR/full-stack para Vue.
- **Vue 3.5** — composição reativa da interface.
- **Vue Router 4** — navegação entre páginas.
- **TypeScript** — tipagem no código da aplicação.
- **Pinia 3** — estado global de autenticação.
- **@pinia/nuxt** — integração do Pinia com Nuxt.
- **Tailwind CSS 4** — estilos utilitários e tema personalizado.
- **@tailwindcss/vite** — integração do Tailwind com o Vite/Nuxt.
- **Fetch API** — comunicação nativa com a API REST.
- **localStorage** — persistência local do token e dos dados do utilizador.

## Arquitetura

```text
app/
├── assets/css/          # Tema, classes utilitárias e componentes CSS
├── components/          # Componentes reutilizáveis da interface
├── composables/         # Integração HTTP com a API
├── layouts/             # Layout público/autenticado e estrutural
├── middleware/          # Protecção global das rotas
├── pages/               # Páginas e rotas geradas pelo Nuxt
└── stores/              # Estado de autenticação Pinia

public/                  # Ficheiros estáticos
nuxt.config.ts           # Configuração do Nuxt e API pública
```

### Fluxo de autenticação

1. O utilizador envia o registo ou login para a API.
2. A resposta fornece `access_token` e os dados do utilizador.
3. A store Pinia guarda a sessão em memória.
4. O token e o utilizador são persistidos no `localStorage`.
5. O middleware global redirecciona utilizadores não autenticados para `/auth/login`.
6. Utilizadores já autenticados são impedidos de permanecer nas páginas de autenticação.

O bearer token é enviado automaticamente pelo composable `useApi` no cabeçalho `Authorization` das requisições autenticadas.

### Integração REST

A base da API está configurada em `nuxt.config.ts`:

```text
http://localhost:3001/v1/api
```

Principais grupos de endpoints utilizados:

```text
/auth/signup, /auth/login
/category
/project, /project/my
/proposal, /proposal/my, /proposal/project/:id
/contract
/profile/client, /profile/freelancer
/user, /user/:id
/review, /review/user/:id, /review/user/:id/rating
```

As respostas podem chegar directamente como objeto/lista ou agrupadas em `data`, `meta` e `total`; os componentes suportam ambos os formatos.

## Pré-requisitos

- Node.js 20 ou superior recomendado.
- npm.
- Uma instância da API REST compatível disponível em `http://localhost:3001/v1/api`, ou outra URL configurada no projeto.

## Instalação e execução

Instale as dependências:

```bash
npm install
```

Configure a URL da API em [nuxt.config.ts](nuxt.config.ts), na propriedade `runtimeConfig.public.apiBase`:

```ts
runtimeConfig: {
  public: {
    apiBase: "http://localhost:3001/v1/api",
  },
}
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Scripts disponíveis

```bash
npm run dev        # Servidor de desenvolvimento
npm run build      # Build de produção
npm run preview    # Pré-visualização do build
npm run generate   # Geração estática
npm run postinstall # Preparação interna do Nuxt
```

## Build de produção

```bash
npm run build
npm run preview
```

Para gerar uma saída estática:

```bash
npm run generate
```

Os artefactos gerados ficam em `.output/` ou `dist/`, que são ignorados pelo Git.

## Estrutura relevante

- [app/composables/useApi.ts](app/composables/useApi.ts) — cliente HTTP, parâmetros de pesquisa e autorização.
- [app/stores/auth.ts](app/stores/auth.ts) — sessão, utilizador e getters por função.
- [app/middleware/auth.global.ts](app/middleware/auth.global.ts) — protecção das rotas privadas.
- [app/layouts/default.vue](app/layouts/default.vue) — estrutura principal da aplicação.
- [app/components/TopHeader.vue](app/components/TopHeader.vue) — navegação, categorias e pesquisa.
- [app/pages/projects/index.vue](app/pages/projects/index.vue) — descoberta e filtragem de projectos.
- [app/pages/projects/[id].vue](app/pages/projects/%5Bid%5D.vue) — detalhe do projecto e propostas.
- [app/pages/contracts/[id].vue](app/pages/contracts/%5Bid%5D.vue) — gestão e avaliação do contrato.

## Estado do projeto

Este repositório contém o frontend da plataforma. Os serviços de backend, base de dados, contratos de API completos e seeds não estão incluídos. Algumas páginas dependem de uma API compatível para apresentar dados reais e a URL deve ser configurada manualmente no ficheiro Nuxt.
