import mergeHandler from './combination.js';
/*!
 * 方根函数处理器
 */

// 处理函数接口
export default function (info, processedStack, unprocessedStack) {
  let exponent = unprocessedStack.shift();
  let unit;
  let radicand;

  if (exponent === '[') {
    exponent = [];

    while ((unit = unprocessedStack.shift())) {
      if (unit === ']') {
        break;
      }

      exponent.push(unit);
    }

    exponent = exponent.length ? mergeHandler(exponent) : null;
    radicand = unprocessedStack.shift();
  } else {
    radicand = exponent;
    exponent = null;
  }

  info.operand = [radicand, exponent];

  delete info.handler;

  return info;
}
