# Estudando Immer lib

É uma lib que ajuda a lidar com a imutabilidade de dados de forma mais simples.
É capaz de criar objetos imutáveis de forma que um estado atualizado seja uma cópia do estado anterior mais as alterações feitas. isso nos permite garantir que o estado seja sempre consiso e previsível, além de garantir a rastrabilidade de alterações feitas no estado.

## Exemplo de uso simples

```tsx
import produce from 'immer'

// criando um estado
const state = {
  todos: [
    { text: 'Learn Typescript', done: true },
    { text: 'Try immer', done: false },
  ],
}

// alterando o estado

const nextState = produce(state, (draftState) => {
  draftState.todos[1].done = true
})

console.log(nextState.todos[1].done) // true
```

Aqui, o `nextState` é uma referência ao `state` original, mas com a alteração feita no `draftState`.

## Mais a fundo

**Paradígma da imutabilidade de dados**:
De maneira geral o que o immer faz, é possível que façamos em nosso código sem a lib, mas a lib facilita muito o processo de alteração de estados, principalmente em estados mais complexos. Tira de nossa responsabilidade a de fazer cópias de estados e alterar essas cópias, e nos permite focar apenas na lógica de alteração do estado.

**OBS**:
Para mais informações, veja a [documentação oficial](https://immerjs.github.io/immer/docs/introduction)

## Immer API

### produce

O `produce` é a função principal da lib, é com ela que conseguimos criar referências de estados e alterar essas referências.

```tsx
import produce from 'immer'

const nextState = produce(state, (draftState) => {
  draftState.todos[1].done = true
})
```

#### Explicações

**`state`**: é o estado original que queremos alterar.
**`draftState`**: é uma referência do `state` original que podemos alterar.
**`nextState`**: é o novo estado, que é uma cópia do `state` original, mas com as alterações feitas no `draftState`.

**`Conclusção`**: toda a função de callback passada para o `produce` é responsável por alterar o `draftState`, e o `nextState` é o estado resultante dessas alterações.

## Referências

- [Immer Pitfalls](https://immerjs.github.io/immer/docs/pitfalls)
  