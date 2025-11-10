# ☁️ Guia Completo de Deploy em Nuvem - Lineage 2 Trade Market

Instruções passo a passo para fazer deploy do projeto em diferentes plataformas de nuvem.

## 📋 Pré-requisitos Gerais

- Projeto clonado e funcionando localmente
- Conta GitHub com repositório criado
- Variáveis de ambiente configuradas
- Banco de dados em nuvem (PlanetScale, AWS RDS, etc)

## 🔐 Preparar Banco de Dados em Nuvem

### Opção 1: PlanetScale (Recomendado - MySQL compatível)

#### 1. Criar Conta

1. Acessar https://planetscale.com
2. Criar conta gratuita
3. Confirmar email

#### 2. Criar Banco de Dados

```bash
# Instalar CLI do PlanetScale
npm install -g @planetscale/cli

# Fazer login
pscale auth login

# Criar banco de dados
pscale database create lineage2_market

# Criar branch de produção
pscale branch create lineage2_market production
```

#### 3. Obter Connection String

```bash
# Gerar password
pscale password create lineage2_market production main

# Copiar connection string (aparecerá no terminal)
# Formato: mysql://username:password@host/database?sslaccept=strict
```

#### 4. Aplicar Migrações

```bash
# Definir DATABASE_URL
export DATABASE_URL="mysql://username:password@host/database?sslaccept=strict"

# Aplicar migrações
pnpm db:push

# Seed de dados
pnpm tsx seed-servers.mjs
```

### Opção 2: AWS RDS

#### 1. Criar Instância RDS

