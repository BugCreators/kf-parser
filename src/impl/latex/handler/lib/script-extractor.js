/*!
 * 通用上下标提取器
 */

export default {
  exec(stack) {
    // 提取上下标
    const result = extractScript(stack);
    const expr = stack.shift();

    if (expr?.name?.includes('script')) {
      throw new Error('Script: syntax error!');
    }

    result.expr = expr || null;

    return result;
  },
};

function extractScript(stack) {
  const scriptGroup = extract(stack);
  const result = { superscript: null, subscript: null };
  if (!scriptGroup) {
    return result;
  }

  const nextGroup = extract(stack);
  result[scriptGroup.type] = scriptGroup.value || null;

  if (nextGroup) {
    if (nextGroup.type === scriptGroup.type) {
      throw new Error('Script: syntax error!');
    }

    result[nextGroup.type] = nextGroup.value || null;
  }

  return result;
}

function extract(stack) {
  const forward = stack.shift();

  if (!forward) {
    return null;
  }

  if (forward.name === 'subscript' || forward.name === 'superscript') {
    return {
      type: forward.name,
      value: stack.shift(),
    };
  }

  stack.unshift(forward);

  return null;
}
