# Estudando Redux pela urgência do trabalho

O `Redux` é uma biblioteca  de gerenciamento de estado que ajuda a escrever aplicativos que são fáceis de entender e manter, pois ele introduz um único fluxo unidirecional de dados, que implementa o padrão Flux.

**Obs:** O `Flux` em sí é um pattern, mas também já foi uma biblioteca.
`Redux` implementa o flux pattern, que não é mais utilizado, mas ainda é uma boa prática para entender como o `Redux` funciona.

## Topicos

> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec purus feugiat, molestie ipsum et, consequat nibh.

## Entendendo o conceito da utilização do Redux

O `Redux` surgiu a partit do Flux Pattern, que já era uma forma de tornar mais fácil a manipulação de estados e eventos em aplicações web. Logo, os problemas que o `Redux` veio resolver na época eram os mesmos, mas com uma abordagem bem mais sofisticada e eficiente.

Os **artigos** de discussão sobre o `Redux` são muito importantes para entender como ele funciona e como ele deve ser usado. Aqui estão alguns:

- [The Tao of Redux, Part 1 - Implementation and Intent](https://blog.isquaredsoftware.com/2017/05/idiomatic-redux-tao-of-redux-part-1/)
- [Quando (e qunaod não) usar Redux](https://changelog.com/posts/when-and-when-not-to-reach-for-redux)
- [FAQ Redux when to use](https://redux.js.org/faq/general#when-should-i-use-redux)
- [You Might Not Need Redux](https://medium.com/@dan_abramov/you-might-not-need-redux-be46360cf367)

### Principios

Os princípios do `Redux` não são irremediáveis e não são um forma de ditar como você deve escrever seu código, mas sim uma forma de guiar você, uma declaração de intenções sobre como o `Redux` funciona e como ele deve ser usado.

> - **Única fonte de verdade:** O estado inteiro da aplicação é armazenado em uma árvore de objetos dentro de uma única store.
> - **Estado é somente leitura:** A única maneira de alterar o estado é emitindo uma ação, um objeto descrevendo o que aconteceu.
> - **Mudanças são feitas com funções puras:** Para especificar como a árvore de estado é transformada por ações, você escreve funções puras chamadas de reducers.

### Problemas

Um problema que o `Redux` resolveu inderetamente na época foi o propdrilling, que é a passagem de props de um componente pai para um componente filho, e assim por diante. Isso tornava a aplicação mais complexa e difícil de manter. Mas com a adição da Context API e dos Hooks em 2019, o `Redux` já não deve ser usado para resolver esse problema.
Por outro lado, o `Redux` ainda é uma boa opção para gerenciar estados mais globais e eventos em aplicações web. Se seu aplicativo necessita de um estado global, que terá muitos eventos e muitos componentes que precisam acessar esse estado, além de muitos sub-estados, o `Redux` é uma boa opção. E isso é algo em que a Context API não mais lhe atenderia por conta de sua complexidade.

### Linguagrm e Metalinguagem

Li em um [`artigo`](https://blog.isquaredsoftware.com/2017/05/idiomatic-redux-tao-of-redux-part-1/) que, ´linguagem´ é o código font, e ´metalinguagem´ seria como os comentários, documentações, tutoriais, posts, etc.Dito isso, o código fonte só pode transmitir uma certa quantidade de informação, e é por isso que precisamos de metalinguagem para explicar o que o código fonte está fazendo. Seguindo essa linha de pensamento, o `Redux` é uma `linguagem`, e toda a discussão sobre como usar o `Redux` corretamente é a `metalinguagem`. E é por isso que é tão importante entender a `metalinguagem` do `Redux` para usá-lo corretamente.
Isso determina que entender como usar o `Redux`, não deve ser determinado apenas no código fonte, mas também em toda a `metalinguagem`.

### Conceitualmente, como o Redux funciona?

Seu núcleo é muito simples, e é composto por três partes principais:
createStore, combineReducers e applyMiddleware.

#### createStore

Uma abstração simples:

```javascript
function createStore(reducer) {
  let state;
  let listeners = [];

  const getState = () => state;

  const dispatch = (action) => {
    state = reducer(state, action);
    listeners.forEach(listener => listener());
  };

  const subscribe = (listener) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  };

  dispatch({});

  return { getState, dispatch, subscribe };
}
```

São aproximadamente 25 linhas de código, mas incluem a funcionalidade principal. Ele rastreia o valor do estado atual e vários assinantes, atualiza o valor e notifica os assinantes quando uma ação é despachada e expõe a API da loja.

A `dispatch` é a única maneira de atualizar o estado da aplicação. Ela recebe uma ação e a envia para o `reducer`, que é uma função pura que atualiza o estado com base na ação.
Após a atualização do estado, a `dispatch` notifica todos os assinantes que o estado foi atualizado.

A função CreateStore real impõe duas regras específicas:

- As ações devem ser objetos simples.
- As ações devem ter um tipo que não seja undefined.

Essas regras são importantes para garantir que o `reducer` possa atualizar o estado de forma previsível e que as ações possam ser serializadas e desserializadas.

#### Combine Reducers

O `combineReducers` é uma função que aceita um objeto de `reducers` e retorna um novo `reducer` que combina todos eles em um único estado de árvore. Ele é uma maneira de dividir a lógica do `reducer` em partes menores e independentes.

```javascript
function combineReducers(reducers) {
  return (state = {}, action) => {
    return Object.keys(reducers).reduce(
      (nextState, key) => {
        nextState[key] = reducers[key](state[key], action);
        return nextState;
      },
      {}
    );
  };
}
```

A real é que ele espera que cada `reducer` manipule um pedaço específico do estado e retorne o novo estado, ou o estado atual se nada mudou. Esse retorno precisa ser um objeto que corresponda à forma do estado global.
Ele também faz uma verificação para garantir que cada `reducer` manipule apenas o estado que lhe é atribuído e retorne o estado atual se nada mudar.

#### applyMiddleware

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec purus feugiat, molestie ipsum et, consequat nibh

#### ReduxDevTools

lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec purus feugiat, molestie ipsum et, consequat nibh

### Quando Usar Redux

O Redux soluciona algumas problemáticas, mas não é a solução para todos os problemas.
Rastreabilidade, persistência, e ações assíncronas são alguns dos problemas que o Redux resolve. Dito isso, utilizá-lo terá mais sentido quando:

- Seu estado é complexo e tem muitos sub-estados que precisam ser atualizados e acessados de muitos lugares diferentes.
- Seu estado é atualizado com frequência e você precisa rastrear essas atualizações.
- A lógica para a atualização do estado preecisa ser complexa.
- O aplicativo de código fonte de médio a grande porte e tem muitos desenvolvedores trabalhando nele.
- E enfatizando, quando você precisa rastrear as atualizações do estado, ver como o estado muda ao longo do tempo e depurar problemas de estado.

Mas lembre-se, existem também ferramentas que podem ser usadas para resolver alguns desses problemas que o Redux resolve: gerênciamento de estado, armazenamento em cache, rastreabilidade, persistência, ações assíncronas e passagem de dados pela intrface do usuário.

Uma breve **obs**:
> Não utilize Redux só por usar, ele tem um custo de complexidade e pode ser um exagero para aplicações pequenas e médias. se você deseja solucionar apenas um simples problema que o Redux resolve, talvez seja melhor usar uma ferramenta mais simples, ou até mesmo escrever seu próprio código.
Exemplo de algo que você poderia fazer com Redux, mas que seria um exagero: armazenar o estado de um formulário em um único campo, ou armazenar o estado de um modal. veja um exemplo em [You Might Not Need Redux](https://medium.com/@dan_abramov/you-might-not-need-redux-be46360cf367). Apesar de ser um artigo antigo, ele ainda é relevante, e lhe judará a entender quando usar o Redux, ou até ferramentas mais complexas.

## Redux-Tollkit

O Redux Toolkit é a forma recomendada de escrever código Redux. Ele é um conjunto de utilitários que ajudam a escrever código Redux de forma mais rápida e fácil. Ele inclui várias funções que ajudam a escrever código Redux de forma mais rápida e fácil, como `createSlice`, `createAsyncThunk`, `createEntityAdapter`, `configureStore` e `createReducer`.

O RTK foi criado para resolver alguns problemas comuns que as pessoas enfrentam ao escrever código Redux.

- Configurar uma loja Redux é muito complicado.
- Tenho que adicionar muitos pacotes para que o Redux faça algo útil.
- Redux requer muito código padrão.

Descrevendo...

- Uma maneira mais fácil de escrever `reducers` com `createReducer` e `createSlice`.
- Uma maneira mais fácil de lidar com ações assíncronas com `createAsyncThunk`.
- Uma maneira mais fácil de lidar com entidades com `createEntityAdapter`.
- Uma maneira mais fácil de configurar uma loja Redux com `configureStore`.

### Instalando o Redux Toolkit

Para instalar o Redux Toolkit junto com o React Redux, você pode usar o seguinte comandos:

```bash
npm install @reduxjs/toolkit react-redux
```

### APIs

#### Configuração da Loja

**[`configureStore`](https://redux-toolkit.js.org/api/configureStore)**

Método padrão para criar uma loja Redux. Ele usa o método central Redux de baixo nível createStoreinternamente, mas envolve isso para fornecer bons padrões para a configuração da loja para uma melhor experiência de desenvolvimento.

```javascript
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    posts: postsReducer,
    comments: commentsReducer,
    users: usersReducer
  }
});
```

O objetivo é eliminar a complxidade de configurar uma loja Redux, e fornecer um conjunto de opções padrão que são úteis na maioria dos casos.

- `reducer`: Um objeto que contém os `reducers` que serão usados para criar a loja Redux. Cada chave no objeto será usada como a chave do estado na árvore de estado global.
- `middleware`: Retornará todas as funções de middleware que serão usadas na loja Redux. O [`# getDefaultMiddleware`](https://redux-toolkit.js.org/api/getDefaultMiddleware) é uma função que retorna um conjunto padrão de middleware que é útil na maioria dos casos. O middleware deve ser fornecido como uma tupla. O primeiro elemento da tupla é o middleware e o segundo é o nome do middleware.
- `devTools`: Um booleano que indica se as ferramentas de desenvolvimento Redux devem ser ativadas. Se for verdadeiro, as ferramentas de desenvolvimento Redux serão ativadas. Se for falso, ser for um objeto, ele será passado para a função [`# composeWithDevTools`](https://github.com/reduxjs/redux-devtools/blob/main/extension/docs/API/Arguments.md) para configurar as ferramentas de desenvolvimento Redux, e sera ativado.
- `preloadedState`: O estado inicial da loja Redux. Se for fornecido, ele será usado como o estado inicial da loja Redux. Se não for fornecido, o estado inicial da loja Redux será undefined.
- `enhancers`: Um array de funções que serão usadas para aprimorar a loja Redux. Cada função no array será chamada com a loja Redux como seu único argumento. O valor de retorno de cada função será usado para aprimorar a loja Redux. O aprimoramento da loja Redux é útil para adicionar funcionalidades adicionais à loja Redux, como a capacidade de lidar com ações assíncronas.

**obs:** Uma tupla é um conjunto ordenado de elementos, onde cada elemento é identificado por um índice. A principal diferença entre uma tupla e um array comum é que uma tupla é imutável, enquanto um array é mutável.

#### Criando Reducers e Actions

##### `createReducer`

É utilitária que ajuda a escrever `reducers` de forma mais rápida e fácil. Ele aceita um objeto que contém manipuladores de ação e um valor inicial e retorna um `reducer` que pode ser passado para a função `reducer` da loja Redux. Normalmente se usa `switch` para lidar com os tipos de ação, mas `createReducer` é uma maneira mais fácil, bonita e eficiente de lidar com os tipos de ação.

- parâmetros:
  - `initialState`: O estado inicial do `reducer`. Se for fornecido, ele será usado como o estado inicial do `reducer`. Se não for fornecido, o estado inicial do `reducer` será undefined.
  - `builder`: Um objeto ou função que contém manipuladores de ação. Se for um objeto, cada chave no objeto será usada como o tipo de ação e o valor associado a cada chave será usado como o manipulador de ação. Se for uma função, ela será chamada com um objeto que contém manipuladores de ação e deve retornar um objeto que contém manipuladores de ação.

exemplo de uso:

```javascript
import {
  createAction,
  createReducer,
  UnknownAction,
  PayloadAction,
} from '@reduxjs/toolkit'

const increment = createAction<number>('increment')
const decrement = createAction<number>('decrement')

function isActionWithNumberPayload(
  action: UnknownAction
): action is PayloadAction<number> {
  return typeof action.payload === 'number'
}

const reducer = createReducer(
  {
    counter: 0,
    sumOfNumberPayloads: 0,
    unhandledActions: 0,
  },
  (builder) => {
    builder
      .addCase(increment, (state, action) => {
        // action is inferred correctly here
        state.counter += action.payload
      })
      // You can chain calls, or have separate `builder.addCase()` lines each time
      .addCase(decrement, (state, action) => {
        state.counter -= action.payload
      })
      // You can apply a "matcher function" to incoming actions
      .addMatcher(isActionWithNumberPayload, (state, action) => {})
      // and provide a default case if no other handlers matched
      .addDefaultCase((state, action) => {})
  }
)
```

**obs:** A função `isActionWithNumberPayload` é um exemplo de um "matcher function". Ela verifica se o payload de uma ação é um número. Isso é útil para lidar com ações de maneira diferente com base no tipo de seu payloa

##### `createSlice`

É uma função que aceita um objeto que contém manipuladores de ação e um valor inicial e retorna um `reducer` que pode ser passado para a função `reducer` da loja Redux. Normalmente se usa `switch` para lidar com os tipos de ação, mas `createSlice` é uma maneira mais fácil, bonita e eficiente de lidar com os tipos de ação.

Internamente, o `createSlice` usa `createReducer` para criar um `reducer` e `createAction` para criar ações.

- parâmetros:
  - **`initialState`**: O estado inicial para o `slice`. Pode ser uma "leazy initializer" função que retorna o estado inicial. O `initialState` será chamado sempre que o reducer for chamado com `undefined` para o estado atual, o que pode acontecer durante a inicialização da loja Redux.
  - **`name`**: O nome do `slice`. O nome do `slice` será usado como o prefixo para os tipos de ação e como a chave do estado na árvore de estado global.
  - **`reducers`**: Um objeto que contém manipuladores de ação (case reducers). Cada chave no objeto será usada para gerar as `string actions types constants` e os valores associados a cada chave serão usados como os manipuladores de ação. Isso é, se qualquer outra parte da aplicação disparar uma ação com o mesmo tipo de `string`, o `reducer` equivalente será chamado, por isso é importante dar nomes descritivos para os `reducers`.
  
```javascript
import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: 0,
  reducers: {
    increment: (state) => state + 1,
    decrement: (state) => state - 1,
    incrementByAmount: (state, action) => state + action.payload,
  },
})
 
```