import { ExpressionRegistry } from './expression-registry.js';

const CURSOR_CHAR = '\uF155';

class Assembly {
  constructor(formula, expressions) {
    if (!expressions) {
      throw new TypeError('Assembly requires an explicit renderer or ExpressionRegistry.');
    }
    this.formula = formula;
    this.expressions =
      expressions instanceof ExpressionRegistry ? expressions : new ExpressionRegistry(expressions);
  }

  generateBy({ tree }) {
    if (typeof tree === 'string') {
      throw new Error('Unhandled error');
    }

    const objectTree = {};
    const select = {};
    const mapping = {};
    this.formula.appendExpression(
      generateExpression(tree, deepCopy(tree), objectTree, mapping, select, this.expressions),
    );

    return { select, parsedTree: tree, tree: objectTree, mapping };
  }

  regenerateBy(data) {
    this.formula.clearExpressions();
    return this.generateBy(data);
  }
}

function generateExpression(originTree, tree, objectTree, mapping, select, expressions) {
  const operands = tree.operand || [];
  const cursorLocations = [];
  objectTree.operand = [];

  if (!tree.name.includes('text')) {
    for (const [index, operand] of operands.entries()) {
      if (operand === CURSOR_CHAR) {
        cursorLocations.push(index);
        if (!Object.prototype.hasOwnProperty.call(select, 'startOffset')) {
          select.startOffset = index;
        }
        select.endOffset = index;
        if (tree.attr?.id) {
          select.groupId = tree.attr.id;
        }
        continue;
      }

      if (!operand) {
        operands[index] = createObject(expressions, 'empty');
        objectTree.operand.push(operands[index]);
      } else if (typeof operand === 'string') {
        // 括号类型和函数名是构造参数，其余字符串装配为文本表达式。
        const isParameter =
          (tree.name === 'brackets' && index < 2) || (tree.name === 'function' && index === 0);
        operands[index] = isParameter ? operand : createObject(expressions, 'text', operand);
        objectTree.operand.push(operands[index]);
      } else {
        const childTree = {};
        objectTree.operand.push(childTree);
        operands[index] = generateExpression(
          originTree.operand[index],
          operand,
          childTree,
          mapping,
          select,
          expressions,
        );
      }
    }

    if (cursorLocations.length === 2) {
      select.endOffset -= 1;
    }
    // 从后往前移除光标，避免改变尚未处理的位置。
    for (const index of cursorLocations.reverse()) {
      operands.splice(index, 1);
      originTree.operand.splice(index, 1);
    }
  }

  const Constructor = getConstructor(expressions, tree.name);
  if (!Constructor) {
    throw new Error(`Expression constructor not found: ${tree.name}`);
  }
  const expression = Reflect.construct(Constructor, operands);
  objectTree.func = expression;

  for (const [name, args] of Object.entries(tree.callFn ?? {})) {
    if (expression[name]) {
      Reflect.apply(expression[name], expression, args ?? []);
    }
  }

  if (tree.attr) {
    if (tree.attr.id) {
      mapping[tree.attr.id] = { objGroup: expression, strGroup: originTree };
    }
    if (tree.attr['data-root']) {
      mapping.root = { objGroup: expression, strGroup: originTree };
    }
    expression.setAttr(tree.attr);
  }

  return expression;
}

function createObject(expressions, type, value) {
  const Constructor = getConstructor(expressions, type);
  if (!Constructor) throw new Error(`Expression constructor not found: ${type}`);
  return type === 'empty' ? new Constructor() : new Constructor(value);
}

function getConstructor(expressions, name) {
  const className = name
    .replace(/^[a-z]/i, (match) => match.toUpperCase())
    .replace(/-([a-z])/gi, (_match, char) => char.toUpperCase());
  return expressions.get(`${className}Expression`);
}

function deepCopy(source) {
  if (Array.isArray(source)) {
    // 按索引复制也保留稀疏操作数在旧版装配时的处理方式。
    return Array.from(source, copyValue);
  }
  return Object.fromEntries(Object.entries(source).map(([key, value]) => [key, copyValue(value)]));
}

function copyValue(value) {
  return value && typeof value === 'object' ? deepCopy(value) : value;
}

export default Assembly;
