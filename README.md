# Lineage 2 Trade Market - Marketplace de Comércio

View: https://3000-iputpmelajcsu285vbi07-a97154d0.manusvm.computer/

Marketplace interativo e imersivo para compra e venda de itens, Adena e contas de Lineage 2 com integração MetaMask e pagamento em MATIC.

## 🎮 Características Principais

- **Autenticação OAuth**: Sistema de login seguro com Manus OAuth
- **Integração MetaMask**: Conecte sua carteira e pague em MATIC (0,10 MATIC por ordem)
- **Tipos de Venda**: Itens, Adena (com cálculo automático de valor por 1kk) e Contas
- **Filtros Avançados**: Busque por servidor, tipo de item e faixa de preço
- **Sistema de Taxas**: 10% para transações acima de $100, taxa fixa de $10 abaixo
- **Design Medieval Fantasy**: Interface estilo Lineage 2 com tema dark e efeitos visuais
- **Validade de Ordens**: Ordens expiram automaticamente após 30 dias

## 🛠️ Stack Tecnológico

- **Frontend**: React 19, TypeScript, Tailwind CSS 4, Vite
- **Backend**: Express 4, tRPC 11, Node.js
- **Banco de Dados**: MySQL/TiDB com Drizzle ORM
- **Autenticação**: Manus OAuth
- **Web3**: ethers.js para integração MetaMask
- **UI Components**: shadcn/ui
- **Animações**: Framer Motion, CSS customizado

## 📋 Pré-requisitos

- Node.js 22+ ou superior
- pnpm (gerenciador de pacotes)
- Git
- Conta MetaMask (para testes)
- Banco de dados MySQL/TiDB

## 🚀 Instalação Local

### 1. Clonar o Repositório

```bash
git clone https://github.com/wsypires/RMT-Market.git
cd RMT-Market
```

### 2. Instalar Dependências

```bash
pnpm install
```

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3306/lineage2_market

# OAuth (Manus)
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im/login
JWT_SECRET=sua_chave_secreta_jwt

# Owner Info
OWNER_NAME=seu_nome
OWNER_OPEN_ID=seu_open_id

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=sua_chave_api
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=sua_chave_frontend

# App Config
VITE_APP_TITLE=Lineage 2 Trade Market
VITE_APP_LOGO=/logo.svg
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=seu_website_id
```

### 4. Configurar Banco de Dados

```bash
# Executar migrações
pnpm db:push

# Seed de servidores (opcional)
pnpm tsx seed-servers.mjs
```

### 5. Iniciar Servidor de Desenvolvimento

```bash
pnpm dev
```

O servidor estará disponível em `http://localhost:3000`

## 📦 Estrutura do Projeto

```
RMT-Market/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas principais
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── hooks/         # Custom hooks (useMetaMask, useAuth)
│   │   ├── lib/           # Utilitários (tRPC client)
│   │   └── index.css      # Estilos globais
│   └── public/            # Assets estáticos
├── server/                # Backend Express + tRPC
│   ├── routers.ts         # Definição de procedures tRPC
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Configuração interna
├── drizzle/               # Schema e migrações
│   └── schema.ts          # Definição das tabelas
├── shared/                # Código compartilhado
└── package.json           # Dependências
```

## 🔑 Variáveis de Ambiente Explicadas

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | String de conexão do banco de dados MySQL |
| `VITE_APP_ID` | ID da aplicação no Manus OAuth |
| `JWT_SECRET` | Chave para assinar cookies de sessão |
| `OWNER_OPEN_ID` | ID único do proprietário no Manus |
| `BUILT_IN_FORGE_API_KEY` | Chave para APIs internas do Manus (server-side) |
| `VITE_FRONTEND_FORGE_API_KEY` | Chave para APIs do Manus (client-side) |

## 🌐 Deploy em Nuvem

### Deploy no Vercel (Recomendado)

#### 1. Preparar Projeto

```bash
# Garantir que build funciona
pnpm build

# Fazer commit e push
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

#### 2. Conectar ao Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Selecione o repositório GitHub `RMT-Market`
4. Configure as variáveis de ambiente:
   - Adicione todas as variáveis do `.env.local`
   - Certifique-se de que `DATABASE_URL` aponta para banco de dados em nuvem

#### 3. Configurar Banco de Dados

Para produção, use um banco de dados gerenciado:

**Opção A: PlanetScale (MySQL compatível)**

```bash
# Criar conta em planetscale.com
# Criar banco de dados
# Copiar connection string para DATABASE_URL
```

**Opção B: AWS RDS**

```bash
# Criar instância RDS MySQL
# Configurar security groups
# Usar connection string no DATABASE_URL
```

#### 4. Deploy

```bash
# Vercel fará deploy automaticamente ao fazer push
git push origin main
```

### Deploy no Railway

#### 1. Preparar Projeto

```bash
# Fazer login no Railway
npm i -g @railway/cli
railway login

# Inicializar projeto
railway init
```

#### 2. Configurar Serviços

```bash
# Adicionar banco de dados MySQL
railway add

