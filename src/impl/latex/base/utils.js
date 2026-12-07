import OPERATOR_LIST from '../define/operator.js';
import FUNCTION_LIST from '../define/func.js';
import FUNCTION_HANDLER from '../handler/func.js';
/**
 * 通用工具包
 */

const Utils = {
  // 根据输入的latex字符串， 检测出该字符串所对应的kf的类型
  getLatexType(str) {
    str = str.replace(/^\\/, '');

    // 操作符
    if (OPERATOR_LIST[str]) {
      return 'operator';
    }

    if (FUNCTION_LIST[str]) {
      return 'function';
    }

    return 'text';
  },

  getDefine(str) {
    return { ...OPERATOR_LIST[str.replace('\\', '')] };
  },

  getFuncDefine(str) {
    return {
      name: 'function',
      params: str.replace(/^\\/, ''),
      handler: FUNCTION_HANDLER,
    };
  },

  getBracketsDefine(leftBrackets, rightBrackets) {
    return { params: [leftBrackets, rightBrackets], ...OPERATOR_LIST.brackets };
  },
};

export default Utils;
