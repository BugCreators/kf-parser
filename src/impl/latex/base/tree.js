import mergeHandler from '../handler/combination.js';
/**
 * 从单元组构建树
 */

function generateTree(units) {
  let currentUnit;
  const tree = [];

  for (let i = 0; i < units.length; i++) {
    if (Array.isArray(units[i])) {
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
