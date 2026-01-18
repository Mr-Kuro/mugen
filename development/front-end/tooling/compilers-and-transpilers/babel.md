# Sobre Babel

[consulte a documentação para obter mais informações](https://babeljs.io/docs/)

O Babel é um transpilador de código JavaScript que converte o código JavaScript ES6+ em uma versão mais antiga, que é suportada por todos os navegadores.

Babel é um conjunto de ferramentas usado principalmente para converter código ECMAScript 2015+ em uma versão compatível com versões anteriores de JavaScript em navegadores ou ambientes atuais e mais antigos. Aqui estão as principais coisas que Babel pode fazer por você:

**Sintaxe de transformação**
Recursos do Polyfill que estão faltando no seu ambiente de destino (por meio de um polyfill de terceiros, como core-js )
Transformações de código-fonte (codemods)
E mais!

**Ecemplo**:

```javaScript
// Babel Input: ES2015 arrow function
[1, 2, 3].map(n => n + 1);

// Babel Output: ES5 equivalent
[1, 2, 3].map(function(n) {
  return n + 1;
});

```

## Funcionalidades

Pode transpilar: JSX, Flow, TypeScript, ESNext, etc.

## Guia de Uso

```bash
npm install --save-dev @babel/core @babel/cli @babel/preset-env
```

**Configurando:** Crie um arquivo `.babelrc` na raiz do seu projeto e adicione o seguinte código:

```json
{
  "presets": [
    [
      "@babel/preset-env",
      {
        "targets": {
          "edge": "17",
          "firefox": "60",
          "chrome": "67",
          "safari": "11.1"
        },
        "useBuiltIns": "usage",
        "corejs": "3.6.5"
      }
    ]
  ]
}
```

estas são as configurações de exemplo para o preset-env, você pode ajustar conforme a necessidade do seu projeto. ver nais sobre preset-env [aqui](https://babeljs.io/docs/babel-preset-env).

**compilando**: Para compilar um arquivo, você pode usar o comando `npx babel src --out-dir lib` onde `src` é o diretório de entrada e `lib` é o diretório de saída.

### Uso Básico

#### Babel Core

A funcionalidade principal do Babel reside no módulo `@babel/core` . Depois de instalá-lo:

```bash
npm install --save-dev @babel/core
```

#### Babel CLI

`@babel/cli` é uma ferramenta que permite usar o babel a partir do terminal. Aqui está o comando de instalação e um exemplo básico de uso:

```bash
npm install --save-dev @babel/cli

npx babel src --out-dir lib
```

#### Plug-ins

Babel é modular e permite que você adicione plug-ins para adicionar funcionalidades adicionais. Aqui está um exemplo de instalação e uso de um plug-in:

```bash
#  instalação
npm install --save-dev @babel/plugin-transform-arrow-functions
```

```json
// configuração:
{
  "plugins": ["@babel/plugin-transform-arrow-functions"]
}
```

#### Preset

Os presets são conjuntos de plug-ins que são comumente usados juntos. Aqui está um exemplo de instalação e uso de um preset:

```bash
# install:
npm install --save-dev @babel/preset-env
```

```json
// configuração:
{
  "presets": ["@babel/preset-env"]
}
```

```bash
# script de exemplo:
npx babel src --out-dir lib
```

```javaScript
// exemplo de código:
// Babel Input: ES2015 arrow function
[1, 2, 3].map(n => n + 1);

// Babel Output: ES5 equivalent
[1, 2, 3].map(function(n) {
  return n + 1;
});
```

### Configuração

Para ver mais sobre a configuração do Babel, consulte a [documentação oficial - configuration](https://babeljs.io/docs/configuration).

Babel pode ser configurado! Muitas outras ferramentas têm configurações semelhantes: ESLint ( .eslintrc), Prettier ( .prettierrc).

Json é o formato de configuração mais comum, mas você também pode usar JavaScript ou YAML.

Crie um arquivo chamado babel.config.jsoncom o seguinte conteúdo na raiz do seu projeto.
  
#### Qual é o seu caso de uso?

- Você está usando um monorepo?
- Você quer compilar node_modules?
  
> `babel.config.json` é para você!

- Você tem uma configuração que se aplica apenas a uma única parte do seu projeto?
  
> `.babelrc.json` é para você!
>

#### Opções de arquivo de configuração

```json
// babel.config.json
{
  "presets": [...],
  "plugins": [...]
}
```

```json
// .babelrc.json
{
  "presets": [...],
  "plugins": [...]
}
```

```js
// babel.config.js
module.exports = (api) => {
  api.cache(true);

  const presets = [...];
  const plugins = [...];

  return {
    presets,
    plugins
  };
}
```

Como alternativa, você pode optar por especificar sua .babelrc.json configuração package.json usando a babel chave da seguinte forma:

```json
// package.json
{
  "name": "my-package",
  "version": "1.0.0",
  "babel": {
    "presets": [...],
    "plugins": [...]
  }
}
```
