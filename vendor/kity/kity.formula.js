/*! Kity 2.0.4 | Copyright (c) 2014, FEX @ Baidu Inc.
All rights reserved.

Redistribution and use of this software in source and binary forms, with or
without modification, are permitted provided that the following conditions
are met:

Redistributions of source code must retain the above copyright notice, this
list of conditions and the following disclaimer.

Redistributions in binary form must reproduce the above copyright notice,
this list of conditions and the following disclaimer in the documentation
and/or other materials provided with the distribution.

Neither the name of Baidu Inc. nor the names of its contributors may be used
to endorse or promote products derived from this software without specific
prior written permission of Baidu Inc.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR
ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.*
 * Kity Animate Easing modified from jQuery Easing
 * Author: techird
 * Changes:
 *     1. make easing functions standalone
 *     2. remove the 'x' parameter

 ============================================================
 * jQuery Easing v1.3 - http://gsgd.co.uk/sandbox/jquery/easing/
 *
 * Open source under the BSD License.
 *
 * Copyright © 2008 George McGinley Smith
 * All rights reserved.
 * https://raw.github.com/danro/jquery-easing/master/LICENSE
 * ========================================================

 *
 * TERMS OF USE - EASING EQUATIONS
 *
 * Open source under the BSD License.
 *
 * Copyright © 2001 Robert Penner
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without modification,
 * are permitted provided that the following conditions are met:
 *
 * Redistributions of source code must retain the above copyright notice, this list of
 * conditions and the following disclaimer.
 * Redistributions in binary form must reproduce the above copyright notice, this list
 * of conditions and the following disclaimer in the documentation and/or other materials
 * provided with the distribution.
 *
 * Neither the name of the author nor the names of contributors may be used to endorse
 * or promote products derived from this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY
 * EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE
 *  COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
 *  EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE
 *  GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED
 * AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
 *  NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED
 * OF THE POSSIBILITY OF SUCH DAMAGE.
 *
  */
