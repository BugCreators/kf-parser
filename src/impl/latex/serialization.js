import reverseHandlerTable from './define/reverse.js';
import SPECIAL_LIST from './define/special.js';
/**
 * Created by hn on 14-3-20.
 */

const specialCharPattern = /(\\(?:[\w]+)|(?:[^a-z]))\\/gi;

export default function (tree, options) {
  return reverseParse(tree, options);
}

function reverseParse(tree, options) {
  const operands = [];

  // 字符串处理， 需要处理特殊字符
  if (typeof tree !== 'object') {
    if (isSpecialCharacter(tree)) {
      return `\\${tree} `;
    }

    return tree.replace(specialCharPattern, (_match, group) => `${group} `);
  }

  // combination需要特殊处理, 重复嵌套的combination节点要删除
  if (
    tree.name === 'combination' &&
    tree.operand.length === 1 &&
    tree.operand[0].name === 'combination'
  ) {
    tree = tree.operand[0];
  }

  const originalOperands = tree.operand;
  const length = originalOperands.length;
  for (let index = 0; index < length; index++) {
    const operand = originalOperands[index];
    operands.push(operand ? reverseParse(operand) : operand);
  }

  const reverseHandlerName = tree.attr?._reverse || tree.name;

  return reverseHandlerTable[reverseHandlerName].call(tree, operands, options);
}

function isSpecialCharacter(char) {
  return !!SPECIAL_LIST[char];
}
