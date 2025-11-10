# Lineage 2 Trade Market - TODO

## Funcionalidades Principais

### Autenticação e Usuário
- [x] Sistema de registro e login de usuários
- [x] Perfil de usuário com informações básicas

### Sistema de Ordens de Venda
- [x] Criação de ordem de venda (Itens/Adena/Conta)
- [x] Seleção de servidor (lista suspensa)
- [x] Formulário com campos: nome do item, quantidade, preço, descrição
- [x] Sistema de taxas (10% acima de $100, $10 fixo abaixo de $100)

### Listagem e Busca
- [x] Página inicial com ofertas recentes
- [x] Filtros por servidor
- [x] Filtros por tipo (Itens/Adena/Conta)
- [x] Filtros por faixa de preço
- [x] Cards de item com imagem, valor, servidor e botão "Comprar/Negociar"

### Design e Tema Visual
- [x] Tema visual medieval fantasy inspirado em Lineage 2
- [x] Paleta de cores dourado/azul místico/roxo mágico
- [x] Botões e cards estilo RPG medieval
- [x] Fundo com cenário de castelo
- [x] Animações suaves e efeitos mágicos (brilho, partículas)
- [ ] Efeitos sonoros sutis (clique, moedas, baú) - Opcional
- [x] Design responsivo

### Banco de Dados
- [x] Tabela de usuários
- [x] Tabela de servidores
- [x] Tabela de ordens de venda
- [x] Tabela de transações
- [x] Seed de servidores populares de Lineage 2

## Melhorias Futuras
- [ ] Sistema de mensagens entre compradores e vendedores
- [ ] Sistema de avaliações e reputação
- [ ] Histórico de transações
- [ ] Painel administrativo


## Redesign - Interface In-Game

- [x] Criar componentes de botão estilo Lineage 2
- [x] Adicionar texturas de pedra/metal aos cards
- [x] Implementar bordas decorativas medievais
- [x] Criar inputs com estilo do jogo
- [x] Adicionar efeitos de hover idênticos ao jogo
- [x] Redesenhar header como barra de menu do jogo
- [x] Criar cards/janelas com estilo do jogo
- [x] Adicionar ícones e símbolos temáticos
- [x] Implementar gradientes e sombras estilo in-game
- [x] Usar background da tela de login do jogo


## Integracao MetaMask

- [x] Remover background de login
- [x] Restaurar background anterior
- [x] Instalar bibliotecas Web3 (ethers.js, web3.js)
- [x] Criar hook useMetaMask para conectar carteira
- [x] Implementar botao de conexao MetaMask
- [x] Criar funcao de pagamento MATIC (0,15 MATIC por ordem)
- [x] Enviar MATIC para carteira: 0x7f80881a0420c6e5c94fa935fc4c3ebc8c6bb918
- [x] Confirmar transacao antes de criar ordem
- [x] Exibir status de transacao ao usuario
- [ ] Testar pagamento na rede Polygon (Mumbai testnet)


## Atualizacoes de UX

- [x] Atualizar valor de pagamento para 0,10 MATIC
- [x] Adicionar botao MetaMask no header
- [x] Exibir informacoes de validade de 30 dias
- [x] Mostrar status de conexao MetaMask no header
- [x] Criar componente L2Header reutilizavel
- [x] Integrar header em todas as paginas


## Melhorias de UI - MetaMask Icon e Header Layout

- [x] Adicionar icone da raposa MetaMask em todos os botoes
- [x] Reorganizar layout do header para ficar uniforme
- [x] Ajustar tamanhos dos botoes do header
- [x] Melhorar espacamento entre elementos do header
- [x] Testar responsividade em mobile


## Campos Especiais para Adena

- [x] Implementar campos especiais quando tipo for "Adena"
- [x] Campo Quantidade em kk (1kk = 1.000.000 Adena)
- [x] Campo Valor total em USD
- [x] Campo calculado Valor por 1kk
- [x] Calculo automatico em tempo real
- [x] Validar formula: Valor por 1kk = Valor Total / (Quantidade / 1kk)
- [x] Remover taxa de plataforma para Adena
- [x] Testar calculo com exemplo: 10kk a $5.00 = $0.50 por kk


## Ajustes de Campos Adena

- [x] Campo Valor por 1kk com apenas 2 casas decimais
- [x] Remover campo URL da Imagem quando tipo for Adena
- [x] Remover campo Descricao quando tipo for Adena
