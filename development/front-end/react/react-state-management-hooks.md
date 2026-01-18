# Estudando Hooks pela urgência do trabalho

Hooks são uma nova adição ao React 16.8. Eles permitem que você use o state e outros recursos do React sem escrever uma classe.

Os Hooks são Funções que nos permitem utilizar diferentes recursos do React. Podemos usar os Hooks nativos, ou combiná-los para criamos nossos próprios hooks. Hooks são prioritários, eles precisam serem chamados no nível mais superior de um componente, e não podem serem chamados de dentro de loops ou funções.

## Topicos

- [Estudando Hooks pela urgência do trabalho](#estudando-hooks-pela-urgência-do-trabalho)
  - [Topicos](#topicos)
  - [Why Hooks?](#why-hooks)
    - [Problemas com os componentes de classe?](#problemas-com-os-componentes-de-classe)
  - [Hooks Integrados](#hooks-integrados)
  - [useState](#usestate)
  - [Context](#context)
    - [createContext](#createcontext)
    - [useContext](#usecontext)
      - [Update context](#update-context)
  - [useEffect](#useeffect)
  - [useLayoutEffect](#uselayouteffect)
  - [useCallBack](#usecallback)
  - [useMemo](#usememo)
  - [useReducer](#usereducer)
  - [Referências](#referências)

---

## Why Hooks?

A principal motivação para a criação dos Hooks foi a necessidade de reutilizar lógica de estado entre componentes. Antes dos Hooks, a lógica de estado era compartilhada entre componentes por meio de `HOCs` e `Render Props`. Isso tornava o código mais complexo e difícil de entender. Com os Hooks, podemos reutilizar lógica de estado sem precisar alterar a hierarquia de componentes.

### Problemas com os componentes de classe?

Componentes de classe são difíceis de entender e manter. Eles têm muitos conceitos diferentes que são difíceis de entender, como `this`, `bind`, `super`, `lifecycle methods`, e `render`. Além disso, eles não se comprimem bem e podem ser difíceis de reutilizar. Por exemplo, não é possível usar um componente de classe em um `HOC` ou em um `Render Prop` sem alterar a hierarquia de componentes.
`HOC` que significa `Higher Order Component`, e `Render Prop` são padrões de compartilhamento de código entre componentes.

## Hooks Integrados

Os Hooks integrados são os Hooks nativos do React

**State Hooks**
O `State` permite que o componente "lembre-se", é a memória do componente. Por exemplo, Um componente de formulário pode armazenar o valor do input.

- `useState` declara uma variável de estado que pode ser atualizada diretamente.
- [`useReducer`](https://react.dev/reference/react/useReducer) declara uma variável de estado com uma lógica de atualização própria dentro de uma [`função reducer`](https://react.dev/learn/extracting-state-logic-into-a-reducer)

**Context Hooks**
Permite que componentes filhos recebam informações de um pai distante sem passa-las por props. Por exemplo, Um componte na raiz do projeto pode passar O tema da UI para todos os componentes a baixo, independente da profundidade.

- `useContex` lê e se increve num contexto

**Ref Hooks**
Refs permitem armazenar informações que não são necessárias para a renderiazação do componente, como um `DOM NODE` `ID` de tempo limite. Ao conrário do state, a atualização do ref não re-rederiza o componete. Refs são "saida de emergência" do React. São quando se tem a capacidade de lidar com sistemas não React, como as APIs integradas do Browser.

- `useRef` declara uma ref, pode-se armazenar qualquer valor, mas normalmente se armazena um `DOM node`.

**Efect Hooks**
Permitem que o componete se conecte e sincronize com sistemas externos. Isso inclui, lidade com DOM, rede, animações, wodgets, codigos que não sejam do React e etc.

- `useEfect` conencta o componente a um sistema externo

**Hooks de Desempenho**
Uma maneira comum de pular o trabalho desnecesaário e melhorar o desepenho. Algo como, reutilizar o cálculo em cache ou, pular uma renderização caso os dados sejam idênticos aos anteriores.

- `useMemo` permite armazenar em cache, o resultado de um cálculo custoso, por exemplo.
- `useCallback` permite armazenar em cache a definição de uma fução antes de passá-la a um componente otimizado, re-renderizado.

## useState

<small>[####](https://pt-br.react.dev/reference/react)</small>

O componente precisa lembrar as coisas, e uma variável não é suficiente para isso. Por isso que o State é a memoria do componente e a partir disso é que ele pode renderizar as informações na tela.
O useState é um hook que permite controlar o estado de um componente React. Ele retorna um array com duas posições, a primeira é o estado atual e a segunda é uma função que permite atualizar esse estado.

```js
const [state, setState] = useState(initialState);
```

Por conveção, nomeamos as variáveis de estados como [something, setSomethinf],usando o [desestruturando com array](https://javascript.info/destructuring-assignment)

**Parâmetros**:

- `initialState`: é possível iniciar o State com qualquer valor, mas ao inicializar o estado com uma função, você tem que garantir que ela seja pura. Isto é, não contenha argumentos e retorno um valor de qualquer tipo.
  Com isto, ao componente ser renderizado, o React chamará sua função inicializad return computeRequirements(product);
- exemplo:

  ```jsx
  function createInitialTodos() {
    const initialTodos = [];
    for (let i = 0; i < 50; i++) {
      initialTodos.push({
        id: i,
        text: "Item " + (i + 1),
      });
    }
    return initialTodos;
  }

  export default function TodoList() {
    const [todos, setTodos] = useState(createInitialTodos);
  }
  ```

**Retornos**
O `useState` retornará um array com com exatamente duas posições

- `[0]` é o valor inicial do estado `State`
- `[1]` é a `set<Funcao>`, que permite atualizar o estado `State` para um valor diferente e de qualquer tipo e acionar uma nova renderização. Além disso, `set<Fucao>` não tem retorno, ela altera diretamente o `State`

**Links Uteis**
[useState](https://pt-br.react.dev/reference/react/useState)
[atualizações de estado em lote](https://pt-br.react.dev/reference/react-dom/flushSync)
[atualização com base no estado anterior](https://pt-br.react.dev/reference/react/useState#updating-state-based-on-the-previous-state)
[casos de uso](https://pt-br.react.dev/reference/react/useContext#usage)

**Ressalvas**
No modo de desenvolvimento `strict mode` e só, o React executará a função inicializadora duas vezes. Isso ocorre para ajudarnos garantir que não há impuresas acidentais.

Se formos ler o `State` logo após chamarmos a `set<Funcao`, o valor ainda será o mesmo de antes de sua chamada, pois o `State` só terá o novo valor após a re-renderização.

Se o novo Valor for idêntico ao atual, o React irá pular a próxima renderização
Atualização em lotes do React, O React espera que todos os handlers de eventos sejam executados e chamado suas `Set<Funcaoes>`.

Ao Chamar a `set<Funcao` durante a renderização do componente, o React irá decartar a saída atual e imediatamente irá renderizar novamente com o `State`. Podemos usar isso para armazenamento de renderizações anteriores.

Chamar a `set<Funcao` não altera o valor da variáve já em execução

## Context

<small>[####](https://react.dev/learn/sharing-state-between-components)</small>

O `context` de uma aplicação é utilizado para agilizar o trampo, tornando menos detalhado do que o uso de props, que ocasiona o Props Drilling, quando se trata de passar informações para componentes filhos distantes ou irmãos. As informações disponibilizadas por meio do contexto estão disponíveis para serem usadadas de qualquer parte ada aplicação.

Utilizar o `context` tem como objetivo evitar o `Prop Drilling` que é quando temos utilização muito detalhada e muito confusa do `State Lifiting`.

### createContext

<small>[####](https://react.dev/learn/passing-data-deeply-with-context#context-an-alternative-to-passing-props)</small>

O `createContext` é uma função do `React` que nos permite criar contextos dentro da nossa aplicação e sua chamada, obrigatoriamente, tem que estar fora de qualquer componente.

```jsx
const ThemeContext = createContext("light");
```

**Parâmetros**
`defaltValue` é o valor padrão do context criado, ele é estático e nunca mudo. A utilização do valor padrão ocorre de maneira automática como um subistituto de último recurso, ou seja, quando não há nenhum provedor de contexto na arvore acima, ou nenhuma modificação em algum componente antes da utilização de seu valor.

**Devoluções / Retornos**
O `createContext` retorna um objeto de contexto, que por si só, não contém nenhuma informação. Este apenesa representa qual contexto outros compentes lêem ou fornecem usando `SomeContext.Provider` para prover, e dentro do componente utilizamos o `useContext(Somecontext)` para ler as informações no contexto

Propriedades

- `SomeContex.Provider` permite que fornaçamos os valores do determinado contexto aos compontes

  - Props
    `value` recebe o valor do contexto que será passado para todos os componetes que lerem o contexto. Um componete que chama `useContext(SomeContext)` receberá o valor do context correspondente mais próximo.
  - Agrupando componentes dentro de um provedor de contexto:

    ```jsx
    function App() {
      const [theme, setTheme] = useState("light");
      // ...
      return (
        <ThemeContext.Provider value={theme}>
          <Page />
        </ThemeContext.Provider>
      );
    }
    ```

- `SomeContex.Consumer` é uma alternativa RARAMENTE usada para ler o valor do contexto

  - Props
    `children` uma função. O react chama a função com o valor do context atual e renderiza o seu retorno `jsx`. O React também atulizará a UI sempre que o o contexto dos componentes pai mudar
  - Antes de `useContext` existir, havia uma naeira mais antiga de ler o contexto. Embora seja antiga ela ainda funcina, mas seu uso não é recmendado.

    ```jsx
    function Button() {
      // 🟡 Legacy way (not recommended
      return (
        <ThemeContext.Consumer>
          {(theme) => <button className={theme} />}
        </ThemeContext.Consumer>
      );
    }
    ```

### useContext

<small>[####](https://react.dev/reference/react/useContext)</small>

O `useContext` nos permite ler e assinar um contexto para um determinado componente, ou grupo de compontes.

```jsx
const theme = useContext(ThemeContext);
```

**Parâmetros**
`somecontext` o contexto criado anteriormente com `createContext`. O contexto em sí não contém informações, apenas representa os tipos de informações que podem ser lidas ou fornecidas a partir de componentes

**Retornos**
`useContext` retorna o valor provido no contexto do componente `SomeContex.Provider`. Caso o value não seja provido, o valor retornado será o `defaltValue` definido no `createContext` para esse contexto. O valor retornado estará sempre atualizado, o React garantirá que os componetes que lêem o contexto sejam sempre atualizados

**Ressalvas**
A chamada `useContext()` em um componente não afeta os providers retornados no mesmo componente. O correspondente `SomContext.Provider` precisa estar tem que estar acima do componente que está fazendo `useContext()` chamada.

O React renderiza automaticamente todos os componetes filhos que usam um contexto específico. Os valores anteriores são comparados com [`Object.is`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is), se forem iguais, o rect não atualiza a UI, se forem diferentes, atuliza os componentes que lêem o context. Ignorar as novas renderizações não impede que os filhos recebam os novos valores de context [`memo`](https://react.dev/reference/react/memo)

#### Update context

<small>[####](https://react.dev/reference/react/useContext#updating-data-passed-via-context)</small>

Frequentemente iremos querer atualizar o valor do contexto, e para fazer isso devemos combiná-lo com o `useState`.

```jsx
function MyPage() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={theme}>
      <Form />
      <Button
        onClick={() => {
          setTheme("light");
        }}
      >
        Switch to light theme
      </Button>
    </ThemeContext.Provider>
  );
}
```

Basta declarar uma variável de estado no componente pai e passar o estado atual como o `contextValue` ao `Provider`.

**Links Uteis**

- [context](https://react.dev/learn/sharing-state-between-components)
  - [createContex](https://react.dev/reference/react/todos/createContext)
    - [casos de uso](https://react.dev/reference/react/todos/createContext#usage)
  - [useContext](https://react.dev/reference/react/useContext)
    - [atulizando o contexto](https://react.dev/reference/react/useContext#updating-data-passed-via-context)
    - [exemplo de atualização](https://react.dev/reference/react/useContext#examples-basic)
    - [casos de uso](https://react.dev/reference/react/useContext#usage)

[prop drinlling](https://react.dev/learn/passing-data-deeply-with-context#context-an-alternative-to-passing-props)
[state lifting](https://react.dev/learn/sharing-state-between-components)
[Object.is](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is)
[memo](https://react.dev/reference/react/memo)

## useEffect

<small>[####](https://react.dev/reference/react/useEffect)</small>

É um hook que nos permite sincronizar nosso sistema com sistemas externos.

```jsx
useEffect(setup, dependencies?)
```

```jsx
// caso de uso
function ChatRoom({ roomId }) {
  const [serverUrl, setServerUrl] = useState("https://localhost:1234");

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.connect();
    return () => {
      connection.disconnect();
    };
  }, [serverUrl, roomId]);
}
```

**Parametros**

- `setup`: A função de configuracão de efeito, caso queira, pode-se retornar também uma função de limpeza.
- opcional `dependences`: A lista de todos os valores reativos referênciados dentro do setup código.Valores reativos remete à, adereções, estados e todos os variáveis e funções declaradas no componente. O React irá comparar cada dependência com seu valor anterior usando o `Object.is`. Caso não seja passada esse argumento, o efeito será aplicado novamente a cada nova renderização do componente. Se você omitir este argumento, seu Efeito será executado novamente após cada nova renderização do componente

**Retornos**
O `useEfect` retornará sempre um valor undefined

**Ressalvas**
Na documentação, relata que se nós não estivermos tentando nos conectarmos com um sistema externo nós, provavelmente não precisamos de um [`Effect`](https://react.dev/learn/you-might-not-need-an-effect). Isso se dá porque, o react primeiro confirma as alterações no DOM ao atualizar o estado, e depois irá processar o `effect` que fará objetivamente a mesma coisa.

Quando o Modo Estrito estiver ativado, o React executará um ciclo extra de configuração + limpeza somente de desenvolvimento antes da primeira configuração real. Este é um teste de estresse que garante que sua lógica de limpeza “espelha” sua lógica de configuração e interrompe ou desfaz tudo o que a configuração está fazendo. Se isso causar um problema, implemente a função de limpeza.

Se algumas da dependências forem `objetos` ou `funções` definidas dentro do componente, há o risco de o ereito ser executado mais vezes que o necessário. Para contornar nar isso, é possível remover despendências desnecessárias, ou extrair a lógica de atualização e lógica não reativa para fora do componente.

Se o `effect` não foi causado por um clique, o React permitirá que o navegador redesenhe a tela com os valores atualizados antes de executar o `effect`. Se o effeito posicionar algo visual (como posicionar uma ferramenta na tela) e o atras for notório, o recomendado é substituir `useEffect` por [useLayoutEffect](https://react.dev/reference/react/useLayoutEffect#useinsertioneffect).

Mesmo que o seu Efeito tenha sido causado por uma interação (como um clique), o navegador pode redesenhar a tela antes de processar as atualizações de estado dentro do seu Efeito. Normalmente, é isso que você quer. No entanto, se você precisar impedir que o navegador repinte a tela, será necessário substituor useEffect por [useLayoutEffect](https://react.dev/reference/react/useLayoutEffect#useinsertioneffect).

Os effeitos só são executados no cliente, eles não são executados no servidor.

**Links Úteis**
[ciclo de vida dos efeitos](https://react.dev/learn/lifecycle-of-reactive-effects#what-an-effect-with-empty-dependencies-means)
[sincronizando com sistemas externos](https://react.dev/learn/lifecycle-of-reactive-effects#what-an-effect-with-empty-dependencies-means)

## useLayoutEffect

<small>[####](https://react.dev/reference/react/useLayoutEffect)</small>

O `useLayoutEffect` é um hook semelhante ao `useEffect`, mas com uma diferença crucial: ele é síncrono e é executado imediatamente após as mudanças no DOM, antes da renderização da tela. Isso o torna ideal para manipulações de layout que precisam ser aplicadas antes que o usuário veja a interface.

```jsx
useLayoutEffect(setup, dependencies?)
```

**Parâmetros**

- `setup`: A função de configuração do efeito, que pode retornar uma função de limpeza.
- `dependencies`: Uma lista de valores reativos referenciados dentro do código de configuração. O React comparará cada dependência com seu valor anterior usando o algoritmo `Object.is`. Se você omitir este argumento, seu efeito será executado novamente após cada nova renderização do componente.

**Retornos**

O `useLayoutEffect` sempre retorna um valor `undefined`.

**Ressalvas**

- O `useLayoutEffect` é síncrono e é executado imediatamente após as mudanças no DOM, antes da renderização da tela. Isso o torna ideal para manipulações de layout que precisam ser aplicadas antes que o usuário veja a interface.
- Se o `useLayoutEffect` for causado por uma interação do usuário, o React permitirá que o navegador redesenhe a tela com os valores atualizados antes de executar o efeito. Isso é útil para garantir que a interface do usuário seja responsiva e atualizada.
- O `useLayoutEffect` é semelhante ao `useEffect`, mas com a diferença crucial de ser síncrono e executado imediatamente após as mudanças no DOM. Isso o torna ideal para manipulações de layout que precisam ser aplicadas antes que o usuário veja a interface.

**Links Úteis**

- [useLayoutEffect](https://react.dev/reference/react/useLayoutEffect)

## useCallBack

<small>[####](https://react.dev/reference/react/useCallback)</small>

`useCallback` é um hook que permite armazenar a disposição de uma função para utilizar na próxima renderização a qualquer momento. Esse armazenamento de disposição irá estar sempre na mesma referência e retornará um valor já calculado, se os parâmetros da função no array de dependências do `useCallback` não forem modificados.

```js
useCallback(fn, dependencies);
```

**Paranmetros**
`fn`: é a função que será armazenada em cache, o react a retornará com o valor inicial da primeira rederização, nas próximas ele retornará o mesmo valor, exceto quando o valor das depedências mudarem. O React não chama a fução, ele apenas a retorna.

`dependencies`: é a lista de todos os valores ativos refeênciado dentro da `fn` função. A lista de dependências deve ter um número constante de itens e ser escrita inline como [dep1, dep2, dep3]. O React comparará cada dependência com seu valor anterior usando o Object.isalgoritmo de comparação.

**Retornos**
Na primeira renderização, o React irá retornar a função que passamos. Já nas re-renderizações, ele irá retornar a função já armazenada da primeira renderização. Exceção quando os andereços, estados, objetos e etc, que foram passados no array de de dependencias sofrerem uma alteração. Nesse caso, o react retornará a função passada.

**Ressalvas**
O React não descartará a função memoizada (<strong>em cache</strong>) a menos que seja realmente necessário.

**Links Úteis**
[useCallback parâmetros](https://react.dev/reference/react/useCallback#usecallback)
[useMemo e useCallback relação](https://react.dev/reference/react/useCallback#how-is-usecallback-related-to-usememo)
[useCallback casos de uso](https://react.dev/reference/react/useCallback#usage)

## useMemo

<small>[####](https://react.dev/reference/react/useMemo)</small>

`useMemo` é um hook poderoso no React, projetado para otimizar o desempenho de componentes ao lidar com cálculos intensivos ou computações que consomem recursos. Semelhante ao `useCallback`, o `useMemo` permite memoizar valores calculados, garantindo que esses cálculos sejam realizados apenas quando as dependências especificadas mudarem.

A assinatura básica do `useMemo` é a seguinte:

```javascript
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
```

Neste exemplo, `computeExpensiveValue` é a função que realiza os cálculos intensivos, e `[a, b]` é uma lista de dependências. O `useMemo` assegura que a função seja reavaliada apenas quando os valores de `a` ou `b` mudarem, evitando cálculos desnecessários durante as re-renderizações.

Os parâmetros do `useMemo` são semelhantes aos do `useCallback`:

**Parâmetros**

- `fn`: A função que será memoizada, e o React a retornará com o valor inicial na primeira renderização. Nas re-renderizações subsequentes, a mesma função será retornada, a menos que os valores das dependências no array de dependências tenham sido modificados.
- `dependencies`: Lista de valores referenciados dentro da função `fn`. A lista de dependências deve ter um número constante de itens e ser escrita inline como `[dep1, dep2, dep3]`. O React compara cada dependência com seu valor anterior usando o algoritmo de comparação `Object.is`.

**Retornos**

- Ao utilizar o useMemo no React, é fundamental compreender o comportamento dos retornos durante as re-renderizações. Na primeira renderização, o React retorna a função fornecida como argumento. Nas renderizações subsequentes, o useMemo otimiza o desempenho ao reutilizar a função memoizada da primeira renderização, a menos que haja alterações nas dependências. Caso as dependências no array especificado sejam modificadas, o React retornará a nova instância da função, garantindo que os cálculos sejam recalculados conforme necessário.

**Ressalvas**

- É importante observar que o React adota uma abordagem cautelosa em relação à gestão da memoização realizada pelo useMemo. A memoização, ou armazenamento em cache, da função não é descartada a menos que seja absolutamente necessário. O React faz isso para evitar recalculos desnecessários e garantir uma otimização eficiente do desempenho. Assim, mesmo que o componente seja re-renderizado, o useMemo preserva a referência à função memoizada, a menos que as mudanças nas dependências tornem essencial a criação de uma nova instância. Essa abordagem visa equilibrar eficiência de memória e desempenho, proporcionando uma solução elegante para otimizar o processamento de cálculos em componentes React.

**Links Úteis**

- [useMemo parâmetros](https://react.dev/reference/react/usememo#usememo)
- [useMemo e useCallback relação](https://react.dev/reference/react/usememo#how-are-usememo-and-usecallback-related)
- [useMemo casos de uso](https://react.dev/reference/react/usememo#usage)

## useReducer

<small>[####](https://react.dev/reference/react/useReducer)</small>

O `useReducer` é um hook fundamental do React que facilita a gerência de estados complexos e a manipulação de lógica de atualização em componentes. Ao contrário do `useState`, o `useReducer` lida com estados mais avançados, especialmente quando há uma lógica complexa e dependências entre diferentes partes do estado.

**Assinatura Básica:**

```javascript
const [state, dispatch] = useReducer(reducer, initialState);
```

- `state`: Representa o estado atual gerenciado pelo `useReducer`.
- `dispatch`: Função utilizada para despachar ações que resultam em atualizações no estado. Quando uma ação é despachada, o `reducer` é chamado para processar a ação e retornar o novo estado.

- `reducer`: Uma função pura responsável por especificar como o estado deve ser atualizado em resposta a diferentes ações. Recebe o estado atual e uma ação como parâmetros, e retorna o novo estado.

- `initialState`: Valor inicial do estado.

**Ressalvas:**

É crucial observar que o `useReducer` é mais apropriado em situações em que o gerenciamento do estado é complexo e envolve transições mais elaboradas. Se a lógica do estado é simples, o `useState` pode ser mais apropriado.

**Retornos:**

- O `state` representa o estado atual do componente, que é manipulado pela lógica definida no `reducer`.
- `dispatch` é uma função que permite despachar ações, desencadeando a execução do `reducer` e, assim, a atualização do estado.

**Exemplo de Uso:**

```javascript
const initialState = { count: 0 };

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const [state, dispatch] = useReducer(reducer, initialState);
```

No exemplo acima, `state` é o objeto que contém o estado atual, e `dispatch` é utilizado para despachar ações específicas, como "increment" e "decrement", que são processadas pelo `reducer` para atualizar o estado de acordo.

**Links Úteis:**

- [Documentação do `useReducer`](https://react.dev/reference/react/useReducer)

## Referências

- [React Hooks](https://react.dev/reference/react/hooks)
- [React Hooks API](https://react.dev/reference/react/apis)
