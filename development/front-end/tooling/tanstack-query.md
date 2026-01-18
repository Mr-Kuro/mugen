# Tanstack Query

Link da documentação: [Tanstack Query](https://tanstack.com/query/latest/docs/framework/react/overview#motivation)

Ferramenta para busca, amazenamento em cache, sincronização e manipulação de dados do servidor.

O motivo para esta ferramenta existir se dá ao fate de que, as ferramentas de gerenciamento de estado não são boas o suficientes para lidarem com estados assíncronos ou servidor. Não é que elas não sejam boas, mas os problemas que elas resolvem são diferentes.

O Tanstack Query é uma ferramenta para lidar com o estado do servidor, que é um estado assíncrono e remoto.

## Server State

**Características**:

- É persistido remotamente fora da aplicação.
- Requer APIs assínconas para acessar e manipular.
- Pode ser compartilhado entre várias instâncias da aplicação ou outras aplicações e usuários.
- Pode potêncialmente ficar desatualizado

### Problems

Ao lidar com o estado do servidor, surgirão alguns problemas comuns, como:

- **Cache**: É potencialmenta a coisa mais difícil de se fazer.
- Atualização de dados em segundo plano: Atualizar dados em segundo plano sem afetar a experiência do usuário.
- Saber quando os dados estão desatualizados e refletir isso na UI o mais rápido possível.
- **Otimização de desempenho com paginção**: Carregar dados de forma eficiente e paginada.

## Implementação em React

Exemplo de implementação em React:

stackblitz: [Tanstack Query Example](https://stackblitz.com/github/TanStack/query/tree/main/examples/react/simple)

pode ser utilizado via module bundler ou CDN.

```bash
# module bundler
npm i @tanstack/react-query
```

Compatível com React 18+ e funciona com ReactDom e ReactNative.

Exemplos referênciados na doc oficial: [simples](https://tanstack.com/query/latest/docs/framework/react/examples/simple) ou [basicos](https://tanstack.com/query/latest/docs/framework/react/examples/basic).

```html
<!-- CDN -->
<script type="module">
  import React from "https://esm.sh/react@18.2.0";
  import ReactDOM from "https://esm.sh/react-dom@18.2.0";
  import { QueryClient } from "https://esm.sh/@tanstack/react-query";
</script>
```

### Browser Support

```code
Chrome >= 91
Firefox >= 90
Edge >= 91
Safari >= 15
iOS >= 15
Opera >= 77
```

Para expandir o suporte a navegadores mais antigos, pode ser necessário adicionar polyfills, transpilar o código e/ou a node_modules.

**Também é recomendado:**
Utilizar o [ESLint Plugin Query](https://tanstack.com/query/latest/docs/tools/eslint-plugin) para garantir que o código está de acordo com as melhores práticas.

```bash
npm i -D @tanstack/eslint-plugin-query
```

Mais informações sobre o requerimentos em: [#requirements](https://tanstack.com/query/latest/docs/framework/react/installation#requirements)

### Exemplo de uso

- Queries
- Mutations
- Query invalidation

```jsx
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { getTodos, postTodo } from '../my-api'

// Create a client
const queryClient = new QueryClient()

function App() {
  return (
    // Provide the client to your App
    <QueryClientProvider client={queryClient}>
      <Todos />
    </QueryClientProvider>
  )
}

function Todos() {
  // Access the client
  const queryClient = useQueryClient()

  // Queries
  const query = useQuery({ queryKey: ['todos'], queryFn: getTodos })

  // Mutations
  const mutation = useMutation({
    mutationFn: postTodo,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  return (
    <div>
      <ul>{query.data?.map((todo) => <li key={todo.id}>{todo.title}</li>)}</ul>

      <button
        onClick={() => {
          mutation.mutate({
            id: Date.now(),
            title: 'Do Laundry',
          })
        }}
      >
        Add Todo
      </button>
    </div>
  )
}

render(<App />, document.getElementById('root'))
```

Mais informações sobre a implementação em React em: [#react query](https://tanstack.com/query/latest/docs/framework/react/quick-start)