# Adicionar variáveis de ambiente
railway variables set DATABASE_URL mysql://...
railway variables set VITE_APP_ID seu_app_id
# ... adicionar outras variáveis
```

#### 3. Deploy

```bash
# Deploy automático
railway up

# Ou via GitHub
# Conectar repositório no painel do Railway
```

### Deploy no Heroku

#### 1. Preparar Projeto

```bash
# Instalar Heroku CLI
# Fazer login
heroku login

# Criar app
heroku create seu-app-name
```

#### 2. Configurar Variáveis

```bash
heroku config:set DATABASE_URL=mysql://...
heroku config:set VITE_APP_ID=seu_app_id
# ... adicionar outras variáveis
```

#### 3. Deploy

```bash
# Deploy via Git
git push heroku main

# Ou via Docker
heroku container:push web
heroku container:release web
```

### Deploy com Docker

#### 1. Criar Dockerfile

```dockerfile
FROM node:22-alpine

WORKDIR /app

# Instalar pnpm
RUN npm install -g pnpm

# Copiar arquivos
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# Build
RUN pnpm build

# Expor porta
EXPOSE 3000

# Iniciar servidor
CMD ["pnpm", "start"]
```

#### 2. Criar docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: mysql://user:password@db:3306/lineage2_market
      VITE_APP_ID: ${VITE_APP_ID}
      JWT_SECRET: ${JWT_SECRET}
      # ... outras variáveis
    depends_on:
      - db

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: lineage2_market
    volumes:
      - db_data:/var/lib/mysql
    ports:
      - "3306:3306"

volumes:
  db_data:
```

#### 3. Executar com Docker

```bash
# Build e run
docker-compose up -d

# Verificar logs
docker-compose logs -f app
```

## 🔄 Fluxo de Desenvolvimento

### 1. Criar Nova Feature

```bash
# Criar branch
git checkout -b feature/nome-da-feature

# Fazer alterações
# Testar localmente
pnpm dev

# Commit
git add .
git commit -m "Add: descrição da feature"
git push origin feature/nome-da-feature
```

### 2. Pull Request

1. Abra PR no GitHub
2. Descreva as mudanças
3. Aguarde revisão
4. Merge para `main`

### 3. Deploy Automático

Após merge em `main`, o deploy automático será acionado no Vercel/Railway/Heroku.

## 🧪 Testes

```bash
# Executar testes
pnpm test

# Testes com coverage
pnpm test:coverage

# Watch mode
pnpm test:watch
```

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Iniciar servidor de desenvolvimento
pnpm build            # Build para produção
pnpm start            # Iniciar servidor de produção

# Banco de Dados
pnpm db:push          # Aplicar migrações
pnpm db:generate      # Gerar tipos do schema
pnpm db:studio        # Abrir Drizzle Studio

# Qualidade de Código
pnpm lint             # Verificar linting
pnpm format           # Formatar código
pnpm type-check       # Verificar tipos TypeScript

# Seed
pnpm tsx seed-servers.mjs  # Popular banco com servidores
```

## 🔐 Segurança

### Boas Práticas

1. **Nunca commitar `.env`**: Use `.env.local` localmente
2. **Validar inputs**: Sempre validar dados do usuário
3. **HTTPS em produção**: Certifique-se que está habilitado
4. **Secrets seguros**: Use gerenciador de secrets da plataforma
5. **Rate limiting**: Implementar em endpoints críticos
6. **CORS configurado**: Apenas domínios autorizados

### Variáveis Sensíveis

Nunca commitar:
- `JWT_SECRET`
- `BUILT_IN_FORGE_API_KEY`
- `DATABASE_URL` (com credenciais reais)
- Chaves privadas MetaMask

## 🐛 Troubleshooting

### Erro: "DATABASE_URL not set"

```bash
# Verificar variáveis
echo $DATABASE_URL

# Definir localmente
export DATABASE_URL=mysql://user:password@localhost:3306/db
```

### Erro: "Cannot find module"

```bash
# Limpar node_modules e reinstalar
rm -rf node_modules
pnpm install
```

### Erro: "Port 3000 already in use"

```bash
# Encontrar processo usando porta
lsof -i :3000

# Matar processo
kill -9 <PID>

# Ou usar porta diferente
PORT=3001 pnpm dev
```

### MetaMask não conecta

1. Certifique-se que MetaMask está instalado
2. Verifique se está na rede Polygon
3. Limpe cache do navegador
4. Teste em modo incógnito

## 📚 Documentação Adicional

- [React Documentation](https://react.dev)
- [tRPC Documentation](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)
- [ethers.js](https://docs.ethers.org)

## 🤝 Contribuindo

1. Fork o repositório
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob licença MIT. Veja LICENSE para detalhes.

## 📞 Suporte

Para suporte, abra uma issue no GitHub ou entre em contato através do email.

---

**Desenvolvido com ❤️ para a comunidade Lineage 2**
