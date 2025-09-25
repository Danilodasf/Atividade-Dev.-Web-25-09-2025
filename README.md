# 🧮 Contador App

Um aplicativo de contador simples desenvolvido em React.js com testes unitários usando Jest e React Testing Library.

## 📋 Funcionalidades

- ✅ Incrementar contador (+1)
- ✅ Decrementar contador (-1)
- ✅ Resetar contador para 0
- ✅ Interface moderna e responsiva
- ✅ Testes unitários completos

## 🚀 Como executar o projeto

### Pré-requisitos

Certifique-se de ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [npm](https://www.npmjs.com/) (geralmente vem com o Node.js)

### Instalação

1. **Clone o repositório ou navegue até a pasta do projeto:**
   ```bash
   cd contador-app
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

### Executando a aplicação

Para iniciar o servidor de desenvolvimento:

```bash
npm start
```

A aplicação será aberta automaticamente no navegador em `http://localhost:3000`.

## 🧪 Executando os testes

Este projeto inclui testes unitários completos para garantir que todas as funcionalidades estão funcionando corretamente.

### Comandos de teste disponíveis:

1. **Executar todos os testes uma vez:**
   ```bash
   npm test
   ```

2. **Executar testes em modo watch (reexecuta automaticamente quando arquivos são modificados):**
   ```bash
   npm run test:watch
   ```

3. **Executar testes com relatório de cobertura:**
   ```bash
   npm run test:coverage
   ```

### O que é testado:

- ✅ Renderização inicial do componente
- ✅ Valor inicial do contador (0)
- ✅ Presença de todos os botões
- ✅ Funcionalidade de incremento
- ✅ Funcionalidade de decremento
- ✅ Funcionalidade de reset
- ✅ Sequências complexas de operações
- ✅ Conteúdo dos botões
- ✅ Título da aplicação

## 📁 Estrutura do projeto

```
contador-app/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── Counter.js          # Componente principal do contador
│   │   ├── Counter.css         # Estilos do contador
│   │   └── Counter.test.js     # Testes do componente Counter
│   ├── App.js                  # Componente raiz da aplicação
│   ├── App.css                 # Estilos globais
│   ├── App.test.js             # Testes do componente App
│   └── index.js                # Ponto de entrada da aplicação
├── package.json                # Dependências e scripts
└── README.md                   # Este arquivo
```

## 🛠️ Tecnologias utilizadas

- **React.js** - Biblioteca para construção da interface
- **Jest** - Framework de testes
- **React Testing Library** - Utilitários para testar componentes React
- **CSS3** - Estilização com gradientes e animações

## 📊 Cobertura de testes

Para visualizar a cobertura de testes detalhada, execute:

```bash
npm run test:coverage
```

Isso gerará um relatório mostrando quais linhas de código estão cobertas pelos testes.

## 🎨 Design

O aplicativo possui um design moderno com:
- Gradiente de fundo atrativo
- Botões com efeitos hover e animações
- Layout responsivo e centralizado
- Efeitos de glassmorphism no display do contador

## 🤝 Como contribuir

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Scripts disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm test` - Executa os testes
- `npm run build` - Cria uma versão otimizada para produção
- `npm run eject` - Remove a abstração do Create React App (irreversível)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Desenvolvido com ❤️ usando React.js e Jest

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
