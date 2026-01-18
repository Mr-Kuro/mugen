# Immutable Data Pattern

É um padrão de projeto que consiste em criar objetos imutáveis, ou seja, objetos que não podem ser alterados após a sua criação. Isso é útil para garantir que um objeto não será alterado por engano, e também para garantir que um objeto não será alterado por outra parte do código.

```javascript
const state = {
  todos: [
    { text: 'Learn Typescript', done: true },
    { text: 'Try immer', done: false },
  ],
}

const nextState = {
  ...state,
  todos: [
    ...state.todos,
    { text: 'Learn Immer', done: false },
  ]
}
```

Aqui, o `nextState` é uma cópia do `state` original, mas com a adição de um novo item no array `todos`.

## Mais a fundo

**Paradígma da imutabilidade de dados**:

De maneira geral, o que o padrão de imutabilidade de dados faz é garantir que um objeto não será alterado após a sua criação. Isso nos permite garantir que o estado seja sempre consiso e previsível, além de garantir a rastrabilidade de alterações feitas no estado.

**OBS**: Para mais informações, veja a [documentação oficial](https://immerjs.github.io/immer/docs/introduction)

## Referências

- [Immer](https://immerjs.github.io/immer/docs/introduction)
- [paradigma da imutabilidade de dados](https://en.wikipedia.org/wiki/Immutable_object)
