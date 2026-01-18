# Estudando JSX pela urgência do trabalho

JSX é uma extensão de sintaxe para JavaScript que permite escrever HTML dentro do JavaScript. Ele é uma sintaxe opcional que pode ser usada com o React para descrever como a UI deve ser renderizada. O JSX é semelhante a um modelo que descreve como a UI deve ser renderizada, mas é escrito em JavaScript em vez de HTML.

## Topicos

- [Estudando JSX pela urgência do trabalho](#estudando-jsx-pela-urgência-do-trabalho)
  - [Topicos](#topicos)
  - [Sintaxe](#sintaxe)
  - [Referências](#referências)

## Sintaxe

  A sintaxe do JSX é semelhante à do HTML, mas há algumas diferenças importantes como:

- CamelCase para atributos HTML: No JSX, os atributos HTML devem ser escritos em camelCase. Por exemplo, `class` deve ser escrito como `className` e `for` deve ser escrito como `htmlFor`.
- Expressões JavaScript: O JSX permite que você insira expressões JavaScript entre chaves `{}`. Isso permite que você insira valores dinâmicos, como variáveis, funções e expressões, dentro do JSX.

<br>

  Aqui está um exemplo de como o JSX é usado com o React:
  
  ```jsx
  const titleText = "Hello, world!";

  function App() {
    return (
      <div>
        <h1 className="title">{titleText}</h1>
        <p>This is a paragraph.</p>
      </div>
    );
  }
  ```

  Nos bastidores, o JSX é convertido em um objeto JavaScript que descreve a UI que deve ser renderizada. O código JSX é convertido em algo semelhante a isto:

  ```jsx
  function App() {
    return {
      type: "div",
      props: {
        children: [
          { type: "h1", props: { className: "title", children: titleText } },
          { type: "p", props: { children: "This is a paragraph." } }
        ]
      }
    };
  }
  ```
  
  O objeto JavaScript que o JSX é convertido é chamado de elemento React. Ele descreve a UI que deve ser renderizada e é usado pelo React para criar e atualizar a UI.
  
  O JSX é apenas uma sintaxe de atalho para criar elementos React. Ele é convertido em um objeto JavaScript que descreve a UI que deve ser renderizada nos bastidores.

## Referências

- [React JSX](https://react.dev/learn/writing-markup-with-jsx)
