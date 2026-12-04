/*!
 * 逆解析处理函数: mathcal
 */

export default function (operands) {
  return '\\mathrm{' + operands[0] + '}';
}
