import ScriptExtractor from './lib/script-extractor.js';
/*!
 * 积分函数处理器
 */

export default function (info, processedStack, unprocessedStack) {
  var count = unprocessedStack.shift(),
    params = ScriptExtractor.exec(unprocessedStack);

  info.operand = [params.expr, params.superscript, params.subscript];
  // 参数配置调用
  info.callFn = {
    setType: [count | 0],
  };

  delete info.handler;

  return info;
}
