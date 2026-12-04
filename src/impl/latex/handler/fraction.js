/*!
 * 分数函数处理器
 */

// 处理函数接口
export default function (info, processedStack, unprocessedStack) {
  var numerator = unprocessedStack.shift(), // 分子
    denominator = unprocessedStack.shift(); // 分母

  if (numerator === undefined || denominator === undefined) {
    throw new Error('Frac: Syntax Error');
  }

  info.operand = [numerator, denominator];

  delete info.handler;

  return info;
}
