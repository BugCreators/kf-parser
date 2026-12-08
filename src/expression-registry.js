/** Shared constructor lookup for built-in and application-defined expressions. */
export class ExpressionRegistry {
  constructor(renderer = {}) {
    this.constructors = new Map();
    for (const [name, Constructor] of Object.entries(renderer)) {
      if (name.endsWith('Expression') && typeof Constructor === 'function') {
        this.register(name, Constructor);
      }
    }
  }

  register(name, Constructor) {
    if (
      typeof name !== 'string' ||
      !name.endsWith('Expression') ||
      typeof Constructor !== 'function'
    ) {
      throw new TypeError('An expression requires a constructor and a name ending in Expression.');
    }
    if (this.has(name) && this.get(name) !== Constructor) {
      throw new Error('Expression already registered: ' + name);
    }
    this.constructors.set(name, Constructor);
    return this;
  }

  has(name) {
    return this.constructors.has(name);
  }

  get(name) {
    return this.constructors.get(name);
  }
}
