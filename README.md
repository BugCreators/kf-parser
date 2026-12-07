# KityFormula Parser

KityFormula 的公式解析器，负责将 LaTeX 转换为语法树、序列化语法树，以及通过 Assembly 装配为公式渲染对象。

## 开发与构建

项目使用 Vite、原生 ES Modules、Oxlint、Stylelint、Prettier 和 Node 内置测试。使用 Node.js 20.19+（20.x）或 22.12+，通过 npm 管理依赖。

项目源码使用 `const/let`、类、解构、模板字符串和标准对象/数组 API。解析器扩展保留 `ParserInterface.call(this)` 的初始化方式，序列化扩展仍以当前语法节点作为 `this`。

```sh
npm ci
npm run dev
npm run lint
npm run format:check
npm test
npm run build
npm run preview
```

开发服务器包含公式解析首页、`examples.html` 示例页和 `char.html` 符号页。公式输入支持点击转换和 Ctrl / ⌘ + S，也可以展开查看解析出的语法树。

`npm run build` 先构建演示站点，再生成库文件，输出均在 `dist/`。完整部署 `dist/` 可在站点根目录或子目录访问；`npm run preview` 用于本地检查构建结果。

## 目录约定

| 路径                               | 用途                             |
| ---------------------------------- | -------------------------------- |
| `src/index.js`                     | ES 模块入口和浏览器全局 API 注册 |
| `src/parser.js`、`src/assembly.js` | 解析器接口和公式装配器           |
| `src/impl/latex/`                  | LaTeX 定义、预处理、解析和序列化 |
| `src/demo/`                        | 演示页面逻辑                     |
| `assets/styles/`                   | 演示页面样式                     |
| `public/lib/`                      | 演示所需的 Kity 和公式渲染器     |
| `public/resource/`                 | 公式字体，构建时原样复制         |
| `test/`                            | 旧版行为基准和公共 API 回归测试  |

演示页面依赖 Kity 和公式渲染库，相关文件位于 `public/lib/`。第三方文件保留原始版权声明，不参与项目源码的检查与格式化。

## ES 模块接入

解析 LaTeX 无需 DOM，也无需加载渲染器：

```js
import { Parser } from './dist/kityformula-parser.js';

const parser = Parser.use('latex');
const result = parser.parse('\\frac{1}{2}+x^2');
console.log(result.tree);
```

可导入的公共接口为 `Parser`、`ParserInterface` 和 `Assembly`。继续支持 `Parser.register`、`Parser.implement`、`parser.expand` 和原有配置接口。

序列化时，组合节点应包含 `attr` 对象，根节点标记 `attr['data-root'] = true`。直接处理解析树时，应在序列化前为相应节点补齐属性。

## 浏览器脚本接入

浏览器中依次加载以下脚本：

1. `dist/lib/kitygraph.all.js`
2. `dist/lib/kity-formula-render.all.js`
3. `dist/kity-formula-parser.all.min.js`

第三个文件也可换成未压缩的 `kity-formula-parser.all.js`。两种版本均注册 `window.kf.Parser` 和 `window.kf.Assembly`，并通过 `window.KityFormulaParser` 提供完整的公共导出。

```js
kf.ResourceManager.ready(
  (Formula) => {
    const formula = new Formula(document.getElementById('container'), { fontsize: 40 });
    const assembly = new kf.Assembly(formula);
    assembly.regenerateBy(kf.Parser.use('latex').parse('x^2'));
  },
  { path: './dist/resource/' },
);
```

部署时保留 Kity、公式渲染库和字体资源，并将字体路径指向实际部署的 `resource/` 目录。宿主页面需为公式容器设置宽高。

构建产物以 Chromium 86 为最低目标，支持使用该内核的 360 浏览器极速模式。演示站点和三个库产物均通过 `build.target: 'chrome86'` 构建；运行时代码避免使用该内核缺少的 `Array.prototype.at()` 和 `Object.hasOwn()`，无需为这两个 API 注入全局补丁。浏览器兼容目标针对生产构建，开发环境的 Node.js 版本要求不变。360 的 IE 兼容模式不在支持范围内。

已在真实 Chromium 86.0.4240.0 中验证三个库产物的解析、序列化、公式装配和光标映射，以及三个生产演示页面。测试包含每个库产物各 1,177 组解析行为对比和 10 组公式渲染。

## 代码检查与测试

- `npm run lint`：Oxlint 正确性规则及 `no-var`、`prefer-const`、`object-shorthand` 语法约定，以及 Stylelint 标准 CSS 规则。
- `npm run format` / `npm run format:check`：Prettier 格式化或检查，采用 2 空格、LF、JavaScript 单引号。
- `npm test`：比对迁移前记录的语法树、序列化结果和错误行为，并检查配置、扩展、注册、公式装配与光标映射。

旧版行为基准来自迁移前的 `93b3642`，覆盖分式、根式、上下标、求和、积分、函数、字体、括号、特殊字符和错误输入。浏览器版本兼容用例另以 2014-07-31 构建的 1.0.0 脚本为基准，校验分式、函数、积分和求和中的嵌套积分，并在用例文件中记录参考脚本的 SHA-256。后续功能修复应单独更新对应的测试预期。
