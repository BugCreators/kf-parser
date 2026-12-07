/*!
 * 分数函数处理器
 */

// 处理函数接口
export default function (info, processedStack, unprocessedStack) {
  let numerator = unprocessedStack.shift(); // 分子
  let denominator = unprocessedStack.shift(); // 分母

  if (numerator === undefined || denominator === undefined) {
    throw new Error('Frac: Syntax Error');
  }

  // Ungrouped integrals still carry a handler when extracted as an operand.
  if (numerator.handler && numerator.name === 'integration') {
    numerator = numerator.handler(numerator, processedStack, [denominator]);
    denominator = unprocessedStack.shift();
  } else if (denominator.handler && denominator.name === 'integration') {
    denominator = denominator.handler(denominator, processedStack, [unprocessedStack.shift()]);
  }

  info.operand = [numerator, denominator];

  delete info.handler;

  return info;
}
