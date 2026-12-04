import ScriptExtractor from './lib/script-extractor.js';
import TYPE from '../define/type.js';
/*!
 * 积分函数处理器
 */

export default function (info, processedStack, unprocessedStack) {
  var count = unprocessedStack.shift(),
    params = ScriptExtractor.exec(unprocessedStack);

  if (
    params.expr &&
    params.expr.type === TYPE.FN &&
    params.expr.handler &&
    params.expr.name === 'integration'
  ) {
    params.expr = params.expr.handler(params.expr, processedStack, [unprocessedStack.shift()]);
  }

  info.operand = [params.expr, params.superscript, params.subscript];
  // 参数配置调用
  info.callFn = {
    setType: [count | 0],
  };

  delete info.handler;

  return info;
}
