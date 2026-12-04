import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Parser, Assembly } from '../src/index.js';

// Snapshots come from the browser release identified by SHA-256 in the fixture.
const fixture = JSON.parse(
  await readFile(new URL('./fixtures/browser-parser.json', import.meta.url), 'utf8'),
);

function addAttributes(tree, root = true) {
  if (!tree || typeof tree !== 'object') return;
  tree.attr ??= {};
  if (root) tree.attr['data-root'] = true;
  tree.operand?.forEach((child) => addAttributes(child, false));
}

for (const entry of fixture.cases) {
  test('matches browser release: ' + entry.input, () => {
    const parser = Parser.use('latex');
    if (entry.error) {
      assert.throws(() => parser.parse(entry.input), { message: entry.error });
      return;
    }
    const { tree } = parser.parse(entry.input);
    assert.deepEqual(
      JSON.parse(
        JSON.stringify(tree, (_key, value) => (typeof value === 'function' ? '<function>' : value)),
      ),
      entry.tree,
    );
    addAttributes(tree);
    if (entry.serializationError) {
      assert.throws(() => parser.serialization(tree), { message: entry.serializationError });
    } else {
      assert.equal(parser.serialization(tree), entry.serialized);
    }
  });
}

test('assembles nested integrals as expressions and applies integral multiplicity', () => {
  const previous = globalThis.kf;
  const renderer = {};
  for (const name of [
    'Combination',
    'Fraction',
    'Function',
    'Integration',
    'Summation',
    'Superscript',
    'Subscript',
    'Script',
    'Text',
    'Empty',
  ]) {
    function Expression(...operands) {
      this.name = name;
      this.operands = operands;
    }
    Expression.prototype.setType = function (type) {
      this.type = type;
    };
    renderer[name + 'Expression'] = Expression;
  }
  globalThis.kf = renderer;
  try {
    for (const entry of fixture.cases.filter((item) => !item.error && !item.serializationError)) {
      let appended;
      const formula = {
        appendExpression(expression) {
          appended = expression;
        },
        clearExpressions() {},
      };
      new Assembly(formula).regenerateBy(Parser.use('latex').parse(entry.input));
      const integrals = [];
      function collect(expression) {
        if (!expression || typeof expression !== 'object') return;
        if (expression.name === 'Integration') integrals.push(expression);
        expression.operands?.forEach(collect);
      }
      collect(appended);
      assert.ok(integrals.length > 0, entry.input);
      for (const integral of integrals) {
        assert.equal(integral.operands.length, 3, entry.input);
        assert.ok([1, 2, 3].includes(integral.type), entry.input);
      }
    }
  } finally {
    if (previous === undefined) delete globalThis.kf;
    else globalThis.kf = previous;
  }
});
