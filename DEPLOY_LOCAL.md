# 🚀 Guia Completo de Deploy Local - Lineage 2 Trade Market

Este guia fornece instruções passo a passo para configurar e executar o projeto localmente em seu computador.

## 📋 Pré-requisitos

### Windows

1. **Node.js 22+**
   - Baixar de: https://nodejs.org/
   - Escolher versão LTS ou Current
   - Instalar com npm incluído

2. **pnpm** (gerenciador de pacotes)
   ```powershell
   npm install -g pnpm
   ```

3. **Git**
   - Baixar de: https://git-scm.com/
   - Instalar com opções padrão

4. **MySQL Server**
   - Opção A: [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)
   - Opção B: [XAMPP](https://www.apachefriends.org/) (inclui MySQL)
   - Opção C: [Docker Desktop](https://www.docker.com/products/docker-desktop)

### macOS

```bash
# Instalar Homebrew (se não tiver)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instalar Node.js
brew install node

# Instalar pnpm
npm install -g pnpm

# Instalar Git
brew install git

# Instalar MySQL
brew install mysql
```

### Linux (Ubuntu/Debian)

```bash
# Atualizar pacotes
sudo apt update && sudo apt upgrade -y

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# Instalar pnpm
npm install -g pnpm

# Instalar Git
sudo apt install -y git

# Instalar MySQL
sudo apt install -y mysql-server
```

## 🔧 Passo 1: Clonar o Repositório

### Via HTTPS (Recomendado para iniciantes)

```bash
git clone https://github.com/wsypires/RMT-Market.git
cd RMT-Market
```

### Via SSH (Recomendado para desenvolvedores)

```bash
git clone git@github.com:wsypires/RMT-Market.git
cd RMT-Market
```

## 📦 Passo 2: Instalar Dependências

```bash
# Instalar todas as dependências
pnpm install

# Verificar instalação
pnpm --version
node --version
```

**Tempo esperado**: 5-10 minutos (primeira vez)

## 🗄️ Passo 3: Configurar Banco de Dados

### Opção A: MySQL Local (Recomendado para desenvolvimento)

#### Windows (XAMPP)

1. Abrir XAMPP Control Panel
2. Clicar em "Start" ao lado de "MySQL"
3. Abrir phpMyAdmin (http://localhost/phpmyadmin)
4. Criar novo banco de dados:
   ```sql
   CREATE DATABASE lineage2_market;
   ```

#### Windows (MySQL Server)

```powershell
# Iniciar serviço MySQL
net start MySQL80

# Conectar ao MySQL
mysql -u root -p

# Criar banco de dados
CREATE DATABASE lineage2_market;
EXIT;
```

#### macOS/Linux

```bash
# Iniciar MySQL
brew services start mysql  # macOS
sudo systemctl start mysql  # Linux

# Conectar
mysql -u root -p

# Criar banco de dados
CREATE DATABASE lineage2_market;
EXIT;
```

### Opção B: Docker (Mais fácil)

```bash
# Instalar Docker Desktop de: https://www.docker.com/products/docker-desktop

# Executar MySQL em container
docker run --name mysql-lineage2 \
  -e MYSQL_ROOT_PASSWORD=rootpassword \
  -e MYSQL_DATABASE=lineage2_market \
  -p 3306:3306 \
  -d mysql:8.0

# Verificar se está rodando
docker ps
```

## 🔐 Passo 4: Configurar Variáveis de Ambiente

### 1. Criar arquivo `.env.local`

Na raiz do projeto, criar arquivo `.env.local`:

```env
# ============================================
# DATABASE
# ============================================
DATABASE_URL=mysql://root:rootpassword@localhost:3306/lineage2_market

# ============================================
# OAUTH (Manus) - Valores de exemplo
# ============================================
VITE_APP_ID=seu_app_id_aqui
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im/login
JWT_SECRET=sua_chave_secreta_jwt_super_segura_123456

# ============================================
# OWNER INFO
# ============================================
OWNER_NAME=Seu Nome
OWNER_OPEN_ID=seu_open_id_unico

# ============================================
# MANUS APIS
# ============================================
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=sua_chave_api_aqui
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=sua_chave_frontend_aqui

# ============================================
# APP CONFIG
# ============================================
VITE_APP_TITLE=Lineage 2 Trade Market
VITE_APP_LOGO=/logo.svg
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=seu_website_id
```

### 2. Obter Credenciais Reais

Para desenvolvimento local, você pode usar valores de teste. Para produção, obter em:

- **Manus OAuth**: https://manus.im/dashboard
- **Chaves de API**: Painel do Manus

## 🗄️ Passo 5: Configurar Banco de Dados (Migrações)

```bash
# Aplicar migrações (criar tabelas)
pnpm db:push

# Verificar se funcionou
mysql -u root -p lineage2_market -e "SHOW TABLES;"
```

### Seed de Dados (Opcional)

```bash
# Popular banco com servidores de Lineage 2
pnpm tsx seed-servers.mjs
```

## 🚀 Passo 6: Iniciar Servidor de Desenvolvimento

```bash
# Iniciar servidor
pnpm dev

# Saída esperada:
# ➜  Local:   http://localhost:3000/
# ➜  press h to show help
```

### Acessar a Aplicação

- Abrir navegador: http://localhost:3000
- Você deve ver a página inicial do Lineage 2 Trade Market

## 🔍 Passo 7: Verificar Funcionamento

### Checklist de Verificação

- [ ] Página inicial carrega sem erros
- [ ] Botão "Explorar Ofertas" funciona
- [ ] Botão "Vender Agora" funciona
- [ ] Header com navegação está visível
- [ ] Botão MetaMask está no header
- [ ] Console do navegador sem erros vermelhos

### Testar Funcionalidades

1. **Login**
   - Clicar em "Fazer Login"
   - Completar autenticação

2. **Criar Ordem**
   - Ir para "Vender Agora"
   - Preencher formulário
   - Conectar MetaMask (pode ser testnet)

3. **Marketplace**
   - Ir para "Marketplace"
   - Filtrar por servidor/tipo/preço
   - Ver ofertas disponíveis

## 🛠️ Desenvolvimento

### Estrutura de Pastas

```
RMT-Market/
├── client/              # Frontend React
│   ├── src/
│   │   ├── pages/      # Páginas (Home, Marketplace, CreateOrder)
│   │   ├── components/ # Componentes (L2Button, L2Card, etc)
│   │   ├── hooks/      # Custom hooks (useMetaMask, useAuth)
│   │   ├── lib/        # Utilitários (tRPC client)
│   │   └── index.css   # Estilos globais
│   └── public/         # Assets estáticos
├── server/             # Backend Express + tRPC
│   ├── routers.ts      # Definição de procedures tRPC
│   ├── db.ts           # Funções de banco de dados
│   └── _core/          # Configuração interna
├── drizzle/            # Schema e migrações
│   └── schema.ts       # Definição das tabelas
└── shared/             # Código compartilhado
```

### Editar Código

1. **Frontend** (React)
   - Arquivos em `client/src/`
   - Mudanças refletem em tempo real (Hot Reload)

2. **Backend** (tRPC)
   - Arquivos em `server/`
   - Mudanças requerem refresh do navegador

3. **Banco de Dados**
   - Editar `drizzle/schema.ts`
   - Executar `pnpm db:push`

### Exemplo: Adicionar Nova Página

```bash
# 1. Criar arquivo
touch client/src/pages/MyPage.tsx

# 2. Editar arquivo
# client/src/pages/MyPage.tsx
export default function MyPage() {
  return <div>Minha Página</div>;
}

# 3. Adicionar rota em client/src/App.tsx
# <Route path="/my-page" component={MyPage} />

# 4. Acessar em http://localhost:3000/my-page
```

## 🐛 Troubleshooting

### Erro: "Cannot find module 'mysql2'"

```bash
# Reinstalar dependências
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "ECONNREFUSED 127.0.0.1:3306"

```bash
# MySQL não está rodando
# Windows (XAMPP): Iniciar MySQL no painel
# macOS: brew services start mysql
# Linux: sudo systemctl start mysql
# Docker: docker start mysql-lineage2
```

### Erro: "Port 3000 already in use"

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>

# Ou usar porta diferente
PORT=3001 pnpm dev
```

### Erro: "DATABASE_URL not set"

```bash
# Verificar arquivo .env.local existe
# Verificar se DATABASE_URL está definido
# Reiniciar servidor: Ctrl+C e pnpm dev novamente
```

### MetaMask não conecta

1. Instalar extensão MetaMask: https://metamask.io/
2. Criar/importar carteira
3. Mudar para rede Polygon (Mumbai testnet para testes)
4. Limpar cache do navegador
5. Testar em modo incógnito

## 📊 Monitorar Desenvolvimento

### Ver Logs do Servidor

```bash
# Logs aparecem no terminal onde executou pnpm dev
# Procurar por erros em vermelho
```

### Abrir DevTools do Navegador

```
Windows/Linux: F12 ou Ctrl+Shift+I
macOS: Cmd+Option+I
```

### Verificar Banco de Dados

```bash
# Conectar ao MySQL
mysql -u root -p lineage2_market

# Ver tabelas
SHOW TABLES;

# Ver dados de uma tabela
SELECT * FROM users;
SELECT * FROM orders;

# Sair
EXIT;
```

## 🔄 Fluxo de Trabalho Típico

```bash
# 1. Iniciar servidor
pnpm dev

# 2. Abrir navegador
# http://localhost:3000

# 3. Editar código em client/src/
# Mudanças refletem automaticamente

# 4. Testar funcionalidades

# 5. Fazer commit
git add .
git commit -m "Descrição da mudança"

# 6. Push para repositório
git push origin main
```

## 💾 Backup do Banco de Dados

```bash
# Exportar banco de dados
mysqldump -u root -p lineage2_market > backup.sql

# Importar banco de dados
mysql -u root -p lineage2_market < backup.sql
```

## 🧹 Limpeza e Reset

```bash
# Limpar cache
rm -rf .next dist node_modules

# Reinstalar dependências
pnpm install

# Reset banco de dados
mysql -u root -p lineage2_market -e "DROP DATABASE lineage2_market; CREATE DATABASE lineage2_market;"
pnpm db:push

# Restart servidor
pnpm dev
```

## 📚 Próximos Passos

1. Familiarize-se com a estrutura do projeto
2. Leia a documentação do README.md
3. Explore o código em `client/src/pages/`
4. Teste as funcionalidades
5. Faça suas próprias modificações
6. Faça commit e push para GitHub

## 🆘 Precisa de Ajuda?

1. Verificar erros no console (F12)
2. Procurar por issues similares no GitHub
3. Abrir nova issue com detalhes do erro
4. Incluir logs e passos para reproduzir

---

**Sucesso no deploy local! 🎉**
