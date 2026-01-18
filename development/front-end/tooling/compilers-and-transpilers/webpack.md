# Sobre Webpack

**Recado...**
Como sempre, o objetivo não é ser muito profundo, mas sim fornecer uma visão geral do que é o Webpack e como ele funciona. Para mais informações,

[Documentação Oficial](https://webpack.js.org/concepts)

---

Basicamente, o Webpack é um empacotador de módulo estático para aplicativos JavaScript modernos. Quando o Webpack processa seu aplicativo, ele cria internamente um gráfico de dependência a partir de um ou mais pontos de entrada e, em seguida, combina cada módulo que seu projeto precisa em um ou mais pacotes, que são ativos estáticos a partir dos quais servir seu conteúdo.

**See:** [Modules - Webpack e ES6 Modules](https://webpack.js.org/concepts/modules/)

O Webpack e totalmente configurável mas, por si só já vem com configarações default que são suficientes para a maioria dos projetos.

**Tópicos:**

- Conceitos [#](#conceitos-básicos-e-configurações)
  - Entry [#](#entry-points)
  - Output [#](#output)
  - Loaders [#](#loaders)
  - Plugins [#](#plugins)
  - Mode [#](#mode)
- Browser Compatibility [#](#browser-compatibility)
- Webpack Configuration File [#](#webpack-configuration-file)

## Conceitos básicos e configurações

### Entry Points

**links úteis:**

- [Entry](https://webpack.js.org/concepts/#entry)
- [Entry Points](https://webpack.js.org/concepts/entry-points/)

O Ponto de entrada, é o módulo para o qual o Webpack vai olhar primeiro, e a partir dele, construit o gráfico de dependências diretas e/ou inderetas que o modulo inicial precisa.

A configuração do ponto de entrada é feita no arquivo de configuração do Webpack, que por padrão é o `webpack.config.js`.

#### Sintáxe de entrada única

Uso: `entry: <string | string[]>`

```javascript
module.exports = {
  entry: "./path/to/my/entry/file.js",
};
```

- Essa sintáxe é usada quando você tem um único ponto de entrada, e é uma abreviação de:

  ```javascript
  module.exports = {
    entry: {
      main: "./path/to/my/entry/file.js",
    },
  };
  ```

- Também é possível ter multiplos pontos de entradas passando uma matriz para `entry`. Isso cria o que chamamos de "multi-main entry" entrada multi principal.

  ```javascript
  module.exports = {
    entry: ["./path/to/my/entry/file.js", "./path/to/my/other/entry/file.js"],
  };
  ```

#### Sintáxe de objeto

Uso: `entry: { <nome>: <string | string[] | object> }`

```javascript
module.exports = {
  entry: {
    app: "./src/app.js",
    vendors: "./src/vendors.js",
  },
};
```

Essa sintáxe é mais detalhade e maix complexa, mas também é a mais flexível. Ela nos permite definir diferentes pontos de entrada para diferentes partes do nosso aplicativo. É a mais escalável e a mais recomendada para projetos maiores.

#### Object EntryDescription

Veja detalhes completos em [entrydescription object](https://webpack.js.org/concepts/entry-points/#entrydescription-object)

Para um Object EntryDescription, passamos as seguintes propriedades:

- `dependOn`: `string | string[]` - Define dependências que devem ser carregadas antes do módulo de entrada. Os módulos quais o módulo de entrada depende.
- `import`: `string | string[]` - Define dependências serão carregadas no inicio do módulo de entrada. Os módulos que o Webpack deve incluir no pacote inicial.

```javascript
module.exports = {
  entry: {
    app: "./src/app.js",
    vendors: {
      import: "./src/vendors.js",
      dependOn: "app",
    },
  },
};
```

#### Saiba mais

Você pode ler mais sobre [entrypoints](https://webpack.js.org/concepts/entry-points/) na documentação oficial do Webpack.

Lá você encontra mais temas como:

- [Cenarios](https://webpack.js.org/concepts/entry-points/#scenarios)
- [Aplicações de várias páginas](https://webpack.js.org/concepts/entry-points/#multi-page-application)

### Output

**links úteis:**

- [Output](https://webpack.js.org/concepts/#output)
- [Output Configuration](https://webpack.js.org/configuration/output/)

Configurar as opções de `output` informa ao Webpack como escrever os arquivos, e onde escrevê-los. Apesar de termos vários `entry points`, apenas um `output` é configurado. Informa ao Webpack onde emitir os pacotes que ele cria e como nomear esses arquivos. O padrão é ./dist/main.js o arquivo de saída principal e a ./distpasta de qualquer outro arquivo gerado.

```javascript
const path = require("path");

module.exports = {
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
};
```

- `filename`: `string` - O nome do arquivo de saída. Pode conter `[name]`, `[id]` e `[contenthash]`.
- `path`: `string` - O caminho para o diretório de saída. Pode ser um caminho absoluto ou relativo.

O objeto de configuração do output deve conter pelo menos as propriedades `filename` e `path`.

#### Varios pontos de entradas

Seguindo um caminho onde temos vários pontos de entradas, podemos usar `[name]` para criar um arquivo de saída para cada ponto de entrada.

```javascript
module.exports = {
  entry: {
    app: "./src/app.js",
    vendors: "./src/vendors.js",
  },
  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
};
```

Aqui, o `[name]` é substituído pelo nome do ponto de entrada, então o Webpack gera `app.bundle.js` e `vendors.bundle.js` no diretório de saída.

#### Avançando com `[hash]`

Aqui está uma breve sessão de explicação dos conceitos de `[hash]` e `CDN`:

- `[hash]`: O hash é um valor único gerado pelo Webpack para cada compilação. Ele é usado para invalidar o cache do navegador quando o conteúdo do arquivo muda.
- `CDN`: Uma rede de distribuição de conteúdo (CDN) é um sistema de servidores distribuídos que fornecem conteúdo da Web para um usuário com base em sua localização geográfica.

```javascript
module.exports = {
  output: {
    filename: '[name].[contenthash].js',
    path: path.resolve(__dirname, 'dist')
    publicPath: 'https://cdn.example.com/assets/[hash]/'
  }
};
```

- O `[hash]` é um placeholder que o Webpack substituirá pelo hash do build. Isso é útil para cache e invalidação de cache. Por exemplo, você pode configurar seu servidor para definir o cabeçalho HTTP Cache-Control com um max-age longo para todos os arquivos estáticos, que instrui o navegador a armazenar em cache esses arquivos por um longo período de tempo. Então, para invalidar o cache, tudo que você precisa fazer é alterar os nomes dos arquivos, e o Webpack pode fazer isso para você usando o placeholder `[hash]`.

##### webpack_public_path

Em casos onde o publicPath final dos arquivos de saída não é conhecido no momento da compilação, ele pode ser deixado em branco e definido dinamicamente em tempo de execução através da variável `webpack_public_path` no arquivo de ponto de entrada:

```javascript
__webpack_public_path__ = myRuntimePublicPath;
```

- `myRuntimePublicPath` é uma variável que contém o caminho público final dos arquivos de saída. podemos definir essa variável dinamicamente com base no ambiente de execução.

Este recurso é útil quando você está construindo um aplicativo que será hospedado em diferentes URLs ou quando você está usando um CDN para hospedar seus arquivos de saída.

### Loaders

O Webpack entende somente JS e JSON por padrão. Para processar outros tipos de arquivos, como CSS, img, etc, passamos os Loaders para o Webpack. Assim feito, o Webpack pode processar esses arquivos e adicioná-los ao gráfico de dependências e à modulos.

**links úteis:**

- [Loaders](https://webpack.js.org/concepts/#loaders)
- [Loader API](https://webpack.js.org/api/loaders/)

Propriedades `test`, `use` e `include` são as mais comuns em um objeto de configuração de loader.

- `test`: `RegExp | RegExp[]` - Uma expressão regular que corresponde aos arquivos que o loader deve processar.
- `use`: `string | string[] | object` - O nome do loader ou um objeto de configuração de loader.

```javascript
module.exports = {
  output: {
    filename: "my-first-webpack.bundle.js",
  },
  module: {
    rules: [{ test: /\.txt$/, use: "raw-loader" }],
  },
};
```

Significativamente iss é diz: "Ei, compilador do Webpack, quando você encontrar um caminho que resolve um arquivo '.txt' dentro de uma instrução require()/ , use para transformá-lo antes de adicioná-lo ao pacote."importraw-loader.

> **Avisos**
>
> 1. É importante lembrar que ao definir regras na configuração do seu Webpack, você as está definindo em module.rulese não em rules. Para seu benefício, o Webpack irá avisá-lo se isso for feito incorretamente.
>
>
> 2. Tenha em mente que ao usar regex para combinar arquivos, você não pode citá-lo. ou seja, não é `/\.txt$/` o mesmo que `'/\.txt$/'` ou `"/\.txt$/"`. O primeiro instrui o Webpack a combinar qualquer arquivo que termine com .txt e o último instrui o Webpack a combinar um único arquivo com um caminho absoluto '.txt'; esta provavelmente não é sua intenção.

#### Conceito aplicado

Instruindo o Webpack a carregar arquivos `.css` e converter typescript para javascript em uma versão mais utilizada pelos navegadores.

```bash
npm install --save-dev style-loader css-loader ts-loader
```

```javascript
module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ["css-loader"],
      },
      {
        test: /\.ts$/,
        use: "ts-loader",
        include: path.resolve(__dirname, "src"),
      },
    ],
  },
};
```

#### Usando Loaders

As principais formas são `inline` e `configuration`.

- `inline`: Usando `import` ou `require` com `!` para separar loaders.
- `configuration`: Definindo os loaders na configuração do Webpack no arquivo `webpack.config.js`.

```javascript
// inline
import Styles from "style-loader!css-loader?modules!./styles.css";

// configuration
module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          { loader: "style-loader" },
          {
            loader: "css-loader",
            options: {
              modules: true,
            },
          },
        ],
      },
    ],
  },
};
```

##### Configuration

É a forma mais recomendade de se usar loaders, pois é mais fácil de manter e de ler.
O exemplo acima mostra como usar o `css-loader` e o `style-loader` para carregar arquivos `.css`. Da direita para a esquerda e de cima para baixo, o Webpack primeiro carrega o arquivo `.css` com o `css-loader` e, em seguida, injeta o CSS no DOM com o `style-loader`.

##### Inline

Não muito a comentar, mas é uma forma de usar loaders diretamente no código. As opções de prefixo são `!`, `!!` e `-!`.

Mais detalhes sobre em: [inline loaders](https://webpack.js.org/concepts/loaders/#inline)

##### Mais sobre Loaders

- [Loaders features](https://webpack.js.org/concepts/loaders/#loader-features)
- [Resolving Loaders](https://webpack.js.org/concepts/loaders/#resolving-loaders)

### Plugins

Os plugins tem um conceito parecido com o conceito de loaders, sobressaindo-se por serem mais poderosos e flexíveis. Eles podem ser usados para fazer qualquer coisa que você desejar, desde a otimização e minificação de pacotes até a injeção de variáveis de ambiente.

**Calling:** Para usar um plugin, é preciso intalar e importar o plugin no arquivo de configuração do Webpack. Além disso, como os plugins tem opções e podem ser chamados de várias formas, é preciso criar uma instância do plugin com o operador `new`.

```bash
npm install --save-dev html-webpack-plugin
```

```javascript
const HtmlWebpackPlugin = require("html-webpack-plugin");
const webpack = require("webpack"); // para acessar os plugins embutidos

module.exports = {
  module: {
    rules: [{ test: /\.txt$/, use: "raw-loader" }],
  },
  plugins: [new HtmlWebpackPlugin({ template: "./src/index.html" })],
};
```

O html-webpack-plugin é um plugin que simplifica a criação de arquivos HTML para servir seus pacotes Webpack. Ele cria um arquivo HTML para você, adiciona todos os pacotes gerados pelo Webpack e injeta-os no arquivo HTML.

> **Tip:**
>
> Existem muitos plug-ins que o Webpack fornece imediatamente! [Confira a lista de plug-ins](https://webpack.js.org/plugins/).

#### Usando Plugins

> O próprio Webpack foi construido na mesma arquitetura de plugins que utilizamos para a configuração do nosso Webpack.

Os pluggins fazem qualquer coisa que os loaders não podem fazer, como otimizar pacotes, injetar variáveis de ambiente, etc.

##### Anatomy of a Plugin

Um plugin é um objeto JavaScript que tem um método `apply`. Este método é chamado pelo compilador do Webpack, dando acesso ao compilador e a todo o ciclo de vida do Webpack.

```javascript
const pluginName = "ConsoleLogOnBuildWebpackPlugin";

class ConsoleLogOnBuildWebpackPlugin {
  apply(compiler) {
    compiler.hooks.run.tap(pluginName, (compilation) => {
      console.log("The webpack build process is starting!!!");
    });
  }
}

module.exports = {
  plugins: [new ConsoleLogOnBuildWebpackPlugin()],
};
```

É aconselhável adicionar o nome do plugin em camelCase numa constante, para que possa ser reutilizado em outros ganchos(ou hooks) do Webpack.

##### Configuração de Plugins

Como dito antes, os plugins podem ter opções, e para isso, é preciso passar um objeto de configuração para o plugin.

```javascript
const HtmlWebpackPlugin = require("html-webpack-plugin");
const webpack = require("webpack"); //to access built-in plugins
const path = require("path");

module.exports = {
  entry: "./path/to/my/entry/file.js",
  output: {
    filename: "my-first-webpack.bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        use: "babel-loader",
      },
    ],
  },
  plugins: [
    new webpack.ProgressPlugin(),
    new HtmlWebpackPlugin({ template: "./src/index.html" }),
  ],
};
```

> O `ProgressPlugin` é usado para personalizar como o progresso deve ser relatado durante a compilação, e `HtmlWebpackPlugin` irá gerar um arquivo HTML incluindo o `my-first-webpack.bundle.js` arquivo usando uma scripttag.

##### Node API

O Webpack também fornece uma API de nó para que você possa usar plugins diretamente no código.

- [mais sobre](https://webpack.js.org/concepts/plugins/#node-api)

### Mode

O parâmetro `mode` do Webpack é utilizado para ativar otimizações internas dependendo do ambiente de execução. Existem três valores que podem ser atribuídos a ele: `development`, `production` e `none`. O valor padrão é `production`.

#### Development

Quando `mode` é configurado para `development`, o Webpack:

- Configura `process.env.NODE_ENV` no `DefinePlugin` para o valor `development`.
- Ativa nomes úteis para módulos e chunks para facilitar a depuração.

#### Production

Quando `mode` é configurado para `production`, o Webpack:

- Configura `process.env.NODE_ENV` no `DefinePlugin` para o valor `production`.
- Ativa otimizações como minificação e ofuscação de código.
- Ativa plugins como `FlagDependencyUsagePlugin`, `FlagIncludedChunksPlugin`, `ModuleConcatenationPlugin`, `NoEmitOnErrorsPlugin` e `TerserPlugin`.

## None

Quando `mode` é configurado para `none`, o Webpack:

- Não ativa as opções de otimização padrão.

### Exemplo de configuração

aqui está um exemplo de configuração mais avançado e que usa o `mode` para ativar otimizações internas:

```javascript
// webpack.config.js

module.exports = {
  mode: "production",
  entry: "./path/to/my/entry/file.js",
  output: {
    filename: "my-first-webpack.bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        use: "babel-loader",
      },
    ],
  },
  plugins: [
    new webpack.ProgressPlugin(),
    new HtmlWebpackPlugin({ template: "./src/index.html" }),
  ],
};
```

### Browser Compatibility

O Webpack suporta todos os navegadores compatíveis com o ES5. Se você deseja suportar navegadores mais antigos, você pode precisar de um polyfill para adicionar funcionalidades que faltam.

> **Nota:**
> Polyfills são códigos que permitem que funcionalidades modernas da web sejam usadas em navegadores mais antigos que não as suportam nativamente. Eles são essenciais para garantir que os usuários tenham uma experiência consistente, independentemente do navegador que estão usando.

## Webpack Configuration File

O arquivo de configuração do webpack é um arquivo JavaScript que exporta um objeto de configuração. Este objeto de configuração contém várias propriedades que definem como o Webpack deve processar seu aplicativo.

O Webpack 5 suporta ES5, CommonJS e ES6+ para configuração. Também tornou possível que você não use um arquivo de configuração, pois possui um defalt que atende a maioria dos casos. mas é recomendado para projetos mais complexos.

### Usable Tools

- [createapp.dev](https://createapp.dev/webpack)
  - Crie um arquivo de configuração do Webpack personalizado com suporte para React, TypeScript, CSS, SCSS, e muito mais.
- [Webpack CLI](https://webpack.js.org/api/cli/)
  - CLI oficial do Webpack para gerar um arquivo de configuração do Webpack.

### Práticas a evitar

Ao configurar o Webpack, é importante manter o arquivo de configuração claro, eficiente e previsível. Aqui estão algumas práticas recomendadas a evitar:

#### Acessar Argumentos da CLI

- Evite acessar argumentos da CLI diretamente no arquivo de configuração.
- Mantenha a configuração portátil e independente da forma como o Webpack é invocado.

#### Exportar Valores Não Determinísticos

- As configurações devem ser determinísticas e produzir o mesmo resultado em cada execução.
- Evite exportar valores que podem mudar, como timestamps ou resultados de chamadas de rede.

#### Configurações Muito Longas

- Arquivos de configuração extensos são difíceis de manter e entender.
- Prefira modularizar a configuração, dividindo-a em arquivos menores e mais gerenciáveis.

Seguir essas práticas ajudará a garantir que o arquivo de configuração seja robusto e consistente, facilitando a manutenção e o entendimento por outros desenvolvedores.

### Multiple Targets

Além de exportar um único objeto de configuração, também existem métodos que atendem a aoutras necessiddades. Por exemplo,  distinguir o boundle de desenvolvimento do de produção.

```javascript
module.exports = function (env, argv) {
  return {
    mode: env.production ? "production" : "development",
    devtool: env.production ? "source-map" : "eval",
    plugins: [
      new TerserPlugin({
        compress: argv.mode === "production",
      }),
    ],
    // ... other configurations
  };
};
```

- `env`: Um objeto que contém as variáveis de ambiente passadas para o Webpack.
- `argv`: Um objeto que contém as opções de linha de comando passadas para o Webpack.

Também é possível exportar partes de funções de configuração, partes de objetos de configuração e Promises.

```javascript
module.exports = () => {
  return Promise.resolve({
    entry: "./path/to/my/entry/file.js",
    output: {
      filename: "my-first-webpack.bundle.js",
      path: path.resolve(__dirname, "dist"),
    },
  });
}
```

### links úteis

- [Configuration - Concepts](https://webpack.js.org/concepts/configuration/)
- [Configuration - API](https://webpack.js.org/configuration/)
- [Multiple Targets](https://webpack.js.org/configuration/configuration-types/#exporting-multiple-configurations)
- [environment options](https://webpack.js.org/api/cli/#environment-options)
