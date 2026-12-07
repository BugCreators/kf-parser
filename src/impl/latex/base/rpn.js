function rpn(units) {
  const signStack = [];
  let currentUnit;

  // 先处理函数
  units = processFunction(units);

  while ((currentUnit = units.shift())) {
    // 移除brackets中外层包裹的combination节点
    if (
      currentUnit.name === 'combination' &&
      currentUnit.operand.length === 1 &&
      currentUnit.operand[0].name === 'brackets'
    ) {
      currentUnit = currentUnit.operand[0];
    }

    if (Array.isArray(currentUnit)) {
      signStack.push(rpn(currentUnit));

      continue;
    }

    signStack.push(currentUnit);
  }

  // 要处理brackets被附加的包裹元素
  return signStack;
}

/**
 * “latex函数”处理器
 * @param units 单元组
 * @returns {Array} 处理过后的单元组
 */
function processFunction(units) {
  const processed = [];
  let currentUnit;

  while ((currentUnit = units.pop()) !== undefined) {
    if (
      currentUnit &&
      typeof currentUnit === 'object' &&
      (currentUnit.sign === false || currentUnit.name === 'function')
    ) {
      // 预先处理不可作为独立符号的函数
      const expression = currentUnit.handler(currentUnit, [], processed.reverse());
      processed.unshift(expression);
      processed.reverse();
    } else {
      processed.push(currentUnit);
    }
  }

  return processed.reverse();
}

export default rpn;
