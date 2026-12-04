/*!
 * 逆解析处理函数: superscript
 */

/**
 * operands中元素对照表
 * 0: 表达式
 * 1: 上标
 */
export default function (operands) {
  return operands[0] + '^' + operands[1];
}
