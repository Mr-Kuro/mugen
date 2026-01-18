# Sobre Vitest

## Why Vitest

Acesse a [documentação oficial](https://vitest.dev/guide/why.html) para mais informações

- **Teste Runner Nativo:** Vite não havia uma história clara de como lidar com testes unitarios. O Jest, muito utilzado na área, foi criado num contexto diferente do Vite, obrigando os programadores a configurarem duas pipelines diferentes para rodar os testes. Ou seja, o Vite necessitava de uma ferramenta de testes que fosse simples e rápida, e que fosse integrada com o Vite.

- **Framework de testes de ultima geração:** Alimentado pelo Vite, Vitest utiliza o mesmo servidor de desenvolvimento para transformar os arquivos durante os testes. Um runner simples que não precisa lidar com as transformações de arquivos de origem.

- **Compatibilidade com Jest:** Vitest fornece uma API compatível com o Jest, permitindo que você use as mesmas funções de teste e as mesmas asserções que você já conhece. Inclui recursos comumns necessários como: simulação, snapshots, cobertura de código, etc.

Vitest possui um modo de watch que permite que você veja os resultados dos testes em tempo real, sem a necessidade de rodar o comando de teste novamente. Esse e outros recursos fazem do Vitest uma ferramenta de testes muito poderosa mas também muito leve.

## Getting Started

Acesse a [documentação oficial](https://vitest.dev/guide/#getting-started) para mais informações

Teste o vitest sem instalar nada pelo [Stackblitz](https://stackblitz.com/edit/vitest-dev-vitest-rwa3as?file=README.md&initialPath=__vitest__/)

> NOTE: Vitest 1.0 requer Vite >= 5.0.0 e Node.js >= 18.0.0

```bash
# install vitest on your project
npm install vitest --save-dev

# run Vitest npx command
npx vitest
```

### Writing Tests

Acesse a [documentação oficial](https://vitest.dev/guide/#writing-tests) para mais informações

```js
// sum.js
// A simple function to sum two numbers
export function sum(a, b) {
  return a + b;
}
```

```js
// sum.test.js
// A test file for the sum function in sum.js
import { expect, test } from "vitest";
import { sum } from "./sum.js";

test("adds 1 + 2 to equal 3", () => {
  expect(sum(1, 2)).toBe(3);
});
```

```json
// package.json
// Add a test script to your package.json
{
  "scripts": {
    "test": "vitest"
  }
}
```

```bash
# run the test script
 npm run test
```

Para saber mais sobre a Vitest API, acesse a [documentação oficial](https://vitest.dev/api/)

### Configuration

Acesse a [documentação oficial](https://vitest.dev/guide/#configuring-vitest) para mais informações

O Vitest é configurado através de um arquivo `vitest.config.js` na raiz do seu projeto. Mas essse arquivo não é obrigatório, pois o Vitest lê o arquivo `vite.config.js` para combinar com os plugins do Vite.

- configurando sem usar Vite

```js
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // ...
  },
});
```

- configurando com Vite

```js
/// <reference types="vitest" />
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // ...
  },
});
```

#### configuração na propriedade `test`

para mais informações acesse a [documentação oficial](https://vitest.dev/config/)

##### Include

- type: `string[]`
- default: `["**/*.test.js", "**/*.spec.js"]`
- description: Lista de padrões de arquivos para incluir nos testes
- cli: `vitest [...include]`, `vitest **/*.test.js **/*.spec.js`

Uma lista de arquivos para incluir nos testes. Se você não especificar nenhum arquivo, o padrão padrão será usado.

##### Exclude

- type: `string[]`
- default: `['**/node_modules/**', '**/dist/**', '**/cypress/**', '**/.{idea,git,cache,output,temp}/**', '**/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build}.config.*']`
- cli: `vitest --exclude "**/excluded-file"`

Uma lista de arquivos para excluir dos testes. Se você não especificar nenhum arquivo, o padrão padrão será usado.

##### More options

Além desses, há opções para `coverage`, `watch`, etc. Para mais informações acesse a [documentação oficial](https://vitest.dev/config/)

### CLI scripts

Saiba mais na [documentação oficial](https://vitest.dev/guide/cli)

scripts comuns para rodar testes.

```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest --coverage",
    "test:ci": "vitest --ci",
    "test:debug": "vitest --debug",
    "test:inspect": "vitest --inspect"
  }
}
```

### Links Úteis

- [IDE Integration](https://vitest.dev/guide/ide)
- [Projects using Vitest](https://vitest.dev/guide/#projects-using-vitest)
