import ScriptExtractor from './lib/script-extractor.js';
import TYPE from '../define/type.js';
/*!
 * 求和函数处理器
 */

export default function (info, processedStack, unprocessedStack) {
  var params = ScriptExtractor.exec(unprocessedStack);

  if (
    params.expr &&
    params.expr.type === TYPE.FN &&
    params.expr.handler &&
    params.expr.name === 'integration'
  ) {
    params.expr = params.expr.handler(params.expr, processedStack, [unprocessedStack.shift()]);
  }

  info.operand = [params.expr, params.superscript, params.subscript];

  delete info.handler;

  return info;
}
