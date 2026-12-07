/*!
 * 逆解析处理函数: summation
 */

/**
 * operands中元素对照表
 * 0: 表达式
 * 1: 上标
 * 2: 下标
 */
export default function (operands) {
  const [expression, superscript, subscript] = operands;
  const result = ['\\sum '];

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
