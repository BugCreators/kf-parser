/*!
 * 罗马处理
 */

export default function (info, processedStack, unprocessedStack) {
  let chars = unprocessedStack.shift();

  if (typeof chars === 'object' && chars.name === 'combination') {
    chars = chars.operand.join('');
  }

  info.name = 'text';
  info.attr = {
    _reverse: 'mathrm',
  };
  info.callFn = {
    setFamily: ['KF AMS ROMAN'],
  };
  info.operand = [chars];

  delete info.handler;

  return info;
}
