/*!
 * 逆解析处理函数: integration
 */

/**
 * operands中元素对照表
 * 0: 表达式
 * 1: 上标
 * 2: 下标
 */
export default function (operands) {
  const [expression, superscript, subscript] = operands;
  let result = ['\\int '];

  // 修正多重积分的序列化
  if (this.callFn?.setType) {
    result = ['\\'];
    const count = this.callFn.setType;
    for (let i = 0; i < count; i++) {
      result.push('i');
    }
    result.push('nt ');
  }

  // 上标
  if (superscript) {
    result.push(`^${superscript}`);
  }

  // 下标
  if (subscript) {
    result.push(`_${subscript}`);
  }

  if (expression) {
    result.push(` ${expression}`);
  }

  return result.join('');
}
