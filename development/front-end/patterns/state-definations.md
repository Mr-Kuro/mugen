# Estados da aplicação

O estado de uma aplicação, é tudo aqui que precisamos gerência e manter, para que a aplicação funcione corretamente.

- Tema
- Idioma
- Autenticação
- Modais (abertos ou fechados), etc.
- Formulários
- Usuário logado

## Redux e o estado da aplicação

Com redux não se sabia ao certo se tudo o que estava no estado global da aplicação era realmente necessário, ou se era algo mais específico da API. Com o redux, o estado da aplicação é gerenciado de forma centralizada, e é possível saber exatamente o que está acontecendo em cada parte da aplicação. Entretanto, essa carácteristica o torna mais complexo, e pode ser um problema

## Zustand + React Query

Agora nós temos o Zustand, que é uma biblioteca que nos permite gerenciar o estado da aplicação de forma centralizada, mas sem a complexidade do redux. E o React Query, que é uma biblioteca que nos permite fazer requisições para a API de forma fácil e eficiente cacheando os dados que recebemos da API.

Assim sendo, conseguimos ter uma noção clara do que é o estado do nosso front-end, e o que é o estado do nosso back-end. E com isso, conseguimos ter uma aplicação mais previsível e fácil de manter.

Após fazermos as requisições para a API, nós podemos utilizar uma biblioteca de cache, como o React Query, para armazenar os dados que recebemos da API, e assim, não precisamos fazer requisições desnecessárias para a API.
