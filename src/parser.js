/*!
 * Kity Formula 公式表示法 Parser 接口
 */

const configuration = {};
const implementations = {};

function extend(target, ...sources) {
  for (const source of sources) {
    for (const [key, value] of Object.entries(source ?? {})) {
      target[key] = value;
    }
  }
}

function setData(container, key, value) {
  if (typeof key === 'string') {
    container[key] = value;
  } else if (typeof key === 'object') {
    extend(container, key);
  } else {
    throw new Error('invalid option');
  }
}

const Parser = {
  use(type) {
    if (!implementations[type]) {
      throw new Error('unknown parser type');
    }
    return this.proxy(implementations[type]);
  },

  config(key, value) {
    setData(configuration, key, value);
    return this;
  },

  register(type, parserImpl) {
    implementations[type.toLowerCase()] = parserImpl;
    return this;
  },

  implement(parser) {
    const initialize = parser.constructor || function () {};

    // 扩展构造器通过 call 初始化实例，保留原有函数构造器协议。
    function Implementation() {
      ParserInterface.call(this);
      initialize.call(this);
    }

    Implementation.prototype = Object.create(ParserInterface.prototype);
    delete parser.constructor;
    extend(Implementation.prototype, parser);
    return Implementation;
  },

  proxy(parserImpl) {
    return new ParserProxy(parserImpl);
  },
};

class ParserProxy {
  constructor(ParserImpl) {
    this.impl = new ParserImpl();
    this.conf = {};
  }

  config(key, value) {
    setData(this.conf, key, value);
  }

  set(key, value) {
    this.impl.set(key, value);
  }

  parse(data) {
    const result = { config: {}, tree: this.impl.parse(data) };
    extend(result.config, configuration, this.conf);
    return result;
  }

  serialization(tree, options) {
    return this.impl.serialization(tree, options);
  }

  expand(options) {
    this.impl.expand(options);
  }
}

// 保持可调用，兼容外部解析器使用 ParserInterface.call(this) 的继承方式。
function ParserInterface() {
  this.conf = {};
}

Object.assign(ParserInterface.prototype, {
  set(key, value) {
    extend(this.conf, key, value);
  },

  parse() {
    throw new Error('Abstract function');
  },
});

export { Parser, ParserInterface };
export default { Parser, ParserInterface };
