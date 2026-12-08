import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { execPath } from 'node:process';
import { test } from 'node:test';

test('parses and assembles without APIs introduced after Chromium 86', () => {
  const entry = new URL('../src/index.js', import.meta.url).href;
  const script = `
    import assert from 'node:assert/strict';

    delete Object.hasOwn;
    delete Array.prototype.at;
    delete String.prototype.at;

    const { Parser, Assembly } = await import(${JSON.stringify(entry)});
    const parser = Parser.use('latex');
    const slash = String.fromCharCode(92);
    const data = parser.parse(slash + 'left(' + slash + 'frac{1}{2}' + slash + 'right)');
    assert.equal(data.tree.operand[0].name, 'brackets');

    class Expression {
      constructor(...operands) { this.operands = operands; }
      setAttr(attributes) { this.attributes = attributes; }
    }
    const renderer = Object.fromEntries(
      ['Combination', 'Fraction', 'Brackets', 'Text', 'Empty'].map(name => [name + 'Expression', Expression]),
    );
    let expression;
    const assembly = new Assembly({ appendExpression(value) { expression = value; } }, renderer);
    const result = assembly.generateBy(data);
    assert.ok(expression instanceof Expression);
    assert.equal(result.parsedTree, data.tree);

    const selected = { tree: {
      name: 'combination', operand: ['\\uF155', 'x', '\\uF155'],
      attr: { id: 'root', 'data-root': true },
    } };
    const selection = assembly.generateBy(selected);
    assert.deepEqual(selection.select, { startOffset: 0, endOffset: 1, groupId: 'root' });
    assert.deepEqual(selected.tree.operand, ['x']);
    assert.equal(parser.serialization(selected.tree), 'x');
  `;
  const result = spawnSync(execPath, ['--input-type=module', '--eval', script], {
    encoding: 'utf8',
    timeout: 10000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
