/*!
 * 逆解析处理函数: sqrt
 */

/**
 * operands中元素对照表
 * 0: 表达式
 * 1: 指数
 */
export default function (operands) {
  var result = ['\\sqrt'];

  // 上标
  if (operands[1]) {
    result.push('[' + operands[1] + ']');
  }

  result.push(' ' + operands[0]);

  return result.join('');
}
