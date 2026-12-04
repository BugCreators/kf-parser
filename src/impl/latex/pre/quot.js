/**
 * “双引号”预处理器
 */

export default function (input) {
  return input.replace(/``/g, '\u201c');
}
