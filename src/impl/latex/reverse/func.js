/*!
 * 逆解析处理函数: func
 */

/**
 * operands中元素对照表
 * 0: 函数名
 * 1: 表达式
 * 2: 上标
 * 3: 下标
 */
export default function (operands) {
  const [name, expression, superscript, subscript] = operands;
  const result = [`\\${name}`];

  // 上标
  if (superscript) {
    result.push(`^${superscript}`);
  }

  // 下标
  if (subscript) {
    result.push(`_${subscript}`);
  }

  if (expression) {
    result.push(` ${expression}`);
  }

  return result.join('');
}