var KityFormula = (function(exports) {
	Object.defineProperties(exports, {
		__esModule: { value: true },
		[Symbol.toStringTag]: { value: "Module" }
	});
	// src/core/utils.js
	var utils = {
		each: function each(obj, iterator, context) {
			if (obj === null) return;
			if (obj.length === +obj.length) {
				for (let i = 0, l = obj.length; i < l; i++) if (iterator.call(context, obj[i], i, obj) === false) return false;
			} else for (const key in obj) if (obj.hasOwnProperty(key)) {
				if (iterator.call(context, obj[key], key, obj) === false) return false;
			}
		},
		extend(t, ...sources) {
			const last = sources[sources.length - 1];
			const notCover = this.isBoolean(last) ? sources.pop() : false;
			for (const x of sources) for (const k in x) if (!notCover || !t.hasOwnProperty(k)) t[k] = x[k];
			return t;
		},
		deepExtend(t, ...sources) {
			const last = sources[sources.length - 1];
			const notCover = this.isBoolean(last) ? sources.pop() : false;
			for (const x of sources) for (const k in x) if (!notCover || !t.hasOwnProperty(k)) {
				if (this.isObject(t[k]) && this.isObject(x[k])) this.deepExtend(t[k], x[k], notCover);
				else t[k] = x[k];
			}
			return t;
		},
		clone: function clone(obj) {
			const cloned = {};
			for (const m in obj) if (obj.hasOwnProperty(m)) cloned[m] = obj[m];
			return cloned;
		},
		copy: function copy(obj) {
			if (typeof obj !== "object") return obj;
			if (typeof obj === "function") return null;
			return JSON.parse(JSON.stringify(obj));
		},
		queryPath(path, obj) {
			const arr = path.split(".");
			let i = 0;
			let tmp = obj;
			const l = arr.length;
			while (i < l) if (arr[i] in tmp) {
				tmp = tmp[arr[i]];
				i++;
				if (i >= l || tmp === void 0) return tmp;
			} else return;
		},
		getValue(value, defaultValue) {
			return value !== void 0 ? value : defaultValue;
		},
		flatten: function flatten(arr) {
			let result = [];
			const length = arr.length;
			let i = 0;
			for (; i < length; i++) if (arr[i] instanceof Array) result = result.concat(utils.flatten(arr[i]));
			else result.push(arr[i]);
			return result;
		},
		paralle: function paralle(v1, v2, op) {
			let Class;
			let index;
			let name;
			let value;
			if (v1 instanceof Array) {
				value = [];
				for (index = 0; index < v1.length; index++) value.push(utils.paralle(v1[index], v2[index], op));
				return value;
			}
			if (v1 instanceof Object) {
				Class = v1.getClass && v1.getClass();
				if (Class && Class.parse) {
					v1 = v1.valueOf();
					v2 = v2.valueOf();
					value = utils.paralle(v1, v2, op);
					value = Class.parse(value);
				} else {
					value = {};
					for (name in v1) if (v1.hasOwnProperty(name) && v2.hasOwnProperty(name)) value[name] = utils.paralle(v1[name], v2[name], op);
				}
				return value;
			}
			if (false === isNaN(parseFloat(v1))) return op(v1, v2);
			return value;
		},
		parallelize: function parallelize(op) {
			return function(v1, v2) {
				return utils.paralle(v1, v2, op);
			};
		}
	};
	utils.each([
		"String",
		"Function",
		"Array",
		"Number",
		"RegExp",
		"Object",
		"Boolean"
	], (v) => {
		utils["is" + v] = function typeCheck(obj) {
			return Object.prototype.toString.apply(obj) == "[object " + v + "]";
		};
	});
	// src/core/class.js
	var contexts = new WeakMap();
	function invoke(instance, owner, name, method, args) {
		const previous = contexts.get(instance);
		contexts.set(instance, {
			owner,
			name
		});
		try {
			return method.apply(instance, args);
		} finally {
			if (previous) contexts.set(instance, previous);
			else contexts.delete(instance);
		}
	}
	function context(instance) {
		const active = contexts.get(instance);
		if (!active) throw new Error("Kity base/mixin calls must run inside a class method");
		return active;
	}
	function tag(method, owner, name) {
		Object.assign(method, {
			__KityMethodClass: owner,
			__KityMethodName: name
		});
		return method;
	}
	function wrap(method, owner, name) {
		const wrapped = function(...args) {
			return invoke(this, owner, name, method, args);
		};
		tag(method, owner, name);
		return tag(wrapped, owner, name);
	}
	function Class() {}
	Class.__KityClassName = "Class";
	Class.prototype.base = function(name, ...args) {
		const { owner } = context(this);
		return owner.__KityBaseClass.prototype[name].apply(this, args);
	};
	Class.prototype.callBase = function(...args) {
		const { owner, name } = context(this);
		return owner.__KityBaseClass.prototype[name].apply(this, args);
	};
	Class.prototype.mixin = function(name, ...args) {
		const { owner } = context(this);
		const mixins = owner.__KityMixins;
		return mixins ? mixins[name].apply(this, args) : this;
	};
	Class.prototype.callMixin = function(...args) {
		const { owner, name } = context(this);
		const mixins = owner.__KityMixins;
		if (!mixins) return this;
		if (name === "constructor") {
			for (const constructor of mixins.constructor) constructor.call(this);
			return this;
		}
		return mixins[name].apply(this, args);
	};
	Class.prototype.pipe = function(fn) {
		if (typeof fn === "function") fn.call(this, this);
		return this;
	};
	Class.prototype.getType = function() {
		return this.__KityClassName;
	};
	Class.prototype.getClass = function() {
		return this.constructor;
	};
	function extendClass(Target, extension) {
		if (extension.__KityClassName) extension = extension.prototype;
		for (const name of Object.keys(extension)) {
			if (name === "constructor" || name.startsWith("__Kity")) continue;
			const member = extension[name];
			Target.prototype[name] = typeof member === "function" ? wrap(member, Target, name) : member;
		}
		return Target;
	}
	function createClass(classname, definition) {
		if (arguments.length === 1) {
			definition = classname;
			classname = "AnonymousClass";
		}
		const Base = definition.base || Class;
		const constructor = Object.prototype.hasOwnProperty.call(definition, "constructor") ? definition.constructor : function(...args) {
			this.callBase(...args);
			this.callMixin(...args);
		};
		const KityClass = function(...args) {
			KityClass.__KityConstructor.apply(this, args);
			this.__KityClassName = classname;
		};
		Object.defineProperty(KityClass, "name", {
			value: classname,
			configurable: true
		});
		KityClass.prototype = Object.create(Base.prototype);
		for (const name of Object.keys(Base.prototype)) if (!name.startsWith("__Kity")) KityClass.prototype[name] = Base.prototype[name];
		KityClass.prototype.constructor = KityClass;
		let activeConstructor = wrap(constructor, KityClass, "constructor");
		Object.defineProperty(KityClass, "__KityConstructor", {
			enumerable: true,
			configurable: true,
			get() {
				return activeConstructor;
			},
			set(method) {
				activeConstructor = wrap(method, KityClass, "constructor");
			}
		});
		Object.assign(KityClass, {
			__KityClassName: classname,
			__KityBaseClass: Base,
			__KityMethodName: "constructor",
			__KityMethodClass: KityClass
		});
		Object.assign(constructor, {
			__KityClassName: classname,
			__KityBaseClass: Base,
			__KityMethodName: "constructor",
			__KityMethodClass: KityClass
		});
		if (Array.isArray(definition.mixins)) {
			const mixins = KityClass.__KityMixins = { constructor: [] };
			for (const Mixin of definition.mixins) for (const name of Object.keys(Mixin.prototype)) {
				if (name.startsWith("__Kity")) continue;
				if (name === "constructor") mixins.constructor.push(Mixin);
				else KityClass.prototype[name] = mixins[name] = Mixin.prototype[name];
			}
		}
		const members = { ...definition };
		delete members.base;
		delete members.mixins;
		delete members.constructor;
		return extendClass(KityClass, members);
	}
	// src/graphic/point.js
	var Point = createClass("Point", {
		constructor(x, y) {
			this.x = x || 0;
			this.y = y || 0;
		},
		offset(dx, dy) {
			if (arguments.length == 1) {
				dy = dx.y;
				dx = dx.x;
			}
			return new Point(this.x + dx, this.y + dy);
		},
		valueOf() {
			return [this.x, this.y];
		},
		toString() {
			return this.valueOf().join(" ");
		},
		spof() {
			return new Point((this.x | 0) + .5, (this.y | 0) + .5);
		},
		round() {
			return new Point(this.x | 0, this.y | 0);
		},
		isOrigin() {
			return this.x === 0 && this.y === 0;
		}
	});
	Point.fromPolar = function(radius, angle, unit) {
		if (unit != "rad") angle = angle / 180 * Math.PI;
		return new Point(radius * Math.cos(angle), radius * Math.sin(angle));
	};
	Point.parse = function(unknown) {
		if (!unknown) return new Point();
		if (unknown instanceof Point) return unknown;
		if (typeof unknown == "string") return Point.parse(unknown.split(/\s*[\s,]\s*/));
		if ("0" in unknown && "1" in unknown) return new Point(unknown[0], unknown[1]);
	};
	// src/graphic/svg.js
	var doc = document;
	var id = 0;
	var svg = {
		createNode(name) {
			const node = doc.createElementNS(svg.ns, name);
			node.id = "kity_" + name + "_" + id++;
			return node;
		},
		defaults: {
			stroke: "none",
			fill: "none"
		},
		xlink: "http://www.w3.org/1999/xlink",
		ns: "http://www.w3.org/2000/svg"
	};
	// src/graphic/box.js
	var Box = createClass("Box", {
		constructor(x, y, width, height) {
			const box = arguments[0];
			if (box && typeof box === "object") {
				x = box.x;
				y = box.y;
				width = box.width;
				height = box.height;
			}
			if (width < 0) x -= width = -width;
			if (height < 0) y -= height = -height;
			this.x = x || 0;
			this.y = y || 0;
			this.width = width || 0;
			this.height = height || 0;
			this.left = this.x;
			this.right = this.x + this.width;
			this.top = this.y;
			this.bottom = this.y + this.height;
			this.cx = this.x + this.width / 2;
			this.cy = this.y + this.height / 2;
		},
		getRangeX() {
			return [this.left, this.right];
		},
		getRangeY() {
			return [this.top, this.bottom];
		},
		merge(another) {
			if (this.isEmpty()) return new Box(another.x, another.y, another.width, another.height);
			const left = Math.min(this.left, another.left), right = Math.max(this.right, another.right), top = Math.min(this.top, another.top), bottom = Math.max(this.bottom, another.bottom);
			return new Box(left, top, right - left, bottom - top);
		},
		intersect(another) {
			if (!(another instanceof Box)) another = new Box(another);
			const left = Math.max(this.left, another.left), right = Math.min(this.right, another.right), top = Math.max(this.top, another.top), bottom = Math.min(this.bottom, another.bottom);
			if (left > right || top > bottom) return new Box();
			return new Box(left, top, right - left, bottom - top);
		},
		expand(top, right, bottom, left) {
			if (arguments.length < 1) return new Box(this);
			if (arguments.length < 2) right = top;
			if (arguments.length < 3) bottom = top;
			if (arguments.length < 4) left = right;
			return new Box(this.left - left, this.top - top, this.width + right + left, this.height + top + bottom);
		},
		valueOf() {
			return [
				this.x,
				this.y,
				this.width,
				this.height
			];
		},
		toString() {
			return this.valueOf().join(" ");
		},
		isEmpty() {
			return !this.width || !this.height;
		}
	});
	Box.parse = function(any) {
		if (typeof any == "string") return Box.parse(any.split(/[\s,]+/).map(parseFloat));
		if (any instanceof Array) return new Box(any[0], any[1], any[2], any[3]);
		if ("x" in any) return new Box(any);
		return null;
	};
	// src/graphic/matrix.js
	var mPattern = /matrix\s*\((.+)\)/i;
	function mergeMatrixData(m2, m1) {
		return {
			a: m1.a * m2.a + m1.c * m2.b,
			b: m1.b * m2.a + m1.d * m2.b,
			c: m1.a * m2.c + m1.c * m2.d,
			d: m1.b * m2.c + m1.d * m2.d,
			e: m1.a * m2.e + m1.c * m2.f + m1.e,
			f: m1.b * m2.e + m1.d * m2.f + m1.f
		};
	}
	function d2r(deg) {
		return deg * Math.PI / 180;
	}
	var Matrix = createClass("Matrix", {
		constructor(...args) {
			if (args.length) this.setMatrix(...args);
			else this.setMatrix(1, 0, 0, 1, 0, 0);
		},
		translate(x, y) {
			this.m = mergeMatrixData(this.m, {
				a: 1,
				c: 0,
				e: x,
				b: 0,
				d: 1,
				f: y
			});
			return this;
		},
		rotate(deg) {
			const rad = d2r(deg);
			const sin = Math.sin(rad), cos = Math.cos(rad);
			this.m = mergeMatrixData(this.m, {
				a: cos,
				c: -sin,
				e: 0,
				b: sin,
				d: cos,
				f: 0
			});
			return this;
		},
		scale(sx, sy) {
			if (sy === void 0) sy = sx;
			this.m = mergeMatrixData(this.m, {
				a: sx,
				c: 0,
				e: 0,
				b: 0,
				d: sy,
				f: 0
			});
			return this;
		},
		skew(degX, degY) {
			if (degY === void 0) degY = degX;
			const tx = Math.tan(d2r(degX)), ty = Math.tan(d2r(degY));
			this.m = mergeMatrixData(this.m, {
				a: 1,
				c: tx,
				e: 0,
				b: ty,
				d: 1,
				f: 0
			});
			return this;
		},
		inverse() {
			const { a, b, c, d, e, f } = this.m;
			const k = a * d - b * c;
			return new Matrix(d / k, -b / k, -c / k, a / k, (c * f - e * d) / k, (b * e - a * f) / k);
		},
		setMatrix(a, b, c, d, e, f) {
			if (arguments.length === 1) this.m = utils.clone(a);
			else this.m = {
				a,
				b,
				c,
				d,
				e,
				f
			};
			return this;
		},
		getMatrix() {
			return utils.clone(this.m);
		},
		getTranslate() {
			const m = this.m;
			return {
				x: m.e / m.a,
				y: m.f / m.d
			};
		},
		mergeMatrix(matrix) {
			return new Matrix(mergeMatrixData(this.m, matrix.m));
		},
		merge(matrix) {
			return this.mergeMatrix(matrix);
		},
		toString() {
			return this.valueOf().join(" ");
		},
		valueOf() {
			const m = this.m;
			return [
				m.a,
				m.b,
				m.c,
				m.d,
				m.e,
				m.f
			];
		},
		equals(matrix) {
			const m1 = this.m, m2 = matrix.m;
			return m1.a == m2.a && m1.b == m2.b && m1.c == m2.c && m1.d == m2.d && m1.e == m2.e && m1.f == m2.f;
		},
		transformPoint(...point) {
			return Matrix.transformPoint(...point, this.m);
		},
		transformBox(box) {
			return Matrix.transformBox(box, this.m);
		},
		clone() {
			return new Matrix(this.m);
		}
	});
	Matrix.parse = function(str) {
		let match;
		const f = parseFloat;
		if (str instanceof Array) return new Matrix({
			a: str[0],
			b: str[1],
			c: str[2],
			d: str[3],
			e: str[4],
			f: str[5]
		});
		if (match = mPattern.exec(str)) {
			let values = match[1].split(",");
			if (values.length != 6) values = match[1].split(" ");
			return new Matrix({
				a: f(values[0]),
				b: f(values[1]),
				c: f(values[2]),
				d: f(values[3]),
				e: f(values[4]),
				f: f(values[5])
			});
		}
		return new Matrix();
	};
	Matrix.transformPoint = function(x, y, m) {
		if (arguments.length === 2) {
			m = y;
			y = x.y;
			x = x.x;
		}
		return new Point(m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f);
	};
	Matrix.transformBox = function(box, matrix) {
		let xMin = Number.MAX_VALUE;
		let xMax = -Number.MAX_VALUE;
		let yMin = Number.MAX_VALUE;
		let yMax = -Number.MAX_VALUE;
		const bps = [
			[box.x, box.y],
			[box.x + box.width, box.y],
			[box.x, box.y + box.height],
			[box.x + box.width, box.y + box.height]
		];
		let bp;
		let rp;
		const rps = [];
		while (bp = bps.pop()) {
			rp = Matrix.transformPoint(bp[0], bp[1], matrix);
			rps.push(rp);
			xMin = Math.min(xMin, rp.x);
			xMax = Math.max(xMax, rp.x);
			yMin = Math.min(yMin, rp.y);
			yMax = Math.max(yMax, rp.y);
		}
		box = new Box({
			x: xMin,
			y: yMin,
			width: xMax - xMin,
			height: yMax - yMin
		});
		utils.extend(box, { closurePoints: rps });
		return box;
	};
	Matrix.getCTM = function(target, refer) {
		let ctm = {
			a: 1,
			b: 0,
			c: 0,
			d: 1,
			e: 0,
			f: 0
		};
		const node = target.shapeNode || target.node;
		refer = refer || "parent";
		function getTransformToElement(target, source) {
			let matrix;
			try {
				matrix = source.getScreenCTM().inverse();
			} catch {
				throw new Error("Can not inverse source element' ctm.");
			}
			return matrix.multiply(target.getScreenCTM());
		}
		switch (refer) {
			case "screen":
				ctm = node.getScreenCTM();
				break;
			case "doc":
			case "paper":
				ctm = node.getCTM();
				break;
			case "view":
			case "top":
				if (target.getPaper()) ctm = node.getTransformToElement !== void 0 ? node.getTransformToElement(target.getPaper().shapeNode) : getTransformToElement(node, target.getPaper().shapeNode);
				break;
			case "parent":
				if (target.node.parentNode) ctm = node.getTransformToElement !== void 0 ? node.getTransformToElement(target.node.parentNode) : getTransformToElement(node, target.node.parentNode);
				break;
			default: if (refer.node) ctm = node.getTransformToElement !== void 0 ? node.getTransformToElement(refer.shapeNode || refer.node) : getTransformToElement(node, refer.shapeNode || refer.node);
		}
		return ctm ? new Matrix(ctm.a, ctm.b, ctm.c, ctm.d, ctm.e, ctm.f) : new Matrix();
	};
	// src/graphic/shapeevent.js
	var shapeevent_default = createClass("ShapeEvent", {
		constructor(event) {
			let target = null;
			if (!utils.isObject(event.target)) {
				this.type = event.type;
				target = event.target;
				if (target.correspondingUseElement) target = target.correspondingUseElement;
				this.originEvent = event;
				this.targetShape = target.shape || target.paper || event.currentTarget && (event.currentTarget.shape || event.currentTarget.paper);
				if (event._kityParam) utils.extend(this, event._kityParam);
			} else utils.extend(this, event);
		},
		preventDefault() {
			const evt = this.originEvent;
			if (!evt) return true;
			if (evt.preventDefault) {
				evt.preventDefault();
				return evt.cancelable;
			} else {
				evt.returnValue = false;
				return true;
			}
		},
		getPosition(refer, touchIndex) {
			if (!this.originEvent) return null;
			const eventClient = this.originEvent.touches ? this.originEvent.touches[touchIndex || 0] : this.originEvent;
			const target = this.targetShape;
			const targetNode = target.shapeNode || target.node;
			const pScreen = new Point(eventClient && eventClient.clientX || 0, eventClient && eventClient.clientY || 0);
			const pTarget = Matrix.transformPoint(pScreen, targetNode.getScreenCTM().inverse());
			return Matrix.getCTM(target, refer || "view").transformPoint(pTarget);
		},
		stopPropagation() {
			const evt = this.originEvent;
			if (!evt) return true;
			if (evt.stopPropagation) evt.stopPropagation();
			else evt.cancelBubble = false;
		}
	});
	// src/graphic/eventhandler.js
	var INNER_HANDLER_CACHE = {};
	var USER_HANDLER_CACHE = {};
	var guid = 0;
	function _addEvent(type, handler, isOnce) {
		isOnce = !!isOnce;
		if (utils.isString(type)) type = type.match(/\S+/g);
		utils.each(type, function(currentType) {
			listen.call(this, this.node, currentType, handler, isOnce);
		}, this);
		return this;
	}
	function _removeEvent(type, handler) {
		var _USER_HANDLER_CACHE$e;
		const eventId = this._EVNET_UID;
		const handlers = (_USER_HANDLER_CACHE$e = USER_HANDLER_CACHE[eventId]) === null || _USER_HANDLER_CACHE$e === void 0 ? void 0 : _USER_HANDLER_CACHE$e[type];
		if (!handlers) return this;
		const remaining = handler === void 0 ? [] : handlers.filter((entry) => entry !== handler && entry.handler !== handler);
		USER_HANDLER_CACHE[eventId][type] = remaining;
		if (!remaining.length) {
			deleteDomEvent(this.node, type, INNER_HANDLER_CACHE[eventId][type]);
			delete USER_HANDLER_CACHE[eventId][type];
			delete INNER_HANDLER_CACHE[eventId][type];
		}
		return this;
	}
	function listen(node, type, handler, isOnce) {
		const eid = this._EVNET_UID, targetObject = this;
		if (!INNER_HANDLER_CACHE[eid]) INNER_HANDLER_CACHE[eid] = {};
		if (!INNER_HANDLER_CACHE[eid][type]) INNER_HANDLER_CACHE[eid][type] = function kityEventHandler(e) {
			e = new shapeevent_default(e || window.event);
			utils.each((USER_HANDLER_CACHE[eid][type] || []).slice(), (entry) => {
				var _USER_HANDLER_CACHE$e2;
				let result;
				if ((_USER_HANDLER_CACHE$e2 = USER_HANDLER_CACHE[eid][type]) === null || _USER_HANDLER_CACHE$e2 === void 0 ? void 0 : _USER_HANDLER_CACHE$e2.includes(entry)) {
					if (entry.once) _removeEvent.call(targetObject, type, entry);
					result = entry.handler.call(targetObject, e);
				}
				return result;
			}, targetObject);
		};
		if (!USER_HANDLER_CACHE[eid]) USER_HANDLER_CACHE[eid] = {};
		if (!USER_HANDLER_CACHE[eid][type]) {
			USER_HANDLER_CACHE[eid][type] = [{
				handler,
				once: isOnce
			}];
			if (!!node && "on" + type in node) bindDomEvent(node, type, INNER_HANDLER_CACHE[eid][type]);
		} else USER_HANDLER_CACHE[eid][type].push({
			handler,
			once: isOnce
		});
	}
	function bindDomEvent(node, type, handler) {
		if (node.addEventListener) node.addEventListener(type, handler, false);
		else node.attachEvent("on" + type, handler);
	}
	function deleteDomEvent(node, type, handler) {
		if (!node) return;
		if (node.removeEventListener) node.removeEventListener(type, handler, false);
		else node.detachEvent(type, handler);
	}
	function sendMessage(messageObj, type, msg) {
		let event = null;
		let handler = null;
		const handlers = INNER_HANDLER_CACHE[messageObj._EVNET_UID];
		if (!handlers) return;
		handler = handlers[type];
		if (!handler) return;
		event = utils.extend({
			type,
			target: messageObj
		}, msg || {});
		handler.call(messageObj, event);
	}
	var eventhandler_default = createClass("EventHandler", {
		constructor() {
			this._EVNET_UID = ++guid;
		},
		addEventListener(type, handler) {
			return _addEvent.call(this, type, handler, false);
		},
		addOnceEventListener(type, handler) {
			return _addEvent.call(this, type, handler, true);
		},
		removeEventListener(type, handler) {
			return _removeEvent.call(this, type, handler);
		},
		on(...args) {
			return this.addEventListener(...args);
		},
		once(...args) {
			return this.addOnceEventListener(...args);
		},
		off(...args) {
			return this.removeEventListener(...args);
		},
		fire(...args) {
			return this.trigger(...args);
		},
		trigger(type, params) {
			sendMessage(this, type, params);
			return this;
		}
	});
	// src/graphic/styled.js
	var ClassList = createClass("ClassList", {
		constructor(node) {
			this._node = node;
			this._list = node.className.toString().split(" ");
		},
		_update() {
			this._node.className = this._list.join(" ");
		},
		add(name) {
			this._list.push(name);
			this._update();
		},
		remove(name) {
			const index = this._list.indexOf(name);
			if (~index) this._list.splice(index, 1);
			this._update();
		},
		contains(name) {
			return !!~this._list.indexOf(name);
		}
	});
	function getClassList(node) {
		if (!node.classList) node.classList = new ClassList(node);
		return node.classList;
	}
	var styled_default = createClass("Styled", {
		addClass(name) {
			getClassList(this.node).add(name);
			return this;
		},
		removeClass(name) {
			getClassList(this.node).remove(name);
			return this;
		},
		hasClass(name) {
			return getClassList(this.node).contains(name);
		},
		setStyle(styles) {
			if (arguments.length == 2) {
				this.node.style[arguments[0]] = arguments[1];
				return this;
			}
			for (const name in styles) if (styles.hasOwnProperty(name)) this.node.style[name] = styles[name];
			return this;
		}
	});
	// src/graphic/shape.js
	var Shape = createClass("Shape", {
		mixins: [
			eventhandler_default,
			styled_default,
			createClass("Data", {
				constructor() {
					this._data = {};
				},
				setData(name, value) {
					this._data[name] = value;
					return this;
				},
				getData(name) {
					return this._data[name];
				},
				removeData(name) {
					delete this._data[name];
					return this;
				}
			})
		],
		constructor: function Shape(tagName) {
			this.node = svg.createNode(tagName);
			this.node.shape = this;
			this.transform = {
				translate: null,
				rotate: null,
				scale: null,
				matrix: null
			};
			this.callMixin();
		},
		getId() {
			return this.node.id;
		},
		setId(id) {
			this.node.id = id;
			return this;
		},
		getNode() {
			return this.node;
		},
		getBoundaryBox() {
			let box;
			try {
				box = this.node.getBBox();
			} catch {
				box = {
					x: this.node.clientLeft,
					y: this.node.clientTop,
					width: this.node.clientWidth,
					height: this.node.clientHeight
				};
			}
			return new Box(box);
		},
		getRenderBox(refer) {
			const box = this.getBoundaryBox();
			return this.getTransform(refer).transformBox(box);
		},
		getWidth() {
			return this.getRenderBox().width;
		},
		getHeight() {
			return this.getRenderBox().height;
		},
		getSize() {
			const box = this.getRenderBox();
			delete box.x;
			delete box.y;
			return box;
		},
		setOpacity(value) {
			this.node.setAttribute("opacity", value);
			return this;
		},
		getOpacity() {
			const opacity = this.node.getAttribute("opacity");
			return opacity ? +opacity : 1;
		},
		setVisible(value) {
			if (value) this.node.removeAttribute("display");
			else this.node.setAttribute("display", "none");
			return this;
		},
		getVisible() {
			this.node.getAttribute("display");
		},
		hasAncestor(node) {
			let parent = this.container;
			while (parent) {
				if (parent === node) return true;
				parent = parent.container;
			}
			return false;
		},
		getTransform(refer) {
			return Matrix.getCTM(this, refer);
		},
		clearTransform() {
			this.node.removeAttribute("transform");
			this.transform = {
				translate: null,
				rotate: null,
				scale: null,
				matrix: null
			};
			this.trigger("shapeupdate", { type: "transform" });
			return this;
		},
		_applyTransform() {
			const t = this.transform, result = [];
			if (t.translate) result.push([
				"translate(",
				t.translate,
				")"
			]);
			if (t.rotate) result.push([
				"rotate(",
				t.rotate,
				")"
			]);
			if (t.scale) result.push([
				"scale(",
				t.scale,
				")"
			]);
			if (t.matrix) result.push([
				"matrix(",
				t.matrix,
				")"
			]);
			this.node.setAttribute("transform", utils.flatten(result).join(" "));
			return this;
		},
		setMatrix(m) {
			this.transform.matrix = m;
			return this._applyTransform();
		},
		setTranslate(...translation) {
			this.transform.translate = translation[0] === null ? null : translation;
			return this._applyTransform();
		},
		setRotate(...rotation) {
			this.transform.rotate = rotation[0] === null ? null : rotation;
			return this._applyTransform();
		},
		setScale(...scale) {
			this.transform.scale = scale[0] === null ? null : scale;
			return this._applyTransform();
		},
		translate(dx, dy) {
			const m = this.transform.matrix || new Matrix();
			if (dy === void 0) dy = 0;
			this.transform.matrix = m.translate(dx, dy);
			return this._applyTransform();
		},
		rotate(deg) {
			const m = this.transform.matrix || new Matrix();
			this.transform.matrix = m.rotate(deg);
			return this._applyTransform();
		},
		scale(sx, sy) {
			const m = this.transform.matrix || new Matrix();
			if (sy === void 0) sy = sx;
			this.transform.matrix = m.scale(sx, sy);
			return this._applyTransform();
		},
		skew(sx, sy) {
			const m = this.transform.matrix || new Matrix();
			if (sy === void 0) sy = sx;
			this.transform.matrix = m.skew(sx, sy);
			return this._applyTransform();
		},
		stroke(pen, width) {
			if (pen && pen.stroke) pen.stroke(this);
			else if (pen) {
				this.node.setAttribute("stroke", pen.toString());
				if (width) this.node.setAttribute("stroke-width", width);
			} else if (pen === null) this.node.removeAttribute("stroe");
			return this;
		},
		fill(brush) {
			if (brush) this.node.setAttribute("fill", brush.toString());
			if (brush === null) this.node.removeAttribute("fill");
			return this;
		},
		setAttr(a, v) {
			const me = this;
			if (utils.isObject(a)) utils.each(a, (val, key) => {
				me.setAttr(key, val);
			});
			if (v === void 0 || v === null || v === "") this.node.removeAttribute(a);
			else this.node.setAttribute(a, v);
			return this;
		},
		getAttr(a) {
			return this.node.getAttribute(a);
		}
	});
	// src/graphic/vector.js
	var Vector = createClass("Vector", {
		base: Point,
		constructor(x, y) {
			this.callBase(x, y);
		},
		square() {
			return this.x * this.x + this.y * this.y;
		},
		length() {
			return Math.sqrt(this.square());
		},
		add(q) {
			return new Vector(this.x + q.x, this.y + q.y);
		},
		minus(q) {
			return new Vector(this.x - q.x, this.y - q.y);
		},
		dot(q) {
			return this.x * q.x + this.y * q.y;
		},
		project(q) {
			return q.multipy(this.dot(q) / q.square());
		},
		normalize(length) {
			if (length === void 0) length = 1;
			return this.multipy(length / this.length());
		},
		multipy(scale) {
			return new Vector(this.x * scale, this.y * scale);
		},
		rotate(angle, unit) {
			if (unit == "rad") angle = angle / Math.PI * 180;
			const p = new Matrix().rotate(angle).transformPoint(this);
			return new Vector(p.x, p.y);
		},
		vertical() {
			return new Vector(this.y, -this.x);
		},
		reverse() {
			return this.multipy(-1);
		},
		getAngle() {
			const length = this.length();
			if (length === 0) return 0;
			const rad = Math.acos(this.x / length);
			return (this.y > 0 ? 1 : -1) * 180 * rad / Math.PI;
		}
	});
	Vector.fromPoints = function(p1, p2) {
		return new Vector(p2.x - p1.x, p2.y - p1.y);
	};
	Vector.fromPolar = function(...args) {
		const p = Point.fromPolar(...args);
		return new Vector(p.x, p.y);
	};
	extendClass(Point, { asVector() {
		return new Vector(this.x, this.y);
	} });
	// src/graphic/geometry.js
	var g = {};
	var pathCommand = /([achlmrqstvz])[\s,]*((-?\d*\.?\d*(?:e[-+]?\d+)?[\s]*,?\s*)+)/gi;
	var pathValues = /(-?\d*\.?\d*(?:e[-+]?\d+)?)\s*,?\s*/gi;
	var paramCounts = {
		a: 7,
		c: 6,
		h: 1,
		l: 2,
		m: 2,
		q: 4,
		s: 4,
		t: 2,
		v: 1,
		z: 0
	};
	function pathClone(path) {
		let i;
		let j;
		let segment;
		let segmentCopy;
		const result = [];
		for (i = 0; i < path.length; i++) {
			segment = path[i];
			result.push(segmentCopy = []);
			for (j = 0; j < segment.length; j++) segmentCopy.push(segment[j]);
		}
		if (path.isUniform) result.isUniform = true;
		if (path.isAbsolute) result.isAbsolute = true;
		if (path.isCurve) result.isCurve = true;
		return result;
	}
	function cacher(f, scope, postprocessor) {
		function repush(array, item) {
			for (let i = 0, ii = array.length; i < ii; i++) if (array[i] === item) return array.push(array.splice(i, 1)[0]);
		}
		function newf(...arg) {
			const args = arg.join("␀"), cache = newf.cache = newf.cache || {}, count = newf.count = newf.count || [];
			if (cache.hasOwnProperty(args)) {
				repush(count, args);
				return postprocessor ? postprocessor(cache[args]) : cache[args];
			}
			if (count.length >= 1e3) delete cache[count.shift()];
			count.push(args);
			cache[args] = f.apply(scope, arg);
			return postprocessor ? postprocessor(cache[args]) : cache[args];
		}
		return newf;
	}
	g.pathToString = function(pathSegment) {
		pathSegment = pathSegment || this;
		if (typeof pathSegment == "string") return pathSegment;
		if (pathSegment instanceof Array) {
			pathSegment = utils.flatten(pathSegment);
			return pathSegment.join(",").replace(/,?([achlmqrstvxz]),?/gi, "$1");
		}
	};
	g.parsePathString = cacher((pathString) => {
		const data = [];
		pathString.replace(pathCommand, (a, b, c) => {
			const params = [];
			let name = b.toLowerCase();
			c.replace(pathValues, (a, b) => {
				if (b) params.push(+b);
			});
			if (name == "m" && params.length > 2) {
				data.push([b].concat(params.splice(0, 2)));
				name = "l";
				b = b == "m" ? "l" : "L";
			}
			if (name == "r") data.push([b].concat(params));
			else while (params.length >= paramCounts[name]) {
				data.push([b].concat(params.splice(0, paramCounts[name])));
				if (!paramCounts[name]) break;
			}
		});
		data.isUniform = true;
		data.toString = g.pathToString;
		return data;
	});
	g.pathToAbsolute = cacher((path) => {
		const pathArray = path.isUniform ? path : g.parsePathString(g.pathToString(path));
		const res = [];
		let x = 0;
		let y = 0;
		let mx = 0;
		let my = 0;
		let start = 0;
		let r;
		let pa;
		let i;
		let j;
		let k;
		let ii;
		let jj;
		let kk;
		if (pathArray[0][0] == "M") {
			x = +pathArray[0][1];
			y = +pathArray[0][2];
			mx = x;
			my = y;
			start++;
			res[0] = [
				"M",
				x,
				y
			];
		}
		for (i = start, ii = pathArray.length; i < ii; i++) {
			res.push(r = []);
			pa = pathArray[i];
			if (pa[0] != pa[0].toUpperCase()) {
				r[0] = pa[0].toUpperCase();
				switch (r[0]) {
					case "A":
						r[1] = pa[1];
						r[2] = pa[2];
						r[3] = pa[3];
						r[4] = pa[4];
						r[5] = pa[5];
						r[6] = +(pa[6] + x);
						r[7] = +(pa[7] + y);
						break;
					case "V":
						r[1] = +pa[1] + y;
						break;
					case "H":
						r[1] = +pa[1] + x;
						break;
					case "M":
						mx = +pa[1] + x;
						my = +pa[2] + y;
						break;
					default: for (j = 1, jj = pa.length; j < jj; j++) r[j] = +pa[j] + (j % 2 ? x : y);
				}
			} else for (k = 0, kk = pa.length; k < kk; k++) r[k] = pa[k];
			switch (r[0]) {
				case "Z":
					x = mx;
					y = my;
					break;
				case "H":
					x = r[1];
					break;
				case "V":
					y = r[1];
					break;
				case "M":
					mx = r[r.length - 2];
					my = r[r.length - 1];
					break;
				default:
					x = r[r.length - 2];
					y = r[r.length - 1];
			}
		}
		res.isUniform = true;
		res.isAbsolute = true;
		res.toString = g.pathToString;
		return res;
	});
	function a2c(x1, y1, rx, ry, angle, laf, sf, x2, y2, recursive) {
		const math = Math;
		const PI = math.PI;
		const abs = Math.abs;
		const _120 = PI * 120 / 180;
		const rad = PI / 180 * (+angle || 0);
		let res = [];
		let xy;
		const rotate = function(x, y, rad) {
			return {
				x: x * math.cos(rad) - y * math.sin(rad),
				y: x * math.sin(rad) + y * math.cos(rad)
			};
		};
		let h;
		let x;
		let y;
		let rx2;
		let ry2;
		let k;
		let cx;
		let cy;
		let f1;
		let f2;
		let df;
		let f2old;
		let x2old;
		let y2old;
		let newres;
		let i;
		let ii;
		if (!recursive) {
			xy = rotate(x1, y1, -rad);
			x1 = xy.x;
			y1 = xy.y;
			xy = rotate(x2, y2, -rad);
			x2 = xy.x;
			y2 = xy.y;
			x = (x1 - x2) / 2;
			y = (y1 - y2) / 2;
			h = x * x / (rx * rx) + y * y / (ry * ry);
			if (h > 1) {
				h = math.sqrt(h);
				rx = h * rx;
				ry = h * ry;
			}
			rx2 = rx * rx;
			ry2 = ry * ry;
			k = (laf == sf ? -1 : 1) * math.sqrt(abs((rx2 * ry2 - rx2 * y * y - ry2 * x * x) / (rx2 * y * y + ry2 * x * x)));
			cx = k * rx * y / ry + (x1 + x2) / 2;
			cy = k * -ry * x / rx + (y1 + y2) / 2;
			f1 = math.asin(((y1 - cy) / ry).toFixed(9));
			f2 = math.asin(((y2 - cy) / ry).toFixed(9));
			f1 = x1 < cx ? PI - f1 : f1;
			f2 = x2 < cx ? PI - f2 : f2;
			if (f1 < 0) f1 = PI * 2 + f1;
			if (f2 < 0) f2 = PI * 2 + f2;
			if (sf && f1 > f2) f1 = f1 - PI * 2;
			if (!sf && f2 > f1) f2 = f2 - PI * 2;
		} else {
			f1 = recursive[0];
			f2 = recursive[1];
			cx = recursive[2];
			cy = recursive[3];
		}
		df = f2 - f1;
		if (abs(df) > _120) {
			f2old = f2;
			x2old = x2;
			y2old = y2;
			f2 = f1 + _120 * (sf && f2 > f1 ? 1 : -1);
			x2 = cx + rx * math.cos(f2);
			y2 = cy + ry * math.sin(f2);
			res = a2c(x2, y2, rx, ry, angle, 0, sf, x2old, y2old, [
				f2,
				f2old,
				cx,
				cy
			]);
		}
		df = f2 - f1;
		const c1 = math.cos(f1);
		const s1 = math.sin(f1);
		const c2 = math.cos(f2);
		const s2 = math.sin(f2);
		const t = math.tan(df / 4);
		const hx = 4 / 3 * rx * t;
		const hy = 4 / 3 * ry * t;
		const m1 = [x1, y1];
		const m2 = [x1 + hx * s1, y1 - hy * c1];
		const m3 = [x2 + hx * s2, y2 - hy * c2];
		const m4 = [x2, y2];
		m2[0] = 2 * m1[0] - m2[0];
		m2[1] = 2 * m1[1] - m2[1];
		if (recursive) return [
			m2,
			m3,
			m4
		].concat(res);
		else {
			res = [
				m2,
				m3,
				m4
			].concat(res).join().split(",");
			newres = [];
			for (i = 0, ii = res.length; i < ii; i++) newres[i] = i % 2 ? rotate(res[i - 1], res[i], rad).y : rotate(res[i], res[i + 1], rad).x;
			return newres;
		}
	}
	function q2c(x1, y1, ax, ay, x2, y2) {
		const _13 = 1 / 3, _23 = 2 / 3;
		return [
			_13 * x1 + _23 * ax,
			_13 * y1 + _23 * ay,
			_13 * x2 + _23 * ax,
			_13 * y2 + _23 * ay,
			x2,
			y2
		];
	}
	g.pathToCurve = cacher((path) => {
		let i;
		let j;
		let command;
		let param;
		let initPoint;
		let currentPoint;
		let endPoint;
		let shouldClose;
		let lastControlPoint;
		let aussumedControlPoint;
		let controlPoint1;
		let controlPoint2;
		const res = [];
		if (!path.isAbsolute) path = g.pathToAbsolute(path);
		for (i = 0; i < path.length; i++) {
			command = path[i][0];
			param = path[i].slice(1);
			if (command == "M") {
				initPoint = lastControlPoint = currentPoint = param;
				res.push(path[i]);
				continue;
			}
			if (command == "Z") {
				shouldClose = true;
				command = "L";
				param = initPoint;
			}
			endPoint = param.slice(param.length - 2);
			if (command == "H") {
				endPoint = [param[0], currentPoint[1]];
				command = "L";
			}
			if (command == "V") {
				endPoint = [currentPoint[0], param[0]];
				command = "L";
			}
			if (command == "S" || command == "T") aussumedControlPoint = [currentPoint[0] + (currentPoint[0] - lastControlPoint[0]), currentPoint[1] + (currentPoint[1] - lastControlPoint[1])];
			switch (command) {
				case "L":
					controlPoint1 = currentPoint;
					controlPoint2 = endPoint;
					break;
				case "C":
					controlPoint1 = param.slice(0, 2);
					controlPoint2 = param.slice(2, 4);
					break;
				case "S":
					controlPoint1 = aussumedControlPoint.slice();
					controlPoint2 = param.slice(0, 2);
					break;
				case "Q":
					lastControlPoint = param.slice(0, 2);
					param = q2c.apply(null, currentPoint.concat(param));
					controlPoint1 = param.slice(0, 2);
					controlPoint2 = param.slice(2, 4);
					break;
				case "T":
					param = q2c.apply(null, currentPoint.concat(aussumedControlPoint).concat(param));
					controlPoint1 = param.slice(0, 2);
					controlPoint2 = param.slice(2, 4);
					break;
				case "A":
					param = a2c.apply(null, currentPoint.concat(param));
					j = 0;
					while (j in param) {
						controlPoint1 = param.slice(j, j + 2);
						controlPoint2 = param.slice(j + 2, j + 4);
						endPoint = param.slice(j + 4, j + 6);
						res.push(["C"].concat(controlPoint1).concat(controlPoint2).concat(endPoint));
						j += 6;
					}
			}
			if (command != "A") res.push(["C"].concat(controlPoint1).concat(controlPoint2).concat(endPoint));
			currentPoint = endPoint;
			if (command != "Q") lastControlPoint = controlPoint2;
			if (shouldClose) {
				res.push(["Z"]);
				shouldClose = false;
			}
		}
		res.isUniform = true;
		res.isAbsolute = true;
		res.isCurve = true;
		res.toString = g.pathToString;
		return res;
	});
	function cutBezier(bezierArray, t) {
		function __(t) {
			return function(p, q) {
				return p + t * (q - p);
			};
		}
		const _ = __(t || .5), ba = bezierArray, ax = ba[0], ay = ba[1], bx = ba[2], by = ba[3], cx = ba[4], cy = ba[5], dx = ba[6], dy = ba[7], ex = _(ax, bx), ey = _(ay, by), fx = _(bx, cx), fy = _(by, cy), gx = _(cx, dx), gy = _(cy, dy), hx = _(ex, fx), hy = _(ey, fy), jx = _(fx, gx), jy = _(fy, gy), kx = _(hx, jx), ky = _(hy, jy);
		return [[
			ax,
			ay,
			ex,
			ey,
			hx,
			hy,
			kx,
			ky
		], [
			kx,
			ky,
			jx,
			jy,
			gx,
			gy,
			dx,
			dy
		]];
	}
	g.cutBezier = cacher(cutBezier);
	g.subBezier = function(bezierArray, t, t0) {
		const b2t = cutBezier(bezierArray, t)[0];
		return t0 ? cutBezier(b2t, t0 / t)[1] : b2t;
	};
	g.pointAtBezier = function(bezierArray, t) {
		const b2t = cutBezier(bezierArray, t)[0];
		const p = Point.parse(b2t.slice(6)), c = Point.parse(b2t.slice(4, 2)), v = Vector.fromPoints(c, p);
		if (t === 0) p.tan = g.pointAtBezier(bezierArray, .01).tan;
		else p.tan = v.normalize();
		return p;
	};
	g.bezierLength = cacher((bezierArray) => {
		function f(x) {
			let m = c0 * Math.pow(x, 4) + c1 * Math.pow(x, 3) + c2 * Math.pow(x, 2) + c3 * x + c4;
			if (m < 0) m = 0;
			return Math.pow(m, .5);
		}
		const arr = bezierArray;
		const cx0 = -3 * arr[0] + 9 * arr[2] - 9 * arr[4] + 3 * arr[6];
		const cx1 = 6 * arr[0] - 12 * arr[2] + 6 * arr[4];
		const cx2 = -3 * arr[0] + 3 * arr[2];
		const cy0 = -3 * arr[1] + 9 * arr[3] - 9 * arr[5] + 3 * arr[7];
		const cy1 = 6 * arr[1] - 12 * arr[3] + 6 * arr[5];
		const cy2 = -3 * arr[1] + 3 * arr[3];
		const c0 = Math.pow(cx0, 2) + Math.pow(cy0, 2);
		const c1 = 2 * (cx0 * cx1 + cy0 * cy1);
		const c2 = 2 * (cx0 * cx2 + cy0 * cy2) + Math.pow(cx1, 2) + Math.pow(cy1, 2);
		const c3 = 2 * (cx1 * cx2 + cy1 * cy2);
		const c4 = Math.pow(cx2, 2) + Math.pow(cy2, 2);
		return (f(0) + f(1) + 4 * (f(.125) + f(.375) + f(.625) + f(.875)) + 2 * (f(.25) + f(.5) + f(.75))) / 24;
	});
	var getBezierPathSegmentRanges = cacher((pathSegment) => {
		let i;
		let ii;
		let segment;
		let position;
		let bezierLength;
		let totalLength;
		const segmentRanges = [];
		totalLength = 0;
		for (i = 0, ii = pathSegment.length; i < ii; i++) {
			segment = pathSegment[i];
			if (segment[0] == "M") {
				position = segment.slice(1);
				segmentRanges.push(null);
				continue;
			}
			if (segment[0] == "Z") {
				segmentRanges.push(null);
				continue;
			}
			bezierLength = g.bezierLength(position.concat(segment.slice(1)));
			segmentRanges.push([totalLength, totalLength + bezierLength]);
			totalLength += bezierLength;
			position = segment.slice(4);
		}
		segmentRanges.totalLength = totalLength;
		return segmentRanges;
	});
	g.subPath = function(path, t1, t0) {
		let dt;
		t0 = t0 || 0;
		dt = t1 - t0;
		dt = dt - (dt | 0);
		t0 = t0 - (t0 | 0);
		t1 = t0 + dt;
		if (t1 > 1) return g.subPath(path, 1, t0).concat(g.subPath(path, t1 - 1));
		if (!path.isCurve) path = g.pathToCurve(path);
		const segmentRanges = getBezierPathSegmentRanges(path);
		const totalLength = segmentRanges.totalLength;
		const t1Length = totalLength * t1, t0Length = totalLength * (t0 || 0);
		const subPath = [];
		let i;
		let ii;
		let a;
		let b;
		let d;
		let position;
		let bezier;
		let subBezier;
		let stared;
		for (i = 0, ii = path.length; i < ii; i++) {
			if (path[i][0] == "M") {
				position = path[i].slice(1);
				if (stared) subPath.push(path[i].slice());
				continue;
			}
			if (path[i][0] == "Z") continue;
			a = segmentRanges[i][0];
			b = segmentRanges[i][1];
			d = b - a;
			bezier = position.concat(path[i].slice(1));
			if (t0Length > b) {
				position = bezier.slice(bezier.length - 2);
				continue;
			} else if (t0Length >= a) {
				subBezier = g.subBezier(bezier, Math.min((t1Length - a) / d, 1), (t0Length - a) / d);
				stared = true;
				position = subBezier.slice(0, 2);
				subPath.push(["M"].concat(subBezier.slice(0, 2)));
				subPath.push(["C"].concat(subBezier.slice(2)));
			} else if (t1Length >= b) subPath.push(path[i].slice());
			else if (t1Length >= a) {
				subBezier = g.subBezier(bezier, (t1Length - a) / d);
				subPath.push(["C"].concat(subBezier.slice(2)));
				stared = false;
			} else break;
			position = bezier.slice(bezier.length - 2);
		}
		subPath.isAbsolute = true;
		subPath.isCurve = true;
		subPath.isUniform = true;
		subPath.toString = g.pathToString;
		return subPath;
	};
	g.pointAtPath = function(path, t) {
		if (!path.isCurve) path = g.pathToCurve(path);
		const subPath = g.subPath(path, t);
		let lastCurve = subPath[subPath.length - 1][0] == "Z" ? subPath[subPath.length - 2] : subPath[subPath.length - 1];
		lastCurve = lastCurve.slice(1);
		const p = Point.parse(lastCurve.slice(4)), c = Point.parse(lastCurve.slice(2, 4));
		p.tan = Vector.fromPoints(c, p).normalize();
		return p;
	};
	g.pathLength = cacher((path) => {
		if (!path.isCurve) path = g.pathToCurve(path);
		return getBezierPathSegmentRanges(path).totalLength;
	});
	g.pathKeyPoints = cacher((path) => {
		let i;
		let ii;
		if (!path.isCurve) path = g.pathToCurve(path);
		const keyPoints = [];
		for (i = 0, ii = path.length; i < ii; i++) {
			if (path[i][0] == "z") continue;
			keyPoints.push(path[i].slice(path[i].length - 2));
		}
		return keyPoints;
	});
	var alignCurve = cacher((path1, path2) => {
		if (!path1.isCurve) path1 = g.pathToCurve(path1);
		if (!path2.isCurve) path2 = g.pathToCurve(path2);
		const p1 = pathClone(path1);
		const p2 = pathClone(path2);
		p1.i = 0;
		p2.i = 0;
		p1.o = p2;
		p2.o = p1;
		function command(p, i) {
			return p[i || p.i] && p[i || p.i][0];
		}
		function param(p, i) {
			return p[i || p.i] && p[i || p.i].slice(1);
		}
		function point(p, i) {
			const _param = param(p, i);
			return _param && _param.slice(-2);
		}
		function fixZ(p) {
			if (command(p) == "Z") {
				p.splice(p.i, 1);
				return true;
			}
			return false;
		}
		function fixM(p) {
			if (command(p) == "M") {
				p.o.splice(p.o.i, 0, ["M"].concat(point(p.o, p.o.i - 1)));
				p.i++;
				p.o.i++;
				return true;
			}
			return false;
		}
		function fill(p) {
			let lastPoint;
			let i = 1;
			while (!lastPoint) lastPoint = point(p, p.length - i++);
			p.o.i = p.i;
			while (p.length < p.o.length) {
				if (fixZ(p.o)) continue;
				if (fixM(p.o)) continue;
				p.push(["C"].concat(lastPoint).concat(lastPoint).concat(lastPoint));
				p.i++;
				p.o.i++;
			}
		}
		while (p1.i < p1.length && p2.i < p2.length) {
			if (fixZ(p1) || fixZ(p2)) continue;
			if (command(p1) == command(p2)) {
				p1.i++;
				p2.i++;
				continue;
			}
			if (fixM(p1) || fixM(p2)) continue;
			p1.i++;
			p2.i++;
		}
		if (p1.i == p1.length) fill(p1);
		if (p2.i == p2.length) fill(p2);
		delete p1.i;
		delete p1.o;
		delete p2.i;
		delete p2.o;
		return [p1, p2];
	});
	g.alignCurve = alignCurve;
	g.pathTween = function(path1, path2, t) {
		if (t === 0) return path1;
		if (t === 1) return path2;
		const aligned = alignCurve(path1, path2);
		const result = [];
		let seg;
		let i;
		let j;
		path1 = aligned[0];
		path2 = aligned[1];
		for (i = 0; i < path1.length; i++) {
			result.push(seg = []);
			seg.push(path1[i][0]);
			for (j = 1; j < path1[i].length; j++) seg.push(path1[i][j] + t * (path2[i][j] - path1[i][j]));
		}
		result.isUniform = result.isCurve = result.isAbsolute = true;
		return result;
	};
	g.transformPath = cacher((path, matrix) => {
		let i;
		let ii;
		let j;
		let pair;
		if (!path.isCurve) path = g.pathToCurve(path);
		const result = [];
		for (i = 0, ii = path.length; i < ii; i++) {
			result.push([path[i][0]]);
			for (j = 1; j < path[i].length; j += 2) {
				pair = path[i].slice(j, j + 2);
				pair = matrix.transformPoint(Point.parse(pair));
				result.push(pair);
			}
		}
		return result;
	});
	extendClass(Matrix, { transformPath(path) {
		return g.transformPath(path, this);
	} });
	// src/graphic/path.js
	var PathDrawer = createClass("PathDrawer", {
		constructor(path) {
			this.segment = [];
			this.path = path;
			this.__clear = false;
		},
		getPath() {
			return this.path;
		},
		redraw() {
			this._transation = this._transation || [];
			return this.clear();
		},
		done() {
			const transation = this._transation;
			this._transation = null;
			this.push(transation);
			return this;
		},
		clear() {
			if (this._transation) this._transation = [];
			else this.path.setPathData("M 0 0");
			this._clear = true;
			return this;
		},
		push(...segment) {
			let originData;
			if (this._transation) {
				this._transation.push(segment);
				return this;
			}
			if (this._clear) {
				originData = "";
				this._clear = false;
			} else originData = this.path.getPathData();
			originData = originData || "";
			this.path.setPathData(originData + g.pathToString(segment));
			return this;
		},
		moveTo(...point) {
			return this.push("M", point);
		},
		moveBy(...point) {
			return this.push("m", point);
		},
		lineTo(...point) {
			return this.push("L", point);
		},
		lineBy(...point) {
			return this.push("l", point);
		},
		arcTo(...arc) {
			return this.push("A", arc);
		},
		arcBy(...arc) {
			return this.push("a", arc);
		},
		carcTo(r, ...arc) {
			return this.push("A", [
				r,
				r,
				0,
				...arc
			]);
		},
		carcBy(r, ...arc) {
			return this.push("a", [
				r,
				r,
				0,
				...arc
			]);
		},
		bezierTo(...points) {
			return this.push("C", points);
		},
		bezierBy(...points) {
			return this.push("c", points);
		},
		close() {
			return this.push("z");
		}
	});
	var path_default = createClass("Path", {
		base: Shape,
		constructor(data) {
			this.callBase("path");
			if (data) this.setPathData(data);
			this.node.setAttribute("fill", svg.defaults.fill);
			this.node.setAttribute("stroke", svg.defaults.stroke);
		},
		setPathData(data) {
			data = data || "M0,0";
			this.pathdata = g.pathToString(data);
			this.node.setAttribute("d", this.pathdata);
			this.trigger("shapeupdate", { type: "pathdata" });
			return this;
		},
		getPathData() {
			return this.pathdata || "";
		},
		getDrawer() {
			return new PathDrawer(this);
		},
		isClosed() {
			const data = this.getPathData();
			return !!~data.indexOf("z") || !!~data.indexOf("Z");
		}
	});
	// src/graphic/circle.js
	var circle_default = createClass("Circle", {
		base: createClass("Ellipse", {
			base: path_default,
			constructor(rx, ry, cx, cy) {
				this.callBase();
				this.rx = rx || 0;
				this.ry = ry || 0;
				this.cx = cx || 0;
				this.cy = cy || 0;
				this.update();
			},
			update() {
				const rx = this.rx, ry = this.ry, x1 = this.cx + rx, x2 = this.cx - rx, y = this.cy;
				const drawer = this.getDrawer();
				drawer.clear();
				drawer.moveTo(x1, y);
				drawer.arcTo(rx, ry, 0, 1, 1, x2, y);
				drawer.arcTo(rx, ry, 0, 1, 1, x1, y);
				return this;
			},
			getRadius() {
				return {
					x: this.rx,
					y: this.ry
				};
			},
			getRadiusX() {
				return this.rx;
			},
			getRadiusY() {
				return this.ry;
			},
			getCenter() {
				return new Point(this.cx, this.cy);
			},
			getCenterX() {
				return this.cx;
			},
			getCenterY() {
				return this.cy;
			},
			setRadius(rx, ry) {
				this.rx = rx;
				this.ry = ry;
				return this.update();
			},
			setRadiusX(rx) {
				this.rx = rx;
				return this.update();
			},
			setRadiusY(ry) {
				this.ry = ry;
				return this.update();
			},
			setCenter(cx, cy) {
				if (arguments.length == 1) {
					const p = Point.parse(arguments[0]);
					cx = p.x;
					cy = p.y;
				}
				this.cx = cx;
				this.cy = cy;
				return this.update();
			},
			setCenterX(cx) {
				this.cx = cx;
				return this.update();
			},
			setCenterY(cy) {
				this.cy = cy;
				return this.update();
			}
		}),
		constructor(radius, cx, cy) {
			this.callBase(radius, radius, cx, cy);
		},
		getRadius() {
			return this.getRadiusX();
		},
		setRadius(radius) {
			return this.callBase(radius, radius);
		}
	});
	// src/graphic/container.js
	function itemRemove() {
		this.container.removeItem(this);
		return this;
	}
	var container_default = createClass("Container", {
		getItems() {
			return this.items || (this.items = []);
		},
		getItem(index) {
			return this.getItems()[index];
		},
		getFirstItem() {
			return this.getItem(0);
		},
		getLastItem() {
			return this.getItem(this.getItems().length - 1);
		},
		indexOf(item) {
			return this.getItems().indexOf(item);
		},
		eachItem(fn) {
			const items = this.getItems();
			const length = items.length;
			let i = 0;
			for (; i < length; i++) fn.call(this, i, items[i]);
			return this;
		},
		addItem(item, pos, noEvent) {
			const items = this.getItems(), length = items.length;
			if (~items.indexOf(item)) return this;
			if (!(pos >= 0 && pos < length)) pos = length;
			items.splice(pos, 0, item);
			if (typeof item === "object") {
				item.container = this;
				item.remove = itemRemove;
			}
			this.handleAdd(item, pos);
			if (!noEvent) this.onContainerChanged("add", [item]);
			return this;
		},
		addItems(items) {
			for (let i = 0, l = items.length; i < l; i++) this.addItem(items[i], -1, true);
			this.onContainerChanged("add", items);
			return this;
		},
		setItems(items) {
			return this.clear().addItems(items);
		},
		appendItem(item) {
			return this.addItem(item);
		},
		prependItem(item) {
			return this.addItem(item, 0);
		},
		removeItem(pos, noEvent) {
			if (typeof pos !== "number") return this.removeItem(this.indexOf(pos));
			const items = this.getItems(), item = items[pos];
			if (item === void 0) return this;
			items.splice(pos, 1);
			if (item.container) delete item.container;
			if (item.remove) delete item.remove;
			this.handleRemove(item, pos);
			if (!noEvent) this.onContainerChanged("remove", [item]);
			return this;
		},
		clear() {
			const removed = [];
			let item;
			while (item = this.getFirstItem()) {
				removed.push(item);
				this.removeItem(0, true);
			}
			this.onContainerChanged("remove", removed);
			return this;
		},
		onContainerChanged(_type, _items) {},
		handleAdd(_item, _index) {},
		handleRemove(_item, _index) {}
	});
	// src/graphic/shapecontainer.js
	var ShapeContainer = createClass("ShapeContainer", {
		base: container_default,
		isShapeContainer: true,
		handleAdd(shape, index) {
			const parent = this.getShapeNode();
			parent.insertBefore(shape.node, parent.childNodes[index] || null);
			shape.trigger("add", { container: this });
			if (shape.notifyTreeModification) shape.notifyTreeModification("treeadd", this);
		},
		handleRemove(shape, _index) {
			this.getShapeNode().removeChild(shape.node);
			shape.trigger("remove", { container: this });
			if (shape.notifyTreeModification) shape.notifyTreeModification("treeremove", this);
		},
		notifyTreeModification(type, container) {
			this.eachItem((index, shape) => {
				if (shape.notifyTreeModification) shape.notifyTreeModification(type, container);
				shape.trigger(type, { container });
			});
		},
		getShape(index) {
			return this.getItem(index);
		},
		addShape(shape, index) {
			return this.addItem(shape, index);
		},
		put(shape) {
			this.addShape(shape);
			return shape;
		},
		appendShape(shape) {
			return this.addShape(shape);
		},
		prependShape(shape) {
			return this.addShape(shape, 0);
		},
		replaceShape(replacer, origin) {
			const index = this.indexOf(origin);
			if (index === -1) return;
			this.removeShape(index);
			this.addShape(replacer, index);
			return this;
		},
		addShapeBefore(shape, refer) {
			const index = this.indexOf(refer);
			return this.addShape(shape, index);
		},
		addShapeAfter(shape, refer) {
			const index = this.indexOf(refer);
			return this.addShape(shape, index === -1 ? void 0 : index + 1);
		},
		addShapes(shapes) {
			return this.addItems(shapes);
		},
		removeShape(index) {
			return this.removeItem(index);
		},
		getShapes() {
			return this.getItems();
		},
		getShapesByType(name) {
			const shapes = [];
			function getShapes(shape) {
				if (name.toLowerCase() == shape.getType().toLowerCase()) shapes.push(shape);
				if (shape.isShapeContainer) utils.each(shape.getShapes(), (n) => {
					getShapes(n);
				});
			}
			getShapes(this);
			return shapes;
		},
		getShapeById(id) {
			return this.getShapeNode().getElementById(id).shape;
		},
		arrangeShape(shape, index) {
			return this.removeShape(shape).addShape(shape, index);
		},
		getShapeNode() {
			return this.shapeNode || this.node;
		}
	});
	extendClass(Shape, {
		bringTo(index) {
			this.container.arrangeShape(this, index);
			return this;
		},
		bringFront() {
			return this.bringTo(this.container.indexOf(this) + 1);
		},
		bringBack() {
			return this.bringTo(this.container.indexOf(this) - 1);
		},
		bringTop() {
			this.container.removeShape(this).addShape(this);
			return this;
		},
		bringRear() {
			return this.bringTo(0);
		},
		bringRefer(referShape, offset) {
			if (referShape.container) {
				if (this.remove) this.remove();
				referShape.container.addShape(this, referShape.container.indexOf(referShape) + (offset || 0));
			}
			return this;
		},
		bringAbove(referShape) {
			return this.bringRefer(referShape);
		},
		bringBelow(referShape) {
			return this.bringRefer(referShape, 1);
		},
		replaceBy(newShape) {
			if (this.container) {
				newShape.bringAbove(this);
				this.remove();
			}
			return this;
		}
	});
	// src/graphic/group.js
	var group_default = createClass("Group", {
		mixins: [ShapeContainer],
		base: Shape,
		constructor: function Group() {
			this.callBase("g");
		}
	});
	// src/graphic/paper.js
	var Paper = createClass("Paper", {
		mixins: [
			ShapeContainer,
			eventhandler_default,
			styled_default,
			createClass("ViewBox", {
				getViewBox() {
					let attr = this.node.getAttribute("viewBox");
					if (attr === null) return {
						x: 0,
						y: 0,
						width: this.node.clientWidth || this.node.parentNode.clientWidth,
						height: this.node.clientHeight || this.node.parentNode.clientHeight
					};
					else {
						attr = attr.split(" ");
						return {
							x: +attr[0],
							y: +attr[1],
							width: +attr[2],
							height: +attr[3]
						};
					}
				},
				setViewBox(x, y, width, height) {
					this.node.setAttribute("viewBox", [
						x,
						y,
						width,
						height
					].join(" "));
					return this;
				}
			})
		],
		constructor(container) {
			this.callBase();
			this.node = this.createSVGNode();
			this.node.paper = this;
			this.node.appendChild(this.resourceNode = svg.createNode("defs"));
			this.node.appendChild(this.shapeNode = svg.createNode("g"));
			this.resources = new container_default();
			this.setWidth("100%").setHeight("100%");
			if (container) this.renderTo(container);
			this.callMixin();
		},
		renderTo(container) {
			if (utils.isString(container)) container = document.getElementById(container);
			this.container = container;
			container.appendChild(this.node);
		},
		createSVGNode() {
			const node = svg.createNode("svg");
			node.setAttribute("xmlns", "http://www.w3.org/2000/svg");
			node.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
			node.setAttribute("version", "1.1");
			return node;
		},
		getNode() {
			return this.node;
		},
		getContainer() {
			return this.container;
		},
		getWidth() {
			return this.node.clientWidth;
		},
		setWidth(width) {
			this.node.setAttribute("width", width);
			return this;
		},
		getHeight() {
			return this.node.clientHeight;
		},
		setHeight(height) {
			this.node.setAttribute("height", height);
			return this;
		},
		setViewPort(cx, cy, zoom) {
			let viewport;
			if (arguments.length == 1) {
				viewport = arguments[0];
				cx = viewport.center.x;
				cy = viewport.center.y;
				zoom = viewport.zoom;
			}
			zoom = zoom || 1;
			const box = this.getViewBox();
			const matrix = new Matrix();
			const dx = box.x + box.width / 2 - cx, dy = box.y + box.height / 2 - cy;
			matrix.translate(-cx, -cy);
			matrix.scale(zoom);
			matrix.translate(cx, cy);
			matrix.translate(dx, dy);
			this.shapeNode.setAttribute("transform", "matrix(" + matrix + ")");
			this.viewport = {
				center: {
					x: cx,
					y: cy
				},
				offset: {
					x: dx,
					y: dy
				},
				zoom
			};
			return this;
		},
		getViewPort() {
			if (!this.viewport) {
				const box = this.getViewBox();
				return {
					zoom: 1,
					center: {
						x: box.x + box.width / 2,
						y: box.y + box.height / 2
					},
					offset: {
						x: 0,
						y: 0
					}
				};
			}
			return this.viewport;
		},
		getViewPortMatrix() {
			return Matrix.parse(this.shapeNode.getAttribute("transform"));
		},
		getViewPortTransform() {
			const m = this.shapeNode.getCTM();
			return new Matrix(m.a, m.b, m.c, m.d, m.e, m.f);
		},
		getTransform() {
			return this.getViewPortTransform().reverse();
		},
		addResource(resource) {
			this.resources.appendItem(resource);
			if (resource.node) this.resourceNode.appendChild(resource.node);
			return this;
		},
		removeResource(resource) {
			if (resource.remove) resource.remove();
			if (resource.node) this.resourceNode.removeChild(resource.node);
			return this;
		},
		getPaper() {
			return this;
		}
	});
	extendClass(Shape, {
		getPaper() {
			let parent = this.container;
			while (parent && parent instanceof Paper === false) parent = parent.container;
			return parent;
		},
		isAttached() {
			return !!this.getPaper();
		},
		whenPaperReady(fn) {
			const me = this;
			function check() {
				const paper = me.getPaper();
				if (paper && fn) fn.call(me, paper);
				return paper;
			}
			if (!check()) this.on("add treeadd", function listen() {
				if (check()) {
					me.off("add", listen);
					me.off("treeadd", listen);
				}
			});
			return this;
		}
	});
	// src/graphic/rect.js
	var RectUtils = {};
	utils.extend(RectUtils, { formatRadius(width, height, radius) {
		const minValue = Math.floor(Math.min(width / 2, height / 2));
		return Math.min(minValue, radius);
	} });
	var Rect = createClass("Rect", {
		base: path_default,
		constructor(width, height, x, y, radius) {
			this.callBase();
			this.x = x || 0;
			this.y = y || 0;
			this.width = width || 0;
			this.height = height || 0;
			this.radius = RectUtils.formatRadius(this.width, this.height, radius || 0);
			this.update();
		},
		update() {
			const x = this.x;
			const y = this.y;
			let w = this.width;
			let h = this.height;
			const r = this.radius;
			const drawer = this.getDrawer().redraw();
			if (!r) {
				drawer.push("M", x, y);
				drawer.push("h", w);
				drawer.push("v", h);
				drawer.push("h", -w);
				drawer.push("z");
			} else {
				w -= 2 * r;
				h -= 2 * r;
				drawer.push("M", x + r, y);
				drawer.push("h", w);
				drawer.push("a", r, r, 0, 0, 1, r, r);
				drawer.push("v", h);
				drawer.push("a", r, r, 0, 0, 1, -r, r);
				drawer.push("h", -w);
				drawer.push("a", r, r, 0, 0, 1, -r, -r);
				drawer.push("v", -h);
				drawer.push("a", r, r, 0, 0, 1, r, -r);
				drawer.push("z");
			}
			drawer.done();
			return this;
		},
		setWidth(width) {
			this.width = width;
			return this.update();
		},
		setHeight(height) {
			this.height = height;
			return this.update();
		},
		setSize(width, height) {
			this.width = width;
			this.height = height;
			return this.update();
		},
		setBox(box) {
			this.x = box.x;
			this.y = box.y;
			this.width = box.width;
			this.height = box.height;
			return this.update();
		},
		getBox() {
			return new Box(this.x, this.y, this.width, this.height);
		},
		getRadius() {
			return this.radius;
		},
		setRadius(radius) {
			this.radius = RectUtils.formatRadius(this.width, this.height, radius || 0);
			return this.update();
		},
		getPosition() {
			return new Point(this.x, this.y);
		},
		setPosition(x, y) {
			if (arguments.length == 1) {
				const p = Point.parse(arguments[0]);
				y = p.y;
				x = p.x;
			}
			this.x = x;
			this.y = y;
			return this.update();
		},
		getWidth() {
			return this.width;
		},
		getHeight() {
			return this.height;
		},
		getPositionX() {
			return this.x;
		},
		getPositionY() {
			return this.y;
		},
		setPositionX(x) {
			this.x = x;
			return this.update();
		},
		setPositionY(y) {
			this.y = y;
			return this.update();
		}
	});
	// src/graphic/textcontent.js
	var textcontent_default = createClass("TextContent", {
		base: Shape,
		constructor(nodeType) {
			this.callBase(nodeType);
			this.shapeNode = this.shapeNode || this.node;
			this.shapeNode.setAttribute("text-rendering", "geometricPrecision");
		},
		clearContent() {
			while (this.shapeNode.firstChild) this.shapeNode.removeChild(this.shapeNode.firstChild);
			return this;
		},
		setContent(content) {
			this.shapeNode.textContent = content;
			return this;
		},
		getContent() {
			return this.shapeNode.textContent;
		},
		appendContent(content) {
			this.shapeNode.textContent += content;
			return this;
		},
		setSize(value) {
			return this.setFontSize(value);
		},
		setFontSize(value) {
			return this.setFont({ size: value });
		},
		setFontFamily(value) {
			return this.setFont({ family: value });
		},
		setFontBold(bold) {
			return this.setFont({ weight: bold ? "bold" : "normal" });
		},
		setFontItalic(italic) {
			return this.setFont({ style: italic ? "italic" : "normal" });
		},
		setFont(font) {
			const node = this.node;
			[
				"family",
				"size",
				"weight",
				"style"
			].forEach((section) => {
				if (font[section] === null) node.removeAttribute("font-" + section);
				else if (font[section]) node.setAttribute("font-" + section, font[section]);
			});
			return this;
		},
		getExtentOfChar(index) {
			return this.node.getExtentOfChar(index);
		},
		getRotationOfChar(index) {
			return this.node.getRotationOfChar(index);
		},
		getCharNumAtPosition(x, y) {
			return this.node.getCharNumAtPosition(this.node.viewportElement.createSVGPoint(x, y));
		}
	});
	// src/graphic/text.js
	var offsetHash = {};
	function getTextBoundOffset(text) {
		const font = text._cachedFontHash;
		if (offsetHash[font]) return offsetHash[font];
		const textContent = text.getContent();
		text.setContent("百度Fex");
		const bbox = text.getBoundaryBox(), y = text.getY();
		if (!bbox.height) return {
			top: 0,
			bottom: 0,
			middle: 0
		};
		const topOffset = y - bbox.y + +text.node.getAttribute("dy"), bottomOffset = topOffset - bbox.height;
		text.setContent(textContent);
		return offsetHash[font] = {
			top: topOffset,
			bottom: bottomOffset,
			middle: (topOffset + bottomOffset) / 2
		};
	}
	var text_default = createClass("Text", {
		base: textcontent_default,
		mixins: [ShapeContainer],
		constructor(content) {
			this.callBase("text");
			if (content !== void 0) this.setContent(content);
			this._buildFontHash();
		},
		fixPosition() {
			if (!this.__fixedPosition) this.setVerticalAlign(this.getVerticalAlign());
		},
		_buildFontHash() {
			const style = window.getComputedStyle(this.node);
			this._cachedFontHash = [
				style.fontFamily,
				style.fontSize,
				style.fontStretch,
				style.fontStyle,
				style.fontVariant,
				style.fontWeight
			].join("-");
		},
		_fontChanged(font) {
			const last = this._lastFont;
			const current = utils.extend({}, last, font);
			if (!last) {
				this._lastFont = font;
				return true;
			}
			const changed = last.family != current.family || last.size != current.size || last.style != current.style || last.weight != current.weight;
			this._lastFont = current;
			return changed;
		},
		setX(x) {
			this.node.setAttribute("x", x);
			return this;
		},
		setPosition(x, y) {
			return this.setX(x).setY(y);
		},
		setY(y) {
			this.node.setAttribute("y", y);
			return this;
		},
		getX() {
			return +this.node.getAttribute("x") || 0;
		},
		getY() {
			return +this.node.getAttribute("y") || 0;
		},
		setFont(font) {
			this.callBase(font);
			if (this._fontChanged(font)) {
				this._buildFontHash();
				this.setVerticalAlign(this.getVerticalAlign());
			}
			return this;
		},
		setTextAnchor(anchor) {
			this.node.setAttribute("text-anchor", anchor);
			return this;
		},
		getTextAnchor() {
			return this.node.getAttribute("text-anchor") || "start";
		},
		setVerticalAlign(align) {
			this.whenPaperReady(function() {
				let dy;
				switch (align) {
					case "top":
						dy = getTextBoundOffset(this).top;
						break;
					case "bottom":
						dy = getTextBoundOffset(this).bottom;
						break;
					case "middle":
						dy = getTextBoundOffset(this).middle;
						break;
					default: dy = 0;
				}
				if (dy) this.__fixedPosition = true;
				this.node.setAttribute("dy", dy);
			});
			this.verticalAlign = align;
			return this;
		},
		getVerticalAlign() {
			return this.verticalAlign || "baseline";
		},
		setStartOffset(offset) {
			if (this.shapeNode != this.node) this.shapeNode.setAttribute("startOffset", offset * 100 + "%");
		},
		addSpan(span) {
			this.addShape(span);
			return this;
		},
		setPath(path) {
			let textpath = this.shapeNode;
			if (this.shapeNode == this.node) {
				textpath = this.shapeNode = svg.createNode("textPath");
				while (this.node.firstChild) this.shapeNode.appendChild(this.node.firstChild);
				this.node.appendChild(textpath);
			}
			textpath.setAttributeNS(svg.xlink, "xlink:href", "#" + path.node.id);
			this.setTextAnchor(this.getTextAnchor());
			return this;
		}
	});
	// src/graphic/use.js
	var Use = createClass("Use", {
		base: Shape,
		constructor(shape) {
			this.callBase("use");
			this.ref(shape);
		},
		ref(shape) {
			if (!shape) {
				this.node.removeAttributeNS(svg.xlink, "xlink:href");
				return this;
			}
			const shapeId = shape.getId();
			if (shapeId) this.node.setAttributeNS(svg.xlink, "xlink:href", "#" + shapeId);
			if (shape.node.getAttribute("fill") === "none") shape.node.removeAttribute("fill");
			if (shape.node.getAttribute("stroke") === "none") shape.node.removeAttribute("stroke");
			return this;
		}
	});
	extendClass(Shape, { use() {
		return new Use(this);
	} });
	// src/formula.js
	var formula = {
		createClass,
		extendClass,
		Utils: utils,
		Circle: circle_default,
		Group: group_default,
		Matrix,
		Paper,
		Path: path_default,
		Rect,
		Shape,
		Text: text_default,
		Use
	};
	exports.Circle = circle_default;
	exports.Group = group_default;
	exports.Matrix = Matrix;
	exports.Paper = Paper;
	exports.Path = path_default;
	exports.Rect = Rect;
	exports.Shape = Shape;
	exports.Text = text_default;
	exports.Use = Use;
	exports.Utils = utils;
	exports.createClass = createClass;
	exports.default = formula;
	exports.extendClass = extendClass;
	return exports;
})({});
