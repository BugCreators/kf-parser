# KityFormula Parser

LaTeX 公式解析库，支持将公式转换为语法树、将语法树序列化为 LaTeX，并通过 KityFormula 渲染器显示公式。

## 功能

- 解析分式、根式、上下标、求和、积分、函数、字体和括号等公式结构。
- 支持自定义解析器、语法扩展和序列化规则。
- 提供 ES Module 和浏览器脚本两种构建格式。
- 包含公式解析、示例和符号演示页面。

## 快速开始

开发环境需要 Node.js `^20.19.0 || >=22.12.0` 和 npm。

```sh
git clone https://github.com/BugCreators/kf-parser.git
cd kf-parser
npm ci
npm run dev
```

打开终端输出的本地地址，可访问首页、`examples.html` 和 `char.html`。

演示所需的 Kity 和渲染器产物保存在 `vendor/`，执行 `npm ci` 无需同级源码仓库。升级时替换该目录中的产物和包信息，同步替换同一目录中的压缩浏览器脚本及字体，再重新安装依赖、构建。

## 使用方式

先运行 `npm run build` 生成 `dist/` 目录，再按需引入库文件。

### ES Module

在支持 npm 包解析的构建工具（如 Vite）中安装 `kityformula-parser` 并通过包名导入。仅解析 LaTeX 时，无需 DOM 或渲染器依赖。

```js
import { Parser } from 'kityformula-parser';

const parser = Parser.use('latex');
const { tree } = parser.parse('\\frac{1}{2}+x^2');

console.log(tree);
```

### 浏览器脚本

渲染公式时，依次加载公式版 Kity、KityFormula 渲染器和解析器，并配置字体资源路径：

```html
<div id="formula" style="width: 600px; height: 160px"></div>

<script src="./dist/lib/kity.formula.min.js"></script>
<script src="./dist/lib/kity-formula-render.all.min.js"></script>
<script src="./dist/kity-formula-parser.all.min.js"></script>
<script>
  KityFormulaRender.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('formula'), { fontsize: 40 });
      const assembly = new KityFormulaParser.Assembly(formula, KityFormulaRender);
      assembly.regenerateBy(KityFormulaParser.Parser.use('latex').parse('x^2'));
    },
    { path: './dist/resource/' },
  );
</script>
```

浏览器脚本提供构建器生成的 `KityFormula`、`KityFormulaParser` 和 `KityFormulaRender` 全局变量，源码不会手动修改 `window.kf`。部署时保留公式版 Kity、渲染依赖和字体资源，并按实际目录调整路径。

### 常用 API

| API                                                       | 说明                                  |
| --------------------------------------------------------- | ------------------------------------- |
| `Parser.use('latex')`                                     | 创建 LaTeX 解析器实例                 |
| `parser.parse(latex)`                                     | 解析公式，返回 `{ config, tree }`     |
| `parser.serialization(tree, options)`                     | 将语法树转换为 LaTeX                  |
| `Parser.config(key, value)` / `parser.config(key, value)` | 设置全局或实例配置                    |
| `Parser.register(type, implementation)`                   | 注册解析器实现                        |
| `Parser.implement(definition)`                            | 基于 `ParserInterface` 创建解析器实现 |
| `parser.expand(options)`                                  | 扩展解析与序列化规则                  |
| `new Assembly(formula, expressions)`                      | 使用显式表达式注册表创建公式装配器    |
| `assembly.generateBy(data)`                               | 将解析结果装配并追加到公式中          |
| `assembly.regenerateBy(data)`                             | 清空公式并重新装配                    |

`Parser`、`ParserInterface` 和 `Assembly` 均可通过 ES Module 导入。浏览器原生模块不会解析 npm 包名；Chromium 86 项目请通过构建工具使用 ES Module，或使用上方经典脚本。序列化组合节点时需提供 `attr` 对象，根节点需标记 `attr['data-root'] = true`；直接使用解析结果时，应先补齐这些属性。

## 开发与构建

| 命令                   | 说明                             |
| ---------------------- | -------------------------------- |
| `npm run dev`          | 启动开发服务器                   |
| `npm run build`        | 构建演示站点和库文件             |
| `npm run preview`      | 预览生产构建                     |
| `npm test`             | 运行解析、序列化、扩展及装配测试 |
| `npm run lint`         | 检查 JavaScript 和 CSS           |
| `npm run format`       | 格式化代码                       |
| `npm run format:check` | 检查代码格式                     |

构建输出位于 `dist/`：

| 文件                             | 用途             |
| -------------------------------- | ---------------- |
| `kityformula-parser.js`          | ES Module        |
| `kity-formula-parser.all.js`     | 未压缩浏览器脚本 |
| `kity-formula-parser.all.min.js` | 压缩浏览器脚本   |

字体统一保存在 `vendor/kityformula-render/resource/`。开发服务器和构建均从 `vendor/` 读取资源，无需维护 `public/` 副本。

`dist/` 同时包含演示页面、`lib/` 渲染依赖和 `resource/` 字体，可整体部署到静态服务器的根目录或子目录。

## 浏览器兼容性

生产构建支持 Chromium 86 及以上内核，包括采用该内核的 360 浏览器极速模式。360 的 IE 兼容模式不在支持范围内。

## 许可证

MIT（见 `package.json` 的 `license` 字段）。第三方渲染库及字体资源遵循各自的许可声明。