1. Acessar [AWS Console](https://console.aws.amazon.com)
2. Ir para RDS > Databases > Create database
3. Configurar:
   - Engine: MySQL 8.0
   - DB instance class: db.t3.micro (free tier)
   - Storage: 20 GB
   - DB name: lineage2_market
   - Master username: admin
   - Master password: sua_senha_segura

#### 2. Configurar Security Group

1. Ir para EC2 > Security Groups
2. Editar inbound rules
3. Adicionar:
   - Type: MySQL/Aurora
   - Protocol: TCP
   - Port: 3306
   - Source: 0.0.0.0/0 (ou seu IP)

#### 3. Obter Connection String

```
mysql://admin:password@seu-rds-endpoint.rds.amazonaws.com:3306/lineage2_market
```

#### 4. Aplicar Migrações

```bash
export DATABASE_URL="mysql://admin:password@seu-rds-endpoint.rds.amazonaws.com:3306/lineage2_market"
pnpm db:push
pnpm tsx seed-servers.mjs
```

### Opção 3: Google Cloud SQL

#### 1. Criar Instância

1. Acessar [Google Cloud Console](https://console.cloud.google.com)
2. SQL > Instances > Create Instance
3. Escolher MySQL 8.0
4. Configurar instância

#### 2. Criar Banco de Dados

```bash
# Via gcloud CLI
gcloud sql databases create lineage2_market --instance=seu-instance-name

# Criar usuário
gcloud sql users create app-user --instance=seu-instance-name --password=sua_senha
```

#### 3. Obter Connection String

```
mysql://app-user:password@seu-instance-ip:3306/lineage2_market
```

---

## 🚀 Deploy no Vercel (Recomendado)

### Passo 1: Preparar Repositório GitHub

```bash
# Garantir que tudo está commitado
git status

# Se houver mudanças
git add .
git commit -m "Prepare for Vercel deployment"

# Push para GitHub
git push origin main
```

### Passo 2: Conectar ao Vercel

1. Acessar https://vercel.com
2. Clicar em "New Project"
3. Selecionar "Import Git Repository"
4. Buscar por "RMT-Market"
5. Clicar em "Import"

### Passo 3: Configurar Variáveis de Ambiente

Na tela de configuração do Vercel:

```
DATABASE_URL = mysql://user:password@host/database
VITE_APP_ID = seu_app_id
OAUTH_SERVER_URL = https://api.manus.im
VITE_OAUTH_PORTAL_URL = https://manus.im/login
JWT_SECRET = sua_chave_secreta_super_segura
OWNER_NAME = Seu Nome
OWNER_OPEN_ID = seu_open_id
BUILT_IN_FORGE_API_URL = https://api.manus.im
BUILT_IN_FORGE_API_KEY = sua_chave_api
VITE_FRONTEND_FORGE_API_URL = https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY = sua_chave_frontend
VITE_APP_TITLE = Lineage 2 Trade Market
VITE_APP_LOGO = /logo.svg
VITE_ANALYTICS_ENDPOINT = https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID = seu_website_id
```

### Passo 4: Deploy

1. Clicar em "Deploy"
2. Aguardar build completar (5-10 minutos)
3. Acessar URL fornecida

### Passo 5: Configurar Domínio Customizado (Opcional)

1. Ir para "Settings" > "Domains"
2. Adicionar domínio customizado
3. Configurar DNS records conforme instruções

### Redeploy Automático

Toda vez que fizer push para `main`, Vercel fará deploy automaticamente.

---

## 🚂 Deploy no Railway

### Passo 1: Criar Conta

1. Acessar https://railway.app
2. Fazer login com GitHub
3. Autorizar Railway

### Passo 2: Criar Novo Projeto

1. Clicar em "New Project"
2. Selecionar "Deploy from GitHub repo"
3. Selecionar repositório "RMT-Market"

### Passo 3: Adicionar Banco de Dados

1. Clicar em "Add Service"
2. Selecionar "MySQL"
3. Confirmar criação

### Passo 4: Configurar Variáveis de Ambiente

```bash
# No painel do Railway, ir para "Variables"
# Adicionar todas as variáveis:

DATABASE_URL = ${MYSQL_URL}
VITE_APP_ID = seu_app_id
# ... outras variáveis
```

### Passo 5: Deploy

1. Conectar repositório GitHub
2. Railway fará deploy automaticamente
3. Acessar URL fornecida

### Monitorar Deploy

```bash
# Instalar Railway CLI
npm install -g @railway/cli

# Fazer login
railway login

# Ver logs
railway logs

# Ver variáveis
railway variables
```

---

## 🦸 Deploy no Heroku

### Passo 1: Preparar Projeto

```bash
# Instalar Heroku CLI
# Windows: https://devcenter.heroku.com/articles/heroku-cli
# macOS: brew tap heroku/brew && brew install heroku
# Linux: curl https://cli-assets.heroku.com/install.sh | sh

# Fazer login
heroku login

# Criar app
heroku create seu-app-name

# Adicionar repositório remoto
heroku git:remote -a seu-app-name
```

### Passo 2: Configurar Banco de Dados

```bash
# Adicionar addon MySQL
heroku addons:create cleardb:ignite -a seu-app-name

# Obter connection string
heroku config:get CLEARDB_DATABASE_URL -a seu-app-name
```

### Passo 3: Configurar Variáveis de Ambiente

```bash
heroku config:set DATABASE_URL="mysql://user:password@host/db" -a seu-app-name
heroku config:set VITE_APP_ID="seu_app_id" -a seu-app-name
heroku config:set JWT_SECRET="sua_chave_secreta" -a seu-app-name
# ... outras variáveis
```

### Passo 4: Deploy

```bash
# Deploy via Git
git push heroku main

# Ou via Docker
heroku container:push web -a seu-app-name
heroku container:release web -a seu-app-name
```

### Monitorar Deploy

```bash
# Ver logs
heroku logs --tail -a seu-app-name

# Executar migrações
heroku run "pnpm db:push" -a seu-app-name

# Seed de dados
heroku run "pnpm tsx seed-servers.mjs" -a seu-app-name
```

---

## 🐳 Deploy com Docker

### Passo 1: Criar Dockerfile

Arquivo: `Dockerfile`

```dockerfile
FROM node:22-alpine

WORKDIR /app

# Instalar pnpm
RUN npm install -g pnpm

# Copiar package files
COPY package.json pnpm-lock.yaml ./

# Instalar dependências
RUN pnpm install --frozen-lockfile

# Copiar código
COPY . .

# Build
RUN pnpm build

# Expor porta
EXPOSE 3000

# Iniciar servidor
CMD ["pnpm", "start"]
```

### Passo 2: Criar docker-compose.yml

Arquivo: `docker-compose.yml`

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
    networks:
      - app-network

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: lineage2_market
      MYSQL_USER: app
      MYSQL_PASSWORD: apppassword
    volumes:
      - db_data:/var/lib/mysql
    ports:
      - "3306:3306"
    networks:
      - app-network

volumes:
  db_data:

networks:
  app-network:
```

### Passo 3: Executar Localmente

```bash
# Build e run
docker-compose up -d

# Ver logs
docker-compose logs -f app

# Parar containers
docker-compose down
```

### Passo 4: Deploy em Servidor

```bash
# SSH no servidor
ssh user@seu-servidor.com

# Clonar repositório
git clone https://github.com/wsypires/RMT-Market.git
cd RMT-Market

# Criar .env.production
nano .env.production

# Executar com Docker
docker-compose -f docker-compose.yml up -d

# Verificar status
docker ps
```

---

## 🏢 Deploy em Servidor Dedicado (VPS)

### Passo 1: Preparar Servidor

```bash
# SSH no servidor
ssh root@seu-servidor.com

# Atualizar sistema
apt update && apt upgrade -y

# Instalar dependências
apt install -y curl wget git build-essential

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
apt install -y nodejs

# Instalar pnpm
npm install -g pnpm

# Instalar MySQL
apt install -y mysql-server

# Instalar Nginx (reverse proxy)
apt install -y nginx

# Instalar PM2 (process manager)
npm install -g pm2
```

### Passo 2: Clonar Projeto

```bash
# Criar diretório
mkdir -p /var/www
cd /var/www

# Clonar repositório
git clone https://github.com/wsypires/RMT-Market.git
cd RMT-Market

# Instalar dependências
pnpm install
```

### Passo 3: Configurar Banco de Dados

```bash
# Iniciar MySQL
systemctl start mysql

# Criar banco de dados
mysql -u root -p -e "CREATE DATABASE lineage2_market;"

# Aplicar migrações
pnpm db:push
```

### Passo 4: Configurar Variáveis de Ambiente

```bash
# Criar arquivo .env.production
nano .env.production

# Adicionar variáveis (ver exemplo acima)
```

### Passo 5: Build e Start

```bash
# Build
pnpm build

# Iniciar com PM2
pm2 start "pnpm start" --name "l2-market"

# Salvar configuração PM2
pm2 save

# Startup automático
pm2 startup
```

### Passo 6: Configurar Nginx

Arquivo: `/etc/nginx/sites-available/l2-market`

```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Ativar site
ln -s /etc/nginx/sites-available/l2-market /etc/nginx/sites-enabled/

# Testar configuração
nginx -t

# Reiniciar Nginx
systemctl restart nginx
```

### Passo 7: Configurar SSL (HTTPS)

```bash
# Instalar Certbot
apt install -y certbot python3-certbot-nginx

# Obter certificado
certbot --nginx -d seu-dominio.com

# Auto-renew
systemctl enable certbot.timer
```

### Monitorar Servidor

```bash
# Ver logs da aplicação
pm2 logs l2-market

# Ver status
pm2 status

# Reiniciar aplicação
pm2 restart l2-market

# Parar aplicação
pm2 stop l2-market
```

---

## 🔄 CI/CD com GitHub Actions

Arquivo: `.github/workflows/deploy.yml`

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Run tests
        run: pnpm test
      
      - name: Build
        run: pnpm build
      
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 📊 Monitorar Aplicação em Produção

### Logs

```bash
# Vercel
vercel logs seu-app-name

# Railway
railway logs

# Heroku
heroku logs --tail

# VPS
pm2 logs
```

### Performance

- Usar ferramentas como New Relic, DataDog, ou Sentry
- Monitorar CPU, memória, e latência
- Configurar alertas para problemas

### Backup Automático

```bash
# Backup diário do banco de dados
0 2 * * * mysqldump -u user -p password database > /backups/backup-$(date +\%Y\%m\%d).sql
```

---

## 🔐 Segurança em Produção

1. **HTTPS obrigatório**
   - Usar certificados SSL/TLS
   - Redirecionar HTTP para HTTPS

2. **Variáveis de ambiente seguras**
   - Nunca commitar `.env`
   - Usar gerenciador de secrets da plataforma

3. **Rate limiting**
   - Implementar em endpoints críticos
   - Proteger contra brute force

4. **CORS configurado**
   - Apenas domínios autorizados
   - Validar origin

5. **Validação de inputs**
   - Sanitizar dados do usuário
   - Usar prepared statements

6. **Logs e monitoramento**
   - Registrar atividades suspeitas
   - Monitorar performance

---

## 🆘 Troubleshooting

### Erro: "Connection timeout"

```bash
# Verificar se banco de dados está acessível
mysql -h seu-host -u user -p -e "SELECT 1;"

# Verificar firewall/security groups
```

### Erro: "Out of memory"

```bash
# Aumentar limite de memória
# Vercel: Aumentar plan
# Railway: Aumentar recursos
# VPS: Aumentar RAM ou otimizar código
```

### Erro: "Build failed"

```bash
# Verificar logs de build
# Garantir que todas as variáveis estão definidas
# Testar build localmente: pnpm build
```

### Aplicação lenta

1. Otimizar queries do banco de dados
2. Implementar cache
3. Usar CDN para assets estáticos
4. Aumentar recursos do servidor

---

## 📚 Recursos Adicionais

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Heroku Docs](https://devcenter.heroku.com)
- [Docker Docs](https://docs.docker.com)
- [MySQL Docs](https://dev.mysql.com/doc)

---

**Deploy bem-sucedido! 🚀**
