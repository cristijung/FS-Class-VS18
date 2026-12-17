# Do TypeScript (`ts/`) ao JavaScript (`js/`): como funciona essa estrutura

Quando desenvolvemos uma aplicação web com **TypeScript**, escrevemos nosso código-fonte em arquivos `.ts` para ganhar tipagem estática, autocompletar mais inteligente e prevenção de erros ainda durante o desenvolvimento. Porém, os navegadores executam **JavaScript** (e não TypeScript diretamente), o que torna necessária uma etapa de **compilação** (ou transpilação) que transforma o `.ts` em `.js`.

Na estrutura organizada para a landing page (`floricultura-lp`), o fluxo funciona da seguinte maneira:

```text
floricultura-lp/
├── ts/
│   └── script.ts       # Código-fonte em TypeScript (onde você escreve e edita)
├── js/
│   └── script.js       # Código compilado em JavaScript (gerado pelo tsc para o navegador)
├── index.html          # Carrega ./js/script.js via <script type="module" src="./js/script.js">
└── tsconfig.json       # Regras de compilação do TypeScript
```

---

## Como o fluxo acontece na prática

1. **Escrita em `ts/script.ts`:** aqui ficam as interfaces, tipos (`type`), tipagem de elementos do DOM e regras de negócio. O TypeScript verifica os tipos antes de gerar o resultado final.
2. **Configuração em `tsconfig.json`:** esse arquivo orienta o compilador (`tsc`) sobre onde buscar os arquivos de entrada (`rootDir` / `include`), onde salvar os arquivos gerados (`outDir`), qual versão do JavaScript emitir (`target` / `module`) e o nível de rigor das checagens (`strict: true`).
3. **Compilação com `tsc` (`npx tsc` ou `npx tsc -w`):** o compilador lê `ts/script.ts`, valida os tipos, remove as anotações exclusivas do TypeScript e gera o arquivo equivalente em `js/script.js`. Com a flag `-w` (*watch*), ele fica observando o arquivo e recompila automaticamente sempre que você salva alterações.
4. **Execução no `index.html`:** o navegador lê o HTML e carrega `./js/script.js` (nunca o `.ts` diretamente). Por isso, o caminho no atributo `src` precisa apontar para a pasta `js/` e para o arquivo `.js` já compilado.

---

## Boas práticas desse modelo

* **Nunca edite `js/script.js` manualmente:** como ele é um arquivo gerado a partir de `ts/script.ts`, qualquer alteração feita direto no `.js` será sobrescrita na próxima compilação.
* **Mantenha `ts/` e `js/` separados:** separar código-fonte tipado (`ts/`) e saída compilada (`js/`) deixa a pasta do projeto mais organizada e evita confusão sobre qual arquivo está sendo editado e qual está sendo executado pelo navegador.
* **Use servidor local ao testar no navegador:** quando o script é carregado como módulo (`type="module"`), abrir o `index.html` por servidor local (como Live Server) evita bloqueios de segurança/origem que ocorrem ao abrir arquivos diretamente pelo sistema de arquivos (`file://`).