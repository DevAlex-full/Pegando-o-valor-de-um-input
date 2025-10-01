# 📝 Formulário de Texto - React

Projeto de estudo desenvolvido para praticar os conceitos fundamentais de React, focando em gerenciamento de estado com `useState` e manipulação de eventos.

## 🎯 Objetivo do Projeto

Este exercício tem como objetivo entender:
- Como controlar o valor de um input com `useState`
- Como usar o evento `onChange` para capturar mudanças no input
- Gerenciamento de estado em componentes React
- Renderização condicional de elementos

## 🚀 Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool para desenvolvimento rápido
- **CSS3** - Estilização personalizada

## 📋 Funcionalidades

- ✅ Input de texto controlado
- ✅ Botão para exibir o texto digitado
- ✅ Exibição dinâmica do conteúdo
- ✅ Design responsivo e moderno
- ✅ Feedback visual ao usuário

## 🖼️ Preview

O formulário possui um design clean com gradiente roxo e um card branco centralizado, oferecendo uma experiência visual agradável ao usuário.

## 💻 Como Executar o Projeto

### Pré-requisitos

- Node.js instalado (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/DevAlex-full/formulario-react.git
```

2. Entre na pasta do projeto:
```bash
cd formulario-react
```

3. Instale as dependências:
```bash
npm install
```

4. Execute o projeto:
```bash
npm run dev
```

5. Abra no navegador:
```
http://localhost:5173
```

## 📂 Estrutura do Projeto

```
src/
├── Formulario.jsx       # Componente principal do formulário
├── Formulario.css       # Estilos do componente
├── App.jsx              # Componente raiz
└── index.css            # Estilos globais
```

## 🧩 Como Funciona

O componente utiliza dois estados principais:

- **`texto`**: Armazena o valor atual do input enquanto o usuário digita
- **`textoExibido`**: Armazena o valor que será exibido na tela após clicar no botão

```jsx
const [texto, setTexto] = useState('');
const [textoExibido, setTextoExibido] = useState('');

const handleClick = () => {
  setTextoExibido(texto);
};
```

O input é um **componente controlado**, ou seja, seu valor é gerenciado pelo React através do estado.

## 📚 Aprendizados

Durante o desenvolvimento deste projeto, pratiquei:

- Gerenciamento de estado com `useState`
- Manipulação de eventos (`onChange`, `onClick`)
- Componentes controlados
- Renderização condicional com operador `&&`
- Estilização com CSS puro
- Estruturação de componentes React

## 🔗 Links Úteis

- [Documentação do React](https://react.dev/)
- [Documentação do Vite](https://vitejs.dev/)

## 👨‍💻 Autor

**DevAlex**

- GitHub: [@DevAlex-full](https://github.com/DevAlex-full)

---

⭐ Se este projeto te ajudou, considere dar uma estrela!

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.
