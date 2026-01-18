# Estudando ECMAScript 2015 pela urgência do trabalho

O ECMAScript 2015, também conhecido como ES6, é uma grande atualização para a linguagem JavaScript. Ele inclui muitas novas características e melhorias para tornar o JavaScript mais poderoso e expressivo.

**Links úteis**:

- [Documentação oficial do ECMAScript 2015](https://www.ecma-international.org/ecma-262/6.0/)
- [ECMAScript 6 git.io/es6features](https://github.com/lukehoban/es6features)
- [ES6 Workshop](https://github.com/kentcdodds/es6-workshop)
- [ES6 Modules](https://medium.com/trainingcenter/entendendo-m%C3%B3dulos-no-javascript-73bce1d64dbf)

## Strict Mode

Documentação complexa [aqui](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Strict_mode)

**Artigo** [Entendendo módulos ES6](https://medium.com/trainingcenter/entendendo-m%C3%B3dulos-no-javascript-73bce1d64dbf) que retrata brevemente o modo estrito.

O modo estrito é ativado por padrão quando trabalhamos com módulos ES6.

**Regrinhas básicas do modo estrito:**

- Variáveis não podem ficar sem declaração
- Parâmetros de funções devem ter nomes únicos (ou então são considerados erros de sintaxe)
- with é proibido 
- Tentar atribuir um valor para uma variável read-only lança um erro
- Números octais (como 00840) são erros de sintaxe
- Tentativas de deletar (usando delete) propriedades não removíveis lançam um erro
- delete prop é considerado um erro de sintaxe, ao invés de ser resolvido automaticamente para delete global[prop]
- eval não inclui novas variáveis no escopo
- eval e arguments não podem ser atribuídos ou sofrer bind
- arguments não observa “magicamente” mudanças nos parâmetros do método
- arguments.callee lança um TypeError, não mais suportado
- arguments.caller lançando um TypeError também não é mais suportado
- O contexto passado como this em invocações de métodos não é mais forçado a se tornar um Object
- Não é mais possível usar fn.caller ou fn.arguments para acessar a stack do JavaScript
- Palavras reservadas (como protected, static, interface) não podem sofrer bind

## Modules

**Artigo:** [Entendendo módulos ES6](https://medium.com/trainingcenter/entendendo-m%C3%B3dulos-no-javascript-73bce1d64dbf). Tem uma explicação bem detalhada sobre módulos.

Na programação modular, os desenvolvedores dividem os programas em partes distintas de funcionalidade chamadas módulo.
Cada móduo dev conter uma abstração sólida e bem definida, como uma classe ou uma função, de modo que tenha um propósito bem definido e seja fácil de entender e usar.

O Node JS há muito tempo suporta módulos, mas apenas na versão ECMAScript 2015, o JavaScript no navegador começou a suportar módulos.

Antes do ES6, o Javascript possuia sistemas de controles de módulos como o RequireJS, CommonJS e o sistema de injeção de dependências do Angular. Outras ferramentas como o Browserify e o próprio Webpack resolveram muitos problemas nesse contexto.

### Exemplos

#### CommonJS

No commomJS, você exportava e importava módulos da seguinte forma:

```javascript
// Exportando
module.exports = {
  foo: 'bar'
}

// Importando
const foo = require('./foo')
```

Isso garante que qualquer coisa do nosso módulo assim exportado pode ser acessado de dentro de outro módulo.

#### ES6

No ES6 temos o export default e o export, que são usados para exportar módulos.

```javascript
// Exportando
export default {
  foo: 'bar'
}

// Importando
import foo from './foo'
```

O export default é usado para exportar um único valor ou objeto de um módulo, enquanto o export é usado para exportar vários valores ou objetos.

```javascript
// fooM.js é um módulo/arquivo
// Exportando
export const foofunc = 'bar'
export const bazfunc = 'qux'

// Importando
import { foo, baz } from './fooM'
```

### Regrinhas básicas

- Você pode ter apenas um export default por módulo
- Você pode ter vários exports por módulo, mas eles devem estar no top level do código

Segundo  William Grasel, a utilização de módulos melhora a performance da aplicação, pois os módulos são estáticos e são carregados apenas uma vez, enquanto scripts são carregados sempre que são referenciados.

```javascript
function foo () {
    export default 'bar' // Syntax Error
}
foo()

// --- //

function foo () {
    return 'bar'
}
export default foo // OK!
```

#### Bindings, Não valores

Um ponto importante de notar é que os módulos no ES6 não exportam valores ou referências, mas sim os bindings das variáveis. Isso, em prática, significa que uma variável chamada foo, que é exportada, vai ter um link à variável foo do módulo, e os valores atribuídos a elas serão sujeitos às mudanças de valores feitas em foo.

Se você tem um módulo ./a como abaixo, o export de foo vai ser ligado a bar por 500ms e depois será alterado para baz:

