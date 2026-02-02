# 🏛️ Rede SUAS - Front-End

Aplicação React SPA desenvolvida seguindo o padrão do Design System do Gov.BR para o sistema Rede SUAS.

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como parte do teste prático para vaga no MDS. A aplicação front-end consome a API Laravel e fornece interface visual para acesso, registro e visualização de usuários.

---

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header.js        # Cabeçalho padrão Gov.BR
│   ├── Sidebar.js       # Menu lateral com controle de autenticação
│   └── Popup.js         # Modal de retorno de ações
├── context/             # Gerenciamento de estado global
│   └── AuthContext.js   # Contexto de autenticação
├── pages/               # Páginas da aplicação (rotas)
│   ├── Acesso.js        # Página de login
│   ├── Registro.js      # Página de registro de usuários
│   └── Painel.js        # Página de listagem (protegida)
├── services/            # Comunicação com a API
│   └── api.js           # Funções para chamar endpoints do back-end
├── App.js               # Componente principal com roteamento
├── App.css              # Estilos da aplicação
├── index.js             # Entry point da aplicação
└── index.css            # Estilos globais base
```

---

## 🚀 Tecnologias

- **React 18.x**
- **React Router DOM 6.x** (navegação SPA)
- **Design System Gov.BR** (via CDN)
- **Font Awesome** (ícones)
- **Create React App**

---

## 📦 Instalação

### Pré-requisitos

- Node.js 16+ e npm
- Git
- Back-end rodando em `http://localhost:8000`

### Passo a passo

**1. Clone o repositório**
```bash
git clone <url-do-repositorio>
cd rede-suas-frontend
```

**2. Instale as dependências**
```bash
npm install
```

**3. Inicie o servidor de desenvolvimento**
```bash
npm start
```

A aplicação estará disponível em: `http://localhost:3000`

---

## 🎯 Funcionalidades

### ✅ Página de Acesso (Login)
- Formulário com e-mail e senha
- Validação de campos obrigatórios
- Redirecionamento automático para o Painel após login bem-sucedido
- Pop-up de erro em caso de credenciais inválidas

### ✅ Página de Registro
- Formulário com e-mail, data de nascimento e senha
- Validação de idade mínima (18 anos) no back-end
- Validação de e-mail duplicado
- Pop-up de sucesso/erro
- Limpeza automática do formulário após registro bem-sucedido

### ✅ Página de Painel (Protegida)
- Exibe tabela com todos os usuários registrados
- Mostra: ID, e-mail, data de nascimento, idade e data de cadastro
- Rota protegida - redireciona para login se não autenticado
- Exibe e-mail do usuário logado no cabeçalho

### ✅ Menu Lateral Dinâmico
- **Antes do login:** Mostra "Acesso" e "Registro"
- **Após o login:** Mostra "Registro", "Painel" e "Encerrar Sessão"
- Destaque visual da página ativa

### ✅ Encerrar Sessão
- Desloga o usuário
- Redireciona automaticamente para a página de Acesso
- Remove dados de autenticação do contexto

---

## 📡 Integração com Back-End

A aplicação consome a API Laravel nos seguintes endpoints:

| Método | Endpoint | Uso |
|--------|----------|-----|
| POST | `/api/v1/acessar` | Login de usuários |
| POST | `/api/v1/registrar` | Registro de novos usuários |
| GET | `/api/v1/listagemUsuarios` | Listagem de usuários (requer auth) |

### Configuração da API

O arquivo `src/services/api.js` contém a URL base da API:

```javascript
const BASE_URL = 'http://localhost:8000/api/v1';
```

Se o back-end estiver rodando em outra porta ou domínio, altere essa constante.

---

## 🎨 Design e Estilo

### Padrão Visual Gov.BR

A aplicação segue fielmente o Design System do Governo Federal:

- **Cores principais:** Azul Gov.BR (#071D41, #1474e8)
- **Tipografia:** Rawline (oficial Gov.BR) e Raleway
- **Componentes:** Baseados nos padrões oficiais
- **Layout:** Header fixo + Menu lateral + Conteúdo

### Componentes Customizados

**Pop-up de Feedback:**
- Aparece após ações (login, registro)
- Estilo sucesso (verde) ou erro (vermelho)
- Animações suaves de entrada/saída
- Fecha ao clicar no botão ou fora do modal

**Tabela de Usuários:**
- Estilo oficial Gov.BR
- Hover nos itens
- Responsiva com scroll horizontal se necessário

---

## 🔐 Gerenciamento de Autenticação

O projeto utiliza **React Context API** para gerenciar o estado de autenticação globalmente.

---
### Fluxo de Autenticação

1. Usuário faz login na página `/acesso`
2. Se credenciais válidas, `login(userData)` é chamado
3. Dados do usuário são salvos no contexto
4. Usuário é redirecionado para `/painel`
5. Menu lateral atualiza automaticamente
6. Requisições subsequentes incluem o e-mail no header `X-User-Email`

---

## 🧭 Rotas da Aplicação

| Rota | Componente | Descrição | Proteção |
|------|-----------|-----------|----------|
| `/` | Redirect | Redireciona para `/acesso` | Pública |
| `/acesso` | Acesso | Página de login | Pública |
| `/registro` | Registro | Página de registro | Pública |
| `/painel` | Painel | Listagem de usuários | Protegida |

### Proteção de Rotas

A página `/painel` possui proteção nativa:

```javascript
useEffect(() => {
  if (!isAuthenticated) {
    navigate('/acesso');
  }
}, [isAuthenticated, navigate]);
```

Caso o usuário tente acessar sem estar autenticado, é redirecionado automaticamente.

---

## 🧪 Testando a Aplicação

### Fluxo Completo de Teste

**1. Certifique-se que o back-end está rodando:**
```bash
cd rede-suas-api
php artisan serve
# Deve estar em http://localhost:8000
```

**2. Inicie o front-end:**
```bash
cd rede-suas-frontend
npm start
# Abre automaticamente http://localhost:3000
```

**3. Teste o Login:**
- Acesse: `http://localhost:3000/acesso`
- Use: `admin@mds.gov.br` / `senha123`
- Deve redirecionar para o Painel

**4. Teste o Registro:**
- Clique em "Registro" no menu
- Preencha:
  - E-mail: `teste@mds.gov.br`
  - Data: `1995-06-20`
  - Senha: `minhasenha`
- Deve mostrar pop-up de sucesso

**5. Teste a Validação de Idade:**
- Tente registrar com data de nascimento recente (menor de 18 anos)
- Deve mostrar erro: "Você deve ter pelo menos 18 anos"

**6. Teste a Listagem:**
- No Painel, verifique se aparecem os 3 usuários mockados
- Verifique se a tabela mostra: ID, e-mail, data de nascimento, idade

**7. Teste Encerrar Sessão:**
- Clique em "Encerrar Sessão" no menu
- Deve voltar para página de Acesso
- Menu deve voltar ao estado inicial (sem "Painel")

---

## 🎯 Requisitos Atendidos

### Conforme Desafio

✅ **Aplicação SPA** em React  
✅ **3 Rotas:** Acesso, Registro, Painel  
✅ **Design System Gov.BR** (header e visual)  
✅ **Menu lateral** presente em todas as páginas  
✅ **Painel aparece só após autenticação**  
✅ **Encerrar Sessão** funcional  
✅ **Pop-ups de retorno** em todas as ações  
✅ **Formulários** com validação  
✅ **Redirecionamento automático** após login  

---

## 🔧 Resolução de Problemas

### Erro: Cannot connect to API

**Causa:** Back-end não está rodando ou está em porta diferente.

**Solução:**
```bash
# Terminal 1: Inicie o back-end
cd rede-suas-api
php artisan serve

# Terminal 2: Inicie o front-end
cd rede-suas-frontend
npm start
```

---

### Erro: CORS

**Causa:** Back-end não configurado para aceitar requisições do front-end.

**Solução:** Verifique o arquivo `bootstrap/app.php` do back-end:
```php
$middleware->validateCsrfTokens(except: ['api/*']);
```

---

### Pop-up não aparece

**Causa:** CSS não carregado ou componente não renderizado.

**Solução:**
1. Verifique se `App.css` está importado no `App.js`
2. Force refresh: `Ctrl + Shift + R`
3. Limpe cache: `npm start` novamente

---

## 👨‍💻 Desenvolvedor

Desenvolvido para o Teste Prático MDS - Rede SUAS

---

## 📄 Licença

Este projeto foi desenvolvido para fins de teste técnico.

---

**Ministério do Desenvolvimento e Assistência Social, Família e Combate à Fome**  
**Secretaria Nacional de Assistência Social**  
**Coordenação-Geral da Rede SUAS**