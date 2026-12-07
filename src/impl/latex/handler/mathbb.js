/*!
 * 双线处理
 */

export default function (info, processedStack, unprocessedStack) {
  let chars = unprocessedStack.shift();

  if (typeof chars === 'object' && chars.name === 'combination') {
    chars = chars.operand.join('');
  }

  info.name = 'text';
  info.attr = {
    _reverse: 'mathbb',
  };
  info.callFn = {
    setFamily: ['KF AMS BB'],
  };
  info.operand = [chars];

  delete info.handler;

  return info;
}
