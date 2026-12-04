import mergeHandler from '../handler/combination.js';
import Utils from './utils.js';
/**
 * 从单元组构建树
 */

function generateTree(units) {
  var currentUnit = null,
    tree = [];

  for (var i = 0, len = units.length; i < len; i++) {
    if (Utils.isArray(units[i])) {
      units[i] = generateTree(units[i]);
    }
  }

  while ((currentUnit = units.shift())) {
    if (typeof currentUnit === 'object' && currentUnit.handler) {
      // 后操作数
      tree.push(currentUnit.handler(currentUnit, tree, units));
    } else {
      tree.push(currentUnit);
    }
  }

  return mergeHandler(tree);
}

export default generateTree;
