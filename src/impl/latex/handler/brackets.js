import BRACKETS_TYPE from '../define/brackets.js';
/*!
 * 括号处理器
 */

export default function (info, processedStack, unprocessedStack) {
  // 括号验证
  for (const bracket of info.params) {
    if (!(bracket in BRACKETS_TYPE)) {
      throw new Error('Brackets: invalid params');
    }
  }

  info.operand = info.params;
  info.params[2] = unprocessedStack.shift();

  delete info.handler;
  delete info.params;

  return info;
}
