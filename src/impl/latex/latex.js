import { Parser } from '../../parser.js';
import LatexUtils from './base/latex-utils.js';
import PRE_HANDLER from './define/pre.js';
import serialization from './serialization.js';
import OP_DEFINE from './define/operator.js';
import REVERSE_DEFINE from './define/reverse.js';
import SPECIAL_LIST from './define/special.js';
import Utils from './base/utils.js';
/**
 * Kity Formula Latex解析器实现
 */

// data
const leftChar = '\ufff8';
const rightChar = '\ufffc';
const clearCharPattern = new RegExp(`${leftChar}|${rightChar}`, 'g');
const leftCharPattern = new RegExp(leftChar, 'g');
const rightCharPattern = new RegExp(rightChar, 'g');

Parser.register(
  'latex',
  Parser.implement({
    parse(data) {
      let units = this.split(this.format(data));

      units = this.parseToGroup(units);

      units = this.parseToStruct(units);

      return this.generateTree(units);
    },

    serialization(tree, options) {
      return serialization(tree, options);
    },

    expand({ parse, pre, reverse }) {
      for (const [key, handler] of Object.entries(parse ?? {})) {
        OP_DEFINE[key.replace(/\\/g, '')] = handler;
      }

      for (const [key, handler] of Object.entries(reverse ?? {})) {
        REVERSE_DEFINE[key.replace(/\\/g, '')] = handler;
      }

      // 预处理
      for (const [key, handler] of Object.entries(pre ?? {})) {
        PRE_HANDLER[key.replace(/\\/g, '')] = handler;
      }
    },

    // 格式化输入数据
    format(input) {
      // 清理多余的空格
      input = clearEmpty(input);

      // 处理输入的“{”和“}”
      input = input
        .replace(clearCharPattern, '')
        .replace(/\\{/gi, leftChar)
        .replace(/\\}/gi, rightChar);

      // 预处理器处理
      for (const key of Object.keys(PRE_HANDLER)) {
        input = PRE_HANDLER[key](input);
      }

      return input;
    },

    split(data) {
      const units = [];
      const pattern = /(?:\\[^a-z]\s*)|(?:\\[a-z]+\s*)|(?:[{}]\s*)|(?:[^\\{}]\s*)/gi;
      for (const [match] of data.trim().matchAll(pattern)) {
        const unit = match.trim();
        if (unit) {
          units.push(unit);
        }
      }

      return units;
    },

    /**
     * 根据解析出来的语法单元生成树
     * @param units 单元
     * @return 生成的树对象
     */
    generateTree(units) {
      let tree = [];
      let currentUnit;

      // 递归处理
      while ((currentUnit = units.shift())) {
        if (Array.isArray(currentUnit)) {
          tree.push(this.generateTree(currentUnit));
        } else {
          tree.push(currentUnit);
        }
      }

      tree = LatexUtils.toRPNExpression(tree);

      return LatexUtils.generateTree(tree);
    },

    parseToGroup(units) {
      let group = [];
      const groupStack = [group];
      let groupCount = 0;
      let bracketsCount = 0;

      for (let i = 0; i < units.length; i++) {
        switch (units[i]) {
          case '{':
            groupCount++;
            groupStack.push(group);
            group.push([]);
            group = group[group.length - 1];
            break;

          case '}':
            groupCount--;
            group = groupStack.pop();
            break;

          // left-right分组
          case '\\left':
            bracketsCount++;
            groupStack.push(group);
            // 进入两层
            group.push([[]]);
            group = group[group.length - 1][0];
            group.type = 'brackets';
            // 读取左括号
            i++;
            group.leftBrackets = units[i]
              .replace(leftCharPattern, '{')
              .replace(rightCharPattern, '}');
            break;

          case '\\right':
            bracketsCount--;
            // 读取右括号
            i++;
            group.rightBrackets = units[i]
              .replace(leftCharPattern, '{')
              .replace(rightCharPattern, '}');
            group = groupStack.pop();
            break;

          default:
            group.push(units[i].replace(leftCharPattern, '\\{').replace(rightCharPattern, '\\}'));
            break;
        }
      }

      if (groupCount !== 0) {
        throw new Error('Group Error!');
      }

      if (bracketsCount !== 0) {
        throw new Error('Brackets Error!');
      }

      return groupStack[0];
    },

    parseToStruct(units) {
      const structs = [];

      for (const unit of units) {
        if (Array.isArray(unit)) {
          if (unit.type === 'brackets') {
            // 处理自动调整大小的括号组
            // 获取括号组定义
            structs.push(Utils.getBracketsDefine(unit.leftBrackets, unit.rightBrackets));
            // 处理内部表达式
            structs.push(this.parseToStruct(unit));
          } else {
            // 普通组
            structs.push(this.parseToStruct(unit));
          }
        } else {
          structs.push(parseStruct(unit));
        }
      }

      return structs;
    },
  }),
);

/**
 * 把序列化的字符串表示法转化为中间格式的结构化表示
 */
function parseStruct(str) {
  // 特殊控制字符优先处理
  if (isSpecialCharacter(str)) {
    return str.substring(1);
  }

  switch (Utils.getLatexType(str)) {
    case 'operator':
      return Utils.getDefine(str);

    case 'function':
      return Utils.getFuncDefine(str);

    default:
      // text
      return transformSpecialCharacters(str);
  }
}

// 转换特殊的文本字符
function transformSpecialCharacters(char) {
  if (char.startsWith('\\')) {
    return `${char}\\`;
  }

  return char;
}

function isSpecialCharacter(char) {
  if (char.startsWith('\\')) {
    return !!SPECIAL_LIST[char.substring(1)];
  }

  return false;
}

function clearEmpty(data) {
  return data.replace(/\\\s+/, '').replace(/\s*([^a-z0-9\s])\s*/gi, (_match, symbol) => symbol);
}
