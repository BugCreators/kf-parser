import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Parser, ParserInterface, Assembly } from '../src/index.js';

const fixtures = JSON.parse(
  await readFile(new URL('./fixtures/legacy-parser.json', import.meta.url), 'utf8'),
);

function addAttributes(tree, root = true) {
  if (!tree || typeof tree !== 'object') return;
  tree.attr ??= {};
  if (root) tree.attr['data-root'] = true;
  tree.operand?.forEach((child) => addAttributes(child, false));
}

for (const fixture of fixtures) {
  test(`preserves legacy parsing and serialization: ${JSON.stringify(fixture.input)}`, () => {
    const parser = Parser.use('latex');
    if (fixture.error) {
      assert.throws(() => parser.parse(fixture.input), { message: fixture.error });
      return;
    }
    const { tree } = parser.parse(fixture.input);
    assert.deepEqual(JSON.parse(JSON.stringify(tree)), fixture.tree);
    addAttributes(tree);
    if (fixture.serializationError) {
      assert.throws(() => parser.serialization(tree), { message: fixture.serializationError });
      return;
    }
    assert.equal(parser.serialization(tree), fixture.serialized);
  });
}

test('merges global and instance configuration without leaking instance options', () => {
  Parser.config('fontsize', 30);
  const parser = Parser.use('latex');
  parser.config({ fontsize: 42, color: 'red' });
  assert.deepEqual(parser.parse('a').config, { fontsize: 42, color: 'red' });
  assert.deepEqual(Parser.use('latex').parse('a').config, { fontsize: 30 });
});

test('supports editor parser extensions and custom serialization', () => {
  const parser = Parser.use('latex');
  parser.expand({
    parse: {
      overline: {
        name: 'overline',
        sign: false,
        handler(info, _processed, unprocessed) {
          return { name: info.name, operand: [unprocessed.shift()] };
        },
      },
    },
    reverse: { overline: (operands) => `\\overline${operands[0]}` },
  });
  const { tree } = parser.parse('\\overline{x}');
  addAttributes(tree);
  assert.equal(parser.serialization(tree), '\\overline{x}');
});

test('retains parser registration, interfaces, and unknown parser errors', () => {
  assert.throws(() => Parser.use('missing'), /unknown parser type/);
  assert.throws(() => new ParserInterface().parse(), /Abstract function/);
  const Implementation = Parser.implement({ parse: (input) => input.toUpperCase() });
  Parser.register('plain', Implementation);
  assert.equal(Parser.use('plain').parse('abc').tree, 'ABC');
});

test('initializes parser extensions with isolated configuration and inherited interface methods', () => {
  const definition = {
    constructor() {
      this.set({ prefix: 'formula:' });
    },
    parse(input) {
      return this.conf.prefix + input;
    },
  };
  const Implementation = Parser.implement(definition);
  Parser.register('configured', Implementation);
  const first = Parser.use('configured');
  const second = Parser.use('configured');
  assert.ok(first.impl instanceof ParserInterface);
  assert.ok(first.impl instanceof Implementation);
  assert.equal(Object.hasOwn(definition, 'constructor'), false);
  first.set({ prefix: 'changed:' });
  assert.equal(first.parse('x').tree, 'changed:x');
  assert.equal(second.parse('x').tree, 'formula:x');
});

test('supports callable interfaces and class-based registered parsers', () => {
  const legacyInstance = {};
  ParserInterface.call(legacyInstance);
  assert.deepEqual(legacyInstance.conf, {});

  class ClassParser extends ParserInterface {
    parse(input) {
      return { name: 'text', operand: [input] };
    }
  }
  Parser.register('class-parser', ClassParser);
  const parser = Parser.use('class-parser');
  assert.ok(parser.impl instanceof ParserInterface);
  assert.deepEqual(parser.parse('x').tree, { name: 'text', operand: ['x'] });
});

test('keeps custom serialization handlers bound to the syntax node', () => {
  const parser = Parser.use('latex');
  const node = { name: 'context-probe', operand: ['x'], attr: { prefix: 'node:' } };
  const options = { suffix: ':options' };
  parser.expand({
    reverse: {
      'context-probe'(operands, receivedOptions) {
        assert.equal(this, node);
        assert.equal(receivedOptions, options);
        return this.attr.prefix + operands[0] + receivedOptions.suffix;
      },
    },
  });
  assert.equal(parser.serialization(node, options), 'node:x:options');
});

test('assembles class-based renderers and preserves array-like configuration arguments', () => {
  const previous = globalThis.kf;
  class Expression {
    constructor(...operands) {
      this.operands = operands;
    }
    setAttr(attributes) {
      this.attributes = attributes;
    }
    setColor(color) {
      this.color = color;
    }
  }
  globalThis.kf = {
    CombinationExpression: Expression,
    TextExpression: Expression,
    EmptyExpression: Expression,
  };
  try {
    let expression;
    const data = {
      tree: {
        name: 'combination',
        operand: ['x', null],
        attr: { id: 'class-root', 'data-root': true },
        callFn: { setColor: { 0: 'blue', length: 1 } },
      },
    };
    const result = new Assembly({
      appendExpression(value) {
        expression = value;
      },
    }).generateBy(data);
    assert.ok(expression instanceof Expression);
    assert.ok(expression.operands.every((operand) => operand instanceof Expression));
    assert.equal(expression.color, 'blue');
    assert.deepEqual(expression.attributes, data.tree.attr);
    assert.deepEqual(data.tree.operand, ['x', null]);
    assert.equal(result.mapping.root.objGroup, expression);
    assert.equal(result.mapping.root.strGroup, data.tree);
  } finally {
    if (previous === undefined) delete globalThis.kf;
    else globalThis.kf = previous;
  }
});

test('assembles and consumes cursor markers while preserving editor selection mappings', () => {
  const previous = globalThis.kf;
  function Expression(...operands) {
    this.operands = operands;
  }
  Expression.prototype.setAttr = function (attributes) {
    this.attributes = attributes;
  };
  Expression.prototype.setColor = function (color) {
    this.color = color;
  };
  globalThis.kf = {
    CombinationExpression: Expression,
    TextExpression: Expression,
    EmptyExpression: Expression,
  };
  try {
    const appended = [];
    let cleared = 0;
    const assembly = new Assembly({
      appendExpression: (expression) => appended.push(expression),
      clearExpressions: () => {
        cleared++;
      },
    });
    const data = {
      tree: {
        name: 'combination',
        operand: ['\uF155', 'x', '\uF155', null],
        attr: { id: 'root', 'data-root': true },
        callFn: { setColor: ['red'] },
      },
    };
    const result = assembly.regenerateBy(data);
    assert.equal(cleared, 1);
    assert.equal(appended[0].color, 'red');
    assert.equal(appended[0].operands.length, 2);
    assert.deepEqual(result.select, { startOffset: 0, endOffset: 1, groupId: 'root' });
    assert.equal(result.mapping.root.objGroup, appended[0]);
    assert.equal(result.mapping.root.strGroup, data.tree);
    assert.deepEqual(data.tree.operand, ['x', null]);
    assert.equal(result.tree.func, appended[0]);
  } finally {
    if (previous === undefined) delete globalThis.kf;
    else globalThis.kf = previous;
  }
});
