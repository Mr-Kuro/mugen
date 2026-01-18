# Estudando Zustand pela urgência do trabalho

- [Documentação Oficial](https://docs.pmnd.rs/zustand/getting-started/introduction)

Uma solução de gerênciamento de estado que é mais simples que o Redux, mas que ainda é centralizada.
Consegue lidar com problemas como `zombie children` e `react concurrent mode` e `context loss`.

**Características**:

- Rápida
- Escalável
- Fácil de manter
- API simples

**instalação**:

```bash
npm install zustand
```

ou qualquer outro gerenciador de pacotes.

## Exemplo de uso simples

```jsx
// importando o create do zustand para criar um estado
import { create } from 'zustand'

// criando um estado com o create
const useStore = create((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
  updateBears: (newBears) => set({ bears: newBears }),
}))

// usando o estado em um componente react de leitura
function BearCounter() {
  const bears = useStore((state) => state.bears)
  return <h1>{bears} around here ...</h1>
}

// usando o estado em um componente react de escrita com a função `increasePopulation`
function Controls() {
  const increasePopulation = useStore((state) => state.increasePopulation)
  return <button onClick={increasePopulation}>one up</button>
}

// usando o estado em um componente react de escrita com a função `updateBears`
function UpdateBears() {
  const updateBears = useStore((state) => state.updateBears)
  return <input type="number" onChange={(e) => updateBears(e.target.value)}/> 
}


// aplicando os componentes de leitura e escrita no componente principal
function App() {
  return (
    <div>
      <BearCounter />
      <Controls />
    </div>
  )
}
```

## Discussões e comparações

### Zustand VS Redux

**Estado da aplicação**:
Conceitualmente são parecidos, mas algo que difere bastante é que o zustand não necessita de um `Provider` para funcionar, e o redux sim.

**Otimização e renderização**:
Segundo a documentação do zustand, não há grandes diferenças entre os dois em termos de performance, mas o zustand é mais simples de usar. O recomendado que sé faça manualmente a otimização utilizando seletores e memoização.

**OBS**:
Para mais comparações, veja a [documentação oficial](https://docs.pmnd.rs/zustand/getting-started/introduction)

## Atualizações de estados

### Atualizações Planas

Atualizar o estado com zustand é símples, basta chamar a função `set` que é passada como argumento para a função que cria o estado. No [exemplo](#exemplo-de-uso-simples) acima, a função `set` é passada como argumento para a função que cria o estado, e é utilizada para atualizar o estado.

### Objetos profundamente aninhados

```js
type State = {
  deep: {
    nested: {
      obj: { count: number }
    }
  }
}
```

- **abordagem 1: com `spread`**:
  Precisamos fazer um `spread` de todos os objetos aninhados, e atualizar o valor que queremos. Isso pode ser um pouco trabalhoso, e pode ser um problema se o objeto for muito grande, Mas é uma solução que funciona e é semelhante ao que o React e Redux fazem.

  ```js
    normalInc: () =>
      set((state) => ({
        deep: {
          ...state.deep,
          nested: {
            ...state.deep.nested,
            obj: {
              ...state.deep.nested.obj,
              count: state.deep.nested.obj.count + 1
            }
          }
        }
      })),
  ```

- **abordagem 2: com `immer`**:
  O `immer` é uma lib que ajuda a lidar com a imutabilidade de dados de forma mais simples. É capaz de criar referências na memória de forma que um estado atualizado não seja uma cópia do estado anterior, mas sim uma referência onde as alterações feitas no estado atualizado são feitas no estado anterior.

  ```js
  import produce from 'immer'

  const state = {
    deep: {
      nested: {
        obj1: { count: 0 }
        obj2: { count: 2 }
      }
    }
  }

  const nextState = produce(state, (draftState) => {
    draftState.deep.nested.obj1.count = 1
  })
  ```

  **OBS**:
  - Immer anotations [aqui](./immer.md)
  - **Middleware** [Zustand + Immer](https://docs.pmnd.rs/zustand/integrations/immer-middleware)
  - Para mais informações, veja a [documentação oficial](https://immerjs.github.io/immer/docs/introduction)
  - também é possível utilizar outras libs como [optics.ts `e` ramda](https://docs.pmnd.rs/zustand/guides/updating-state#deeply-nested-object)

## Boas práticas de uso

### Com Flux Pattern

O zustand, assim como o redux, recomenda que usemos as práticas do [Flux Pattern](../../patterns/flux-pattern/flux-pattern.md), a exceção de algumas diferenças.

**Loja única**
O zustand recomenda que usemos uma única loja para toda a aplicação, assim como o redux, o que casa bem com o flux pattern. mas caso a aplicação seja muito grande, é recomendado que separemos a loja em [fatias](https://docs.pmnd.rs/zustand/guides/slices-pattern).

**Usar set/setState**
garante que a atualização descrita seja mesclada corretamente e os ouvintes sejam notificados adequadamente.

**Ações de colocação de loja**
No Zustande o estado pode ser atualizado sem o uso de `actions`, mas é recomendado que se use `actions` para atualizar o estado, pois isso facilita a manutenção e a compreensão do código.
Opcionalmente, pelo uso `setState` podem ser localizados [externamente à loja](https://docs.pmnd.rs/zustand/guides/practice-with-no-store-actions).

**OBS**:

- Para mais informações, veja a [documentação oficial](https://docs.pmnd.rs/zustand/guides/flux-inspired-practice)

### Seletores

Não há muito o que comentar sobre. a implementeção envolve a criação de uma tipagem complexa para criar uma função `CreateSelectors` que também é complexa de se entender.

Por muito esforço é possível entender a documentação oficial, e mesmo o que eu disse aqui está escrito da mesma forma lá.

```JS
import { StoreApi, UseBoundStore } from "zustand";

type State = object;

type WithSelectors<S> = S extends { getState: () => infer T }
  ? S & { use: { [K in keyof T]: () => T[K] } }
  : never;

const createSelectors = <S extends UseBoundStore<StoreApi<State>>>(
  _store: S
) => {
  let store = _store as WithSelectors<typeof _store>;
  store.use = {};
  for (let k of Object.keys(store.getState())) {
    (store.use as any)[k] = () => store((s) => s[k as keyof typeof s]);
  }

  return store;
};

export default createSelectors;

```

#### Explicação do Copilot

Este código é uma função utilitária para a biblioteca de gerenciamento de estado Zustand no React. Zustand é uma solução de gerenciamento de estado simples, rápida e escalável. Ele tem uma loja central com uma API baseada em immer.

Aqui está uma análise do código:

1. **Definições de Tipo**:
   - `State`: Este é um alias de tipo para um objeto. É um espaço reservado para a forma do estado.
   - `WithSelectors`: Este é um tipo condicional que verifica se o tipo passado `S` estende um objeto com um método `getState`. Se sim, ele adiciona uma propriedade `use` a ele. A propriedade `use` é um objeto onde cada chave é uma função que retorna a propriedade correspondente do estado.

2. **Função createSelectors**:
   - Esta função recebe uma loja Zustand como argumento e adiciona uma propriedade `use` a ela. A propriedade `use` é um objeto onde cada chave é uma função que retorna a propriedade correspondente do estado. Isso permite que você selecione pedaços individuais de estado usando `store.use.someStateProperty()` em vez de `store((state) => state.someStateProperty)`.

3. A função `createSelectors` é então exportada como a exportação padrão deste módulo.

Esta função utilitária melhora a loja Zustand, fornecendo uma maneira mais conveniente de selecionar o estado. Em vez de usar uma função que recebe o estado e retorna uma parte dele, você pode usar uma sintaxe mais simples: `store.use.someStateProperty()`. Isso pode tornar seu código mais limpo e fácil de ler. No entanto, observe que esta é apenas uma função utilitária e não faz parte da biblioteca Zustand em si. É um padrão que alguns desenvolvedores usam para tornar seu código Zustand mais conveniente. Não é necessário usar Zustand, mas pode ser útil.

**Documentação:** [Zustand Selectors](https://docs.pmnd.rs/zustand/guides/auto-generating-selectors)

### Ações externas a loja

Não é o recomendado, mas é possível criar as ações fora da loja. Esse método não trás desvantagens consigo.
>Embora esse padrão não ofereça desvantagens, alguns podem preferir a colocação devido à sua natureza encapsulada.
**Vantagens:**

- Não é necessário chamar um hook para atualizar o estado;
- Facilita a divisão do código.

**Exemplo:**

```js
const BearsStore = create((set) => ({
  bearsCount = 1
  bearsName = 'Hélio'  
}))

const Increment = () => {
  useCountStore.setState((state) => ({bearsCount: state.bearsCount + 1}))
}

const Increment = (name) => useCountStore.setState({bearsName: name})
```

<!-- Notion Parou aqui -->

### Funções utilitárias

Aqui estão as principais funções utilitárias fornecidas pelo Zustand:

- **create**: Cria uma nova loja Zustand. Ele aceita um argumento de função que recebe um método `set` para atualizar o estado. A função deve retornar o estado inicial.
- **combine**: A função combine é uma função utilitária que permite combinar múltiplas stores independentes em uma única store.

```js
import { create, combine } from 'zustand'

const useBearStore = create((set) => ({
  bears: 0,
  increase: () => set((state) => ({ bears: state.bears + 1 })),
  decrease: () => set((state) => ({ bears: state.bears - 1 })),
}))

const useBookStore = create((set) => ({
  books: 0,
  add: () => set((state) => ({ books: state.books + 1 })),
  remove: () => set((state) => ({ books: state.books - 1 })),
}))


const useCombinedStore = create(
  combine(useBearStore, useBookStore)
)
```

### Utilização Com TypeScript

Por Copilot:

1. **Uso Básico**: A diferença ao usar TypeScript é que, em vez de escrever `create(...)`, você deve escrever `create<T>()(...)`. Aqui, `T` é o tipo do estado para anotá-lo. Por exemplo:

    ```typescript
    import { create } from 'zustand'
    interface BearState {
      bears: number
      increase: (by: number) => void
    }
    const useBearStore = create<BearState>()((set) => ({
      bears: 0,
      increase: (by) => set((state) => ({ bears: state.bears + by })),
    }))
    ```

2. **Por que não podemos simplesmente inferir o tipo do estado inicial?**: O guia explica que o TypeScript não pode inferir o tipo `T` porque é invariante. Isso significa que `T` é tanto covariante (pode ser "dado" via retorno) quanto contravariante (pode ser "recebido" via get). "Então, de onde vem T?" TypeScript se pergunta. É como aquele problema do ovo ou da galinha. No final, TypeScript desiste e infere T como desconhecido. O guia fornece exemplos e explicações detalhadas sobre isso.

3. **Padrão de fatias (slices pattern)**: O guia menciona que uma explicação detalhada sobre o padrão de fatias pode ser encontrada em outro lugar.

4. **Mutador de ordem superior (higher-kinded mutator)**: Graças ao TypeScript, Zustand tem algo chamado "higher-kinded mutator" que torna possível lidar com problemas complexos de tipo, como digitar um middleware ou usar o tipo StateCreator.

A documentação também menciona que o Zustand é uma solução de gerenciamento de estado simples, rápida e escalável, com uma API confortável baseada em hooks. Além disso, há uma discussão sobre por que não é possível inferir o tipo do estado inicial e como o Zustand lida com isso.

Espero que isso ajude a esclarecer mais sobre o uso do Zustand com TypeScript. Se você tiver mais perguntas, fique à vontade para perguntar!

#### sobre item 2

O guia explica que o TypeScript não pode inferir o tipo `T` porque é invariante. Isso significa que `T` é tanto covariante (pode ser "dado" via retorno) quanto contravariante (pode ser "recebido" via get). "Então, de onde vem T?" TypeScript se pergunta. É como aquele problema do ovo ou da galinha. No final, TypeScript desiste e infere T como desconhecido.

Aqui está um exemplo simples que ilustra isso:

```typescript
const createFoo ={}as<T>(f:(t:T)=>T)=>T
const x =createFoo((_)=>'hello')
```

Neste exemplo, `x` é desconhecido em vez de string.

O guia também discute que, em certo sentido, essa falha de inferência não é um problema porque um valor do tipo `<T> (f: (t: T) => T) => T` não pode ser escrito. Ou seja, você não pode escrever a implementação real de `createFoo`. Vamos tentar:

```typescript
constcreateFoo=(f)=>f(/* ? */)
```

`createFoo` precisa retornar o valor de retorno de `f`. E para fazer isso, primeiro temos que chamar `f`. E para chamá-lo, temos que passar um valor do tipo `T`. E para passar um valor do tipo `T`, primeiro temos que produzi-lo. Mas como podemos produzir um valor do tipo `T` quando nem mesmo sabemos o que `T` é? A única maneira de produzir um valor do tipo `T` é chamar `f`, mas então para chamar `f` em si, precisamos de um valor do tipo `T`. Então, você vê, é impossível realmente escrever `createFoo`.

Portanto, o que estamos dizendo é que a falha de inferência no caso de `createFoo` não é realmente um problema porque é impossível implementar `createFoo`. Mas e a falha de inferência no caso de `create`? Isso também não é realmente um problema porque é impossível implementar `create` também.

Espero que isso ajude a esclarecer mais sobre a inferência de tipos no Zustand com TypeScript. Se você tiver mais perguntas, fique à vontade para perguntar!

#### Middlewares

```js
import { create } from 'zustand'
import { combine } from 'zustand/middleware'

const useBearStore = create(
  combine({ bears: 0 }, (set) => ({
    increase: (by: number) => set((state) => ({ bears: state.bears + by })),
  })),
)
```

Zustand não tráz complicações a respeito da utilização de middlewares. Basta colocálos umediatamente após o `create` hook função.
Criar middlewares mais sofisticados exigirá tipos mais avaçados.

```js
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

const myMiddlewares = (f) => devtools(persist(f, { name: 'bearStore' }))

interface BearState {
  bears: number
  increase: (by: number) => void
}

const useBearStore = create<BearState>()(
  myMiddlewares((set) => ({
    bears: 0,
    increase: (by) => set((state) => ({ bears: state.bears + by })),
  })),
)
```

#### listando middlewares

- **devtools**: Adiciona suporte para a extensão do navegador Redux DevTools.
- **persist**: Persist permite que você armazene seu estado Zustand em um armazenamento (por exemplo, localStorage, AsyncStorage, IndexedDB, etc.), persistindo assim seus dados1. Este middleware suporta tanto armazenamentos síncronos, como localStorage, quanto armazenamentos assíncronos, como AsyncStorage1.
- **immer**: Immer é uma biblioteca que simplifica a criação de cópias imutáveis de objetos JavaScript. Ele permite que você atualize o estado de forma mutável, mas por baixo dos panos, ele cria uma cópia imutável do estado. Isso é útil para atualizar o estado de forma mais fácil e legível, sem se preocupar com a imutabilidade.

<!-- Parei de ler a documentação official nessa seção -->