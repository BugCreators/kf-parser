import ScriptExtractor from './lib/script-extractor.js';
/*!
 * 求和函数处理器
 */

export default function (info, processedStack, unprocessedStack) {
  var params = ScriptExtractor.exec(unprocessedStack);

  info.operand = [params.expr, params.superscript, params.subscript];

  delete info.handler;

  return info;
}
