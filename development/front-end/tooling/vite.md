# Sobre O Vite

O vite é um build tool que foi criado para ser um substituto do webpack, ele é mais rápido e mais simples de configurar, ele foi criado pelo criador do Vue.js, o Evan You.

## Why Vite

Acesse a [documentação oficial](https://vitejs.dev/guide/why.html) para mais informações

### Slow Start

O Vite é construído em cima do [esbuild](https://esbuild.github.io/), que é um bundler extremamente rápido, ele é capaz de fazer o build de um projeto em questão de milissegundos, o que é muito mais rápido que o webpack.

Estruturalmente, o vite divide os módulos em duas cateegorias, as **dependências** e o **código-fonte**. As dependências são os módulos que são importados no seu código, como o Vue, React, etc. O código-fonte é o seu código, que é o que você escreve.

**Vite e bundles:**
O vite se aproveita de que a maioria dos navegares já tem supporte para módulos ES6, então ele não precisa fazer o build do código-fonte, ele apenas faz o build das dependências, e o código-fonte é servido diretamente para o navegador.

Ele vai servindo os modulos conforme o navegador vai pedindo, o que faz com que o tempo de carregamento seja muito mais rápido.

![vite-bundlers-comparison](./media/vite-bundlers-comparison.png)

### Slow Update

Conforme a aplicação cresce, seja dendências ou código fonte, o tempo para uma bundler set-up e re-build cresce linearmente. Alguns Bundlers como o webpack, possuem configuração HMR (Hot Module Replacement), que permite a atualização de um aplicativo em execução, sem a necessidade de recarregar a página.

O Vite também possui HMR, mas ele é mais rápido que o webpack. Apesar de alguns bundlers possuirem HMR, eles ainda são mais lentos.

**links úteis:**

- [HMR](https://webpack.js.org/concepts/hot-module-replacement/)
- [Vite HMR](https://vitejs.dev/guide/features.html#hot-module-replacement)
- [Slow Update](https://vitejs.dev/guide/why.html#slow-update)

### Bundling for Production

O Vite recomenda empacotar código para produção mesmo com suporte a ESM nos navegadores. Isso para:

- Melhorar o desempenho de carregamento;
- Permitir otimizações como tree-shaking e lazy-loading;
- Porque dependências pré-empacotadas com esbuild aceleram o desenvolvimento.

O código fonte é transformado e servido pelo Vite em ESM nativo para desenvolvimento rápido e eficiente. Empacotar para produção garante a melhor performance e aproveita otimizações de empacotamento.

> **NOTA**
> O Vite usa o [Rollup](https://rollupjs.org/) para gerar os bundlers de produção. O motivo é que té então, o Rollup vem apresentando boas sequencias de atualizações e possuem uma API de pluggins mais personalizável.

## Getting Started

### Visão geral

Vite é build tool focado em fornecer uma experiência de desenvolvimento rápida e eficiente. Consiste em dois componentes principais:

**Um servidor de desenvolvimento** que serve o código-fonte em módulos ES e carrega dependências sob demanda.

- [Aprimoramento de recursos](https://vitejs.dev/guide/features.html) em relação ao [ESM nativo](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules).
  - [HMR](https://vitejs.dev/guide/features.html#hot-module-replacement) (Hot Module Replacement)

**Um comando de construção** que empacota o código-fonte em um pacote otimizado para produção com [Rollup](https://rollupjs.org/).

#### Suporte a Frameworks

O Vite suporta vários frameworks, incluindo:

- [Suporte a TypeScript](https://vitejs.dev/guide/features.html#typescript)
- [Suporte a React](https://vitejs.dev/guide/features.html#react)
- [Suporte a Vue](https://vitejs.dev/guide/features.html#vue)
- [Suporte a Preact](https://vitejs.dev/guide/features.html#preact)

#### Vite online playground

O Vite possui um playground online, onde você pode testar o Vite sem precisar instalar nada. Acesse o [Vite Playground](https://vite-playground.netlify.app/)

### Building for Production

Basta rodar o comando `vite build` para gerar a build de produção.

#### Customização

A build pode ser personalizada através do arquivo `vite.config.js`. Para isso, passamos um objeto de configuração para `rollupOptions`

```js
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      // https://rollupjs.org/configuration-options/
      // https://pt.vitejs.dev/config/build-options
    },
  },
});
```

### Vite create

O Vite possui um comando de criação de projetos a partir de templates pré-configurados.

Requerindo o Node 18+, 20+ para criar um novo projeto, basta rodar o comando:

```bash
npm create vite@latest
```

**Links úteis:**

- [Modelos de projetos supotados](https://github.com/vitejs/vite/tree/main/packages/create-vite)
- [Modelos de projetos mantidos pela comunidade](https://github.com/vitejs/awesome-vite#templates)
- [Vite CLI](https://vitejs.dev/guide/cli.html)

### index.htm, root of the project

O `index.html` é o ponto de entrada da aplicação, ele é o arquivo que o navegador carrega primeiro. Durante o desenvolvimento, o Vite injeta automaticamente os scripts de referencia para os módulos no grafo de dependências.

Também é especificar uma raiz alternativa para o projeto.

Mais detalhes em [index.html and Project Root](https://pt.vitejs.dev/guide/#index-html-and-project-root)

### Vite CLI

O Vite CLI é uma ferramenta de linha de comando que permite a criação de projetos Vite, e também a execução de comandos de desenvolvimento e construção como:

Para instalar o Vite CLI, basta rodar o comando:

```javascript
{
  "scripts": {
    "dev": "vite", // iniciar o servidor de desenvolvimento, pseudónimos: `vite dev`, `vite serve`
    "build": "vite build", // construir para produção
    "preview": "vite preview" // pré-visualizar localmente a construção de produção
  }
}
```

**Links úteis:**

- [Vite CLI](https://vitejs.dev/guide/cli.html)

## Features

A documentação oficial do Vite possui uma seção dedicada a todas as features do Vite, acesse [aqui](https://vitejs.dev/guide/features.html) para mais informações.

Lá você encontrará informações sobre:

- [HMR](https://vitejs.dev/guide/features.html#hot-module-replacement)
- [TypeScript](https://vitejs.dev/guide/features.html#typescript)
- [CSS Pre-processors](https://vitejs.dev/guide/features.html#css-pre-processors)
- [CSS Modules](https://vitejs.dev/guide/features.html#css-modules)

E muito mais.

## Usings Plugins

Usando Vite podemos utilizar o sistema de plugins do Rollup.

### Adicionando um plugin

Fazemos a instalação do plugin na devDependencies e o incluímos arquivo de configuração `vite.config.js`

```bash
npm install -D @vitejs/plugin-legacy
```

```js
import { defineConfig } from "vite";
import legacy from "@vitejs/plugin-legacy";

export default defineConfig({
  plugins: [
    legacy({
      targets: ["defaults", "not IE 11"],
    }),
  ],
});
```

#### Using Presets

O `plugin` aceita presets, que são conjuntos de configurações predefinidas. Para isso, basta passar um array de plugins para o `plugin`:

```js
// vite.config.js
import reactRefresh from "@vitejs/plugin-react-refresh";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vite";

// Esta é a nossa predefinição
const myPreset = [reactRefresh(), tsconfigPaths()];

export default defineConfig({
  plugins: [
    ...myPreset,
    // outras extensões aqui...
  ],
});
```

### Finding Plugins

> **NOTA DA DOCUMENTAÇÃO OFICIAL:**
>
> Vite tem por objetivo fornecer suporte fora da caixa para os padrões de desenvolvimento da Web comuns. Antes de procurarmos por uma extensão compatível com a Vite ou com a Rollup, devemos consultar o [Guia de Funcionalidades](https://pt.vitejs.dev/guide/features.html). Muitos casos onde uma extensão seria necessária num projeto de Rollup já são cobertos pela Vite.

**Links úteis:**

- [find plugins](https://pt.vitejs.dev/plugins/)
- [community plugins](https://github.com/vitejs/awesome-vite#plugins)
- [conventions for pluggins](https://pt.vitejs.dev/guide/api-plugin.html#conventions)
- [npm search](https://www.npmjs.com/) para encontrar plugins para Vite e Rollup.

### Enforcing plugin ordering

Por vezes é necessário garantir que um plugin seja executado antes de outro. Para isso, podemos usar a propriedade `enforce`:

- `pre` - Executa antes das extensões principais do vite
- `default` - Executa após as extensões principais do vite
- `post` - Executa após as extensões de construção do vite

```js
// vite.config.js
import image from "@rollup/plugin-image";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    {
      ...image(),
      enforce: "pre",
    },
  ],
});
```

Aqui está o [guia para a API de plugins](https://pt.vitejs.dev/guide/api-plugin#plugin-ordering) para mais informações.
