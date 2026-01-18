# Estudando Flux-Pattern pela urgência do trabalho

O flux está atualmente descontinuado, mas ainda é uma boa prática para entender como o Redux funciona. O Redux é uma biblioteca que implementa o padrão Flux.

## Topicos

- [Estudando Flux-Pattern pela urgência do trabalho](#estudando-flux-pattern-pela-urgência-do-trabalho)
  - [Topicos](#topicos)
  - [Flux-Pattern](#flux-pattern)
    - [Fluxo de dados unidirecional](#fluxo-de-dados-unidirecional)
    - [Actions](#actions)
    - [Dispatchers](#dispatchers)
    - [Reducers](#reducers)
    - [Stores](#stores)
    - [Views](#views)
    - [Conclusão](#conclusão)
  - [Referências](#referências)

---

## Flux-Pattern

O Flux é uma arquitetura de aplicativo que o Facebook desenvolveu para criar aplicativos da web do lado do cliente. Ele complementa as bibliotecas de visualização, como o React, e a estrutura de dados, como o Backbone. Diferentemente dos padrões MVC tradicionais, o Flux ajuda você a escrever aplicativos que são fáceis de entender e manter, pois ele introduz um único fluxo unidirecional de dados.

**Obs:** backbone é um framework de desenvolvimento web que fornece uma estrutura para a construção de aplicativos da web do lado do cliente. Ele fornece modelos com vinculação de eventos, coleções com uma API rica de eventos, visões com gerenciamento de eventos e uma API de roteamento. Ele é baseado no padrão de design MVC. Appesar disso o backbone não é mais tão utilizado pois o React e o Angular são mais populares.

### Fluxo de dados unidirecional

Este é o princípio fundamental do Flux. O fluxo de dados em um aplicativo Flux é unidirecional, o que significa que ele tem um ponto de entrada e um ponto de saída. O ponto de entrada é a action que é despachada por uma visão, e o ponto de saída é o dispatch que envia a action para os `reducers`. Os `reducers` atualizam o estado do aplicativo e notificam as views que estão ouvindo sobre as mudanças.

### Actions

As `actions` são os únicos meios de enviar dados para o dispatch. Elas são objetos simples que contêm um tipo e, opcionalmente, um payload de dados. As `actions` são desp[achadas por views e enviadas para os `reducers` por meio do dispatch.

### Dispatchers

O dispatch é o centro do aplicativo Flux. Ele é responsável por receber `actions` e enviá-las](../react/react-hooks.md) para os `reducers`. O dispatch é um registro de retorno de chamada que mantém uma lista de `reducers` e envia `actions` para todos os `reducers` registrados.

### Reducers

Os `reducers` são responsáveis por atualizar o estado do aplicativo com base nas `actions` que recebem. Eles são funções puras que recebem o estado atual do aplicativo e uma `action` e retornam o novo estado do aplicativo.

### Stores

Os `stores` são onde o estado do aplicativo é mantido. Eles são registrados com o dispatch e atualizam o estado do aplicativo em resposta às `actions` que recebem. Os `stores` notificam as views que estão ouvindo sobre as mudanças no estado do aplicativo.

### Views

As `views` são onde o estado do aplicativo é exibido. Elas são responsáveis por renderizar o estado do aplicativo e enviar `actions` para o dispatch quando há alguma interação do usuário que afeta o estado do aplicativo. As `views` também são responsáveis por ler o estado do aplicativo dos `stores` e atualizar a si mesmas quando o estado do aplicativo muda.

### Conclusão

O Flux é uma arquitetura de aplicativo que o Facebook utiliza para criar aplicativos da web do lado do cliente. Ele complementa as bibliotecas de visualização, como o React, e a estrutura de dados, como o Backbone. Diferentemente dos padrões MVC tradicionais, o Flux ajuda você a escrever aplicativos que são fáceis de entender e manter, pois ele introduz um único fluxo unidirecional de dados.

## Referências

- [Flux Pattern 1](https://medium.com/swlh/understanding-flux-architecture-9060e5a0399c)
- [Flux Pattern 2](https://medium.com/@w3bh4ck/the-flux-architecture-pattern-for-frontend-development-1f2dae32b789)