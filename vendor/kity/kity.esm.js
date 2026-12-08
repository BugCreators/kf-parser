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
// src/core/utils.js
var e = {
	each: function(e, t, n) {
		if (e !== null) {
			if (e.length === +e.length) {
				for (let r = 0, i = e.length; r < i; r++) if (t.call(n, e[r], r, e) === !1) return !1;
			} else for (let r in e) if (e.hasOwnProperty(r) && t.call(n, e[r], r, e) === !1) return !1;
		}
	},
	extend(e, ...t) {
		let n = t[t.length - 1], r = this.isBoolean(n) ? t.pop() : !1;
		for (let n of t) for (let t in n) r && e.hasOwnProperty(t) || (e[t] = n[t]);
		return e;
	},
	deepExtend(e, ...t) {
		let n = t[t.length - 1], r = this.isBoolean(n) ? t.pop() : !1;
		for (let n of t) for (let t in n) r && e.hasOwnProperty(t) || (this.isObject(e[t]) && this.isObject(n[t]) ? this.deepExtend(e[t], n[t], r) : e[t] = n[t]);
		return e;
	},
	clone: function(e) {
		let t = {};
		for (let n in e) e.hasOwnProperty(n) && (t[n] = e[n]);
		return t;
	},
	copy: function(e) {
		return typeof e == "object" ? typeof e == "function" ? null : JSON.parse(JSON.stringify(e)) : e;
	},
	queryPath(e, t) {
		let n = e.split("."), r = 0, i = t, a = n.length;
		for (; r < a;) if (n[r] in i) {
			if (i = i[n[r]], r++, r >= a || i === void 0) return i;
		} else return;
	},
	getValue(e, t) {
		return e === void 0 ? t : e;
	},
	flatten: function(t) {
		let n = [], r = t.length, i = 0;
		for (; i < r; i++) t[i] instanceof Array ? n = n.concat(e.flatten(t[i])) : n.push(t[i]);
		return n;
	},
	paralle: function(t, n, r) {
		let i, a, o, s;
		if (t instanceof Array) {
			for (s = [], a = 0; a < t.length; a++) s.push(e.paralle(t[a], n[a], r));
			return s;
		}
		if (t instanceof Object) {
			if (i = t.getClass && t.getClass(), i && i.parse) t = t.valueOf(), n = n.valueOf(), s = e.paralle(t, n, r), s = i.parse(s);
			else for (o in s = {}, t) t.hasOwnProperty(o) && n.hasOwnProperty(o) && (s[o] = e.paralle(t[o], n[o], r));
			return s;
		}
		return !1 === isNaN(parseFloat(t)) ? r(t, n) : s;
	},
	parallelize: function(t) {
		return function(n, r) {
			return e.paralle(n, r, t);
		};
	}
};
e.each([
	"String",
	"Function",
	"Array",
	"Number",
	"RegExp",
	"Object",
	"Boolean"
], (t) => {
	e["is" + t] = function(e) {
		return Object.prototype.toString.apply(e) == "[object " + t + "]";
	};
});
// src/core/class.js
var t = /* @__PURE__ */ new WeakMap();
function n(e, n, r, i, a) {
	let o = t.get(e);
	t.set(e, {
		owner: n,
		name: r
	});
	try {
		return i.apply(e, a);
	} finally {
		o ? t.set(e, o) : t.delete(e);
	}
}
function r(e) {
	let n = t.get(e);
	if (!n) throw Error("Kity base/mixin calls must run inside a class method");
	return n;
}
function i(e, t, n) {
	return Object.assign(e, {
		__KityMethodClass: t,
		__KityMethodName: n
	}), e;
}
function a(e, t, r) {
	return i(e, t, r), i(function(...i) {
		return n(this, t, r, e, i);
	}, t, r);
}
function o() {}
o.__KityClassName = "Class", o.prototype.base = function(e, ...t) {
	let { owner: n } = r(this);
	return n.__KityBaseClass.prototype[e].apply(this, t);
}, o.prototype.callBase = function(...e) {
	let { owner: t, name: n } = r(this);
	return t.__KityBaseClass.prototype[n].apply(this, e);
}, o.prototype.mixin = function(e, ...t) {
	let { owner: n } = r(this), i = n.__KityMixins;
	return i ? i[e].apply(this, t) : this;
}, o.prototype.callMixin = function(...e) {
	let { owner: t, name: n } = r(this), i = t.__KityMixins;
	if (!i) return this;
	if (n === "constructor") {
		for (let e of i.constructor) e.call(this);
		return this;
	}
	return i[n].apply(this, e);
}, o.prototype.pipe = function(e) {
	return typeof e == "function" && e.call(this, this), this;
}, o.prototype.getType = function() {
	return this.__KityClassName;
}, o.prototype.getClass = function() {
	return this.constructor;
};
function s(e, t) {
	t.__KityClassName && (t = t.prototype);
	for (let n of Object.keys(t)) {
		if (n === "constructor" || n.startsWith("__Kity")) continue;
		let r = t[n];
		e.prototype[n] = typeof r == "function" ? a(r, e, n) : r;
	}
	return e;
}
function c(e, t) {
	arguments.length === 1 && (t = e, e = "AnonymousClass");
	let n = t.base || o, r = Object.prototype.hasOwnProperty.call(t, "constructor") ? t.constructor : function(...e) {
		this.callBase(...e), this.callMixin(...e);
	}, i = function(...t) {
		i.__KityConstructor.apply(this, t), this.__KityClassName = e;
	};
	Object.defineProperty(i, "name", {
		value: e,
		configurable: !0
	}), i.prototype = Object.create(n.prototype);
	for (let e of Object.keys(n.prototype)) e.startsWith("__Kity") || (i.prototype[e] = n.prototype[e]);
	i.prototype.constructor = i;
	let c = a(r, i, "constructor");
	if (Object.defineProperty(i, "__KityConstructor", {
		enumerable: !0,
		configurable: !0,
		get() {
			return c;
		},
		set(e) {
			c = a(e, i, "constructor");
		}
	}), Object.assign(i, {
		__KityClassName: e,
		__KityBaseClass: n,
		__KityMethodName: "constructor",
		__KityMethodClass: i
	}), Object.assign(r, {
		__KityClassName: e,
		__KityBaseClass: n,
		__KityMethodName: "constructor",
		__KityMethodClass: i
	}), Array.isArray(t.mixins)) {
		let e = i.__KityMixins = { constructor: [] };
		for (let n of t.mixins) for (let t of Object.keys(n.prototype)) t.startsWith("__Kity") || (t === "constructor" ? e.constructor.push(n) : i.prototype[t] = e[t] = n.prototype[t]);
	}
	let l = { ...t };
	return delete l.base, delete l.mixins, delete l.constructor, s(i, l);
}
// src/core/browser.js
var l = (function() {
	let e = navigator.userAgent.toLowerCase(), t = window.opera, n = {
		platform: (function(e) {
			return {
				win32: "Win",
				macintel: "Mac"
			}[e.platform.toLowerCase()] || "Lux";
		})(navigator),
		lb: (function(e) {
			return ~e.indexOf("lbbrowser") ? ~e.indexOf("msie") ? "ie" : "chrome" : !1;
		})(e),
		sg: /se[\s\S]+metasr/.test(e),
		bd: !!~e.indexOf("bidubrowser"),
		edge: !!~e.indexOf("edge"),
		chrome: !1,
		opera: !!t && t.version,
		webkit: e.indexOf(" applewebkit/") > -1,
		mac: e.indexOf("macintosh") > -1
	};
	n.ie = !n.lb && /(msie\s|trident.*rv:)([\w.]+)/.test(e), n.gecko = navigator.product == "Gecko" && !n.webkit && !n.opera && !n.ie;
	let r = 0;
	if (n.ie && (r = (e.match(/(msie\s|trident.*rv:)([\w.]+)/)[2] || 0) * 1, n.ie11Compat = document.documentMode == 11, n.ie9Compat = document.documentMode == 9), n.gecko) {
		let t = e.match(/rv:([\d.]+)/);
		t && (t = t[1].split("."), r = t[0] * 1e4 + (t[1] || 0) * 100 + (t[2] || 0) * 1);
	}
	return !/chrome\/(\d+\.\d)/i.test(e) || n.bd || n.opera || n.lb || n.sg || n.edge || (n.chrome = +RegExp.$1), /(\d+\.\d)?(?:\.\d)?\s+safari\/?(\d+\.\d+)?/i.test(e) && !/chrome/i.test(e) && (n.safari = +(RegExp.$1 || RegExp.$2)), n.opera && (r = parseFloat(t.version())), n.webkit && (r = parseFloat(e.match(/ applewebkit\/(\d+)/)[1])), n.bd && (r = parseFloat(e.match(/bidubrowser\/(\d+)/)[1])), n.opera && (r = parseFloat(e.match(/opr\/(\d+)/)[1])), n.edge && (r = parseFloat(e.match(/edge\/(\d+)/)[1])), n.version = r, n.isCompatible = !n.mobile && (n.ie && r >= 6 || n.gecko && r >= 10801 || n.opera && r >= 9.5 || n.air && r >= 1 || n.webkit && r >= 522 || !1), n;
})(), u = c("Box", {
	constructor(e, t, n, r) {
		let i = arguments[0];
		i && typeof i == "object" && (e = i.x, t = i.y, n = i.width, r = i.height), n < 0 && (e -= n = -n), r < 0 && (t -= r = -r), this.x = e || 0, this.y = t || 0, this.width = n || 0, this.height = r || 0, this.left = this.x, this.right = this.x + this.width, this.top = this.y, this.bottom = this.y + this.height, this.cx = this.x + this.width / 2, this.cy = this.y + this.height / 2;
	},
	getRangeX() {
		return [this.left, this.right];
	},
	getRangeY() {
		return [this.top, this.bottom];
	},
	merge(e) {
		if (this.isEmpty()) return new u(e.x, e.y, e.width, e.height);
		let t = Math.min(this.left, e.left), n = Math.max(this.right, e.right), r = Math.min(this.top, e.top), i = Math.max(this.bottom, e.bottom);
		return new u(t, r, n - t, i - r);
	},
	intersect(e) {
		e instanceof u || (e = new u(e));
		let t = Math.max(this.left, e.left), n = Math.min(this.right, e.right), r = Math.max(this.top, e.top), i = Math.min(this.bottom, e.bottom);
		return t > n || r > i ? new u() : new u(t, r, n - t, i - r);
	},
	expand(e, t, n, r) {
		return arguments.length < 1 ? new u(this) : (arguments.length < 2 && (t = e), arguments.length < 3 && (n = e), arguments.length < 4 && (r = t), new u(this.left - r, this.top - e, this.width + t + r, this.height + e + n));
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
u.parse = function(e) {
	return typeof e == "string" ? u.parse(e.split(/[\s,]+/).map(parseFloat)) : e instanceof Array ? new u(e[0], e[1], e[2], e[3]) : "x" in e ? new u(e) : null;
};
// src/graphic/container.js
function d() {
	return this.container.removeItem(this), this;
}
var f = c("Container", {
	getItems() {
		return this.items ||= [];
	},
	getItem(e) {
		return this.getItems()[e];
	},
	getFirstItem() {
		return this.getItem(0);
	},
	getLastItem() {
		return this.getItem(this.getItems().length - 1);
	},
	indexOf(e) {
		return this.getItems().indexOf(e);
	},
	eachItem(e) {
		let t = this.getItems(), n = t.length, r = 0;
		for (; r < n; r++) e.call(this, r, t[r]);
		return this;
	},
	addItem(e, t, n) {
		let r = this.getItems(), i = r.length;
		return ~r.indexOf(e) || (t >= 0 && t < i || (t = i), r.splice(t, 0, e), typeof e == "object" && (e.container = this, e.remove = d), this.handleAdd(e, t), n || this.onContainerChanged("add", [e])), this;
	},
	addItems(e) {
		for (let t = 0, n = e.length; t < n; t++) this.addItem(e[t], -1, !0);
		return this.onContainerChanged("add", e), this;
	},
	setItems(e) {
		return this.clear().addItems(e);
	},
	appendItem(e) {
		return this.addItem(e);
	},
	prependItem(e) {
		return this.addItem(e, 0);
	},
	removeItem(e, t) {
		if (typeof e != "number") return this.removeItem(this.indexOf(e));
		let n = this.getItems(), r = n[e];
		return r === void 0 || (n.splice(e, 1), r.container && delete r.container, r.remove && delete r.remove, this.handleRemove(r, e), t || this.onContainerChanged("remove", [r])), this;
	},
	clear() {
		let e = [], t;
		for (; t = this.getFirstItem();) e.push(t), this.removeItem(0, !0);
		return this.onContainerChanged("remove", e), this;
	},
	onContainerChanged(e, t) {},
	handleAdd(e, t) {},
	handleRemove(e, t) {}
}), p = c("PointContainer", {
	base: f,
	constructor() {
		this.callBase();
	},
	addPoint(...e) {
		return this.addItem(...e);
	},
	prependPoint(...e) {
		return this.prependItem(...e);
	},
	appendPoint(...e) {
		return this.appendItem(...e);
	},
	removePoint(...e) {
		return this.removeItem(...e);
	},
	addPoints(...e) {
		return this.addItems(...e);
	},
	setPoints(...e) {
		return this.setItems(...e);
	},
	getPoint(...e) {
		return this.getItem(...e);
	},
	getPoints(...e) {
		return this.getItems(...e);
	},
	getFirstPoint(...e) {
		return this.getFirstItem(...e);
	},
	getLastPoint(...e) {
		return this.getLastItem(...e);
	}
}), m = document, h = 0, g = {
	createNode(e) {
		let t = m.createElementNS(g.ns, e);
		return t.id = "kity_" + e + "_" + h++, t;
	},
	defaults: {
		stroke: "none",
		fill: "none"
	},
	xlink: "http://www.w3.org/1999/xlink",
	ns: "http://www.w3.org/2000/svg"
}, _ = c("Point", {
	constructor(e, t) {
		this.x = e || 0, this.y = t || 0;
	},
	offset(e, t) {
		return arguments.length == 1 && (t = e.y, e = e.x), new _(this.x + e, this.y + t);
	},
	valueOf() {
		return [this.x, this.y];
	},
	toString() {
		return this.valueOf().join(" ");
	},
	spof() {
		return new _((this.x | 0) + .5, (this.y | 0) + .5);
	},
	round() {
		return new _(this.x | 0, this.y | 0);
	},
	isOrigin() {
		return this.x === 0 && this.y === 0;
	}
});
_.fromPolar = function(e, t, n) {
	return n != "rad" && (t = t / 180 * Math.PI), new _(e * Math.cos(t), e * Math.sin(t));
}, _.parse = function(e) {
	if (!e) return new _();
	if (e instanceof _) return e;
	if (typeof e == "string") return _.parse(e.split(/\s*[\s,]\s*/));
	if ("0" in e && "1" in e) return new _(e[0], e[1]);
};
// src/graphic/matrix.js
var v = /matrix\s*\((.+)\)/i;
function y(e, t) {
	return {
		a: t.a * e.a + t.c * e.b,
		b: t.b * e.a + t.d * e.b,
		c: t.a * e.c + t.c * e.d,
		d: t.b * e.c + t.d * e.d,
		e: t.a * e.e + t.c * e.f + t.e,
		f: t.b * e.e + t.d * e.f + t.f
	};
}
function b(e) {
	return e * Math.PI / 180;
}
var x = c("Matrix", {
	constructor(...e) {
		e.length ? this.setMatrix(...e) : this.setMatrix(1, 0, 0, 1, 0, 0);
	},
	translate(e, t) {
		return this.m = y(this.m, {
			a: 1,
			c: 0,
			e,
			b: 0,
			d: 1,
			f: t
		}), this;
	},
	rotate(e) {
		let t = b(e), n = Math.sin(t), r = Math.cos(t);
		return this.m = y(this.m, {
			a: r,
			c: -n,
			e: 0,
			b: n,
			d: r,
			f: 0
		}), this;
	},
	scale(e, t) {
		return t === void 0 && (t = e), this.m = y(this.m, {
			a: e,
			c: 0,
			e: 0,
			b: 0,
			d: t,
			f: 0
		}), this;
	},
	skew(e, t) {
		t === void 0 && (t = e);
		let n = Math.tan(b(e)), r = Math.tan(b(t));
		return this.m = y(this.m, {
			a: 1,
			c: n,
			e: 0,
			b: r,
			d: 1,
			f: 0
		}), this;
	},
	inverse() {
		let { a: e, b: t, c: n, d: r, e: i, f: a } = this.m, o = e * r - t * n;
		return new x(r / o, -t / o, -n / o, e / o, (n * a - i * r) / o, (t * i - e * a) / o);
	},
	setMatrix(t, n, r, i, a, o) {
		return this.m = arguments.length === 1 ? e.clone(t) : {
			a: t,
			b: n,
			c: r,
			d: i,
			e: a,
			f: o
		}, this;
	},
	getMatrix() {
		return e.clone(this.m);
	},
	getTranslate() {
		let e = this.m;
		return {
			x: e.e / e.a,
			y: e.f / e.d
		};
	},
	mergeMatrix(e) {
		return new x(y(this.m, e.m));
	},
	merge(e) {
		return this.mergeMatrix(e);
	},
	toString() {
		return this.valueOf().join(" ");
	},
	valueOf() {
		let e = this.m;
		return [
			e.a,
			e.b,
			e.c,
			e.d,
			e.e,
			e.f
		];
	},
	equals(e) {
		let t = this.m, n = e.m;
		return t.a == n.a && t.b == n.b && t.c == n.c && t.d == n.d && t.e == n.e && t.f == n.f;
	},
	transformPoint(...e) {
		return x.transformPoint(...e, this.m);
	},
	transformBox(e) {
		return x.transformBox(e, this.m);
	},
	clone() {
		return new x(this.m);
	}
});
x.parse = function(e) {
	let t, n = parseFloat;
	if (e instanceof Array) return new x({
		a: e[0],
		b: e[1],
		c: e[2],
		d: e[3],
		e: e[4],
		f: e[5]
	});
	if (t = v.exec(e)) {
		let e = t[1].split(",");
		return e.length != 6 && (e = t[1].split(" ")), new x({
			a: n(e[0]),
			b: n(e[1]),
			c: n(e[2]),
			d: n(e[3]),
			e: n(e[4]),
			f: n(e[5])
		});
	}
	return new x();
}, x.transformPoint = function(e, t, n) {
	return arguments.length === 2 && (n = t, t = e.y, e = e.x), new _(n.a * e + n.c * t + n.e, n.b * e + n.d * t + n.f);
}, x.transformBox = function(t, n) {
	let r = Number.MAX_VALUE, i = -Number.MAX_VALUE, a = Number.MAX_VALUE, o = -Number.MAX_VALUE, s = [
		[t.x, t.y],
		[t.x + t.width, t.y],
		[t.x, t.y + t.height],
		[t.x + t.width, t.y + t.height]
	], c, l, d = [];
	for (; c = s.pop();) l = x.transformPoint(c[0], c[1], n), d.push(l), r = Math.min(r, l.x), i = Math.max(i, l.x), a = Math.min(a, l.y), o = Math.max(o, l.y);
	return t = new u({
		x: r,
		y: a,
		width: i - r,
		height: o - a
	}), e.extend(t, { closurePoints: d }), t;
}, x.getCTM = function(e, t) {
	let n = {
		a: 1,
		b: 0,
		c: 0,
		d: 1,
		e: 0,
		f: 0
	}, r = e.shapeNode || e.node;
	t ||= "parent";
	function i(e, t) {
		let n;
		try {
			n = t.getScreenCTM().inverse();
		} catch {
			throw Error("Can not inverse source element' ctm.");
		}
		return n.multiply(e.getScreenCTM());
	}
	switch (t) {
		case "screen":
			n = r.getScreenCTM();
			break;
		case "doc":
		case "paper":
			n = r.getCTM();
			break;
		case "view":
		case "top":
			e.getPaper() && (n = r.getTransformToElement === void 0 ? i(r, e.getPaper().shapeNode) : r.getTransformToElement(e.getPaper().shapeNode));
			break;
		case "parent":
			e.node.parentNode && (n = r.getTransformToElement === void 0 ? i(r, e.node.parentNode) : r.getTransformToElement(e.node.parentNode));
			break;
		default: t.node && (n = r.getTransformToElement === void 0 ? i(r, t.shapeNode || t.node) : r.getTransformToElement(t.shapeNode || t.node));
	}
	return n ? new x(n.a, n.b, n.c, n.d, n.e, n.f) : new x();
};
// src/graphic/shapeevent.js
var S = c("ShapeEvent", {
	constructor(t) {
		let n = null;
		e.isObject(t.target) ? e.extend(this, t) : (this.type = t.type, n = t.target, n.correspondingUseElement && (n = n.correspondingUseElement), this.originEvent = t, this.targetShape = n.shape || n.paper || t.currentTarget && (t.currentTarget.shape || t.currentTarget.paper), t._kityParam && e.extend(this, t._kityParam));
	},
	preventDefault() {
		let e = this.originEvent;
		return e ? e.preventDefault ? (e.preventDefault(), e.cancelable) : (e.returnValue = !1, !0) : !0;
	},
	getPosition(e, t) {
		if (!this.originEvent) return null;
		let n = this.originEvent.touches ? this.originEvent.touches[t || 0] : this.originEvent, r = this.targetShape, i = r.shapeNode || r.node, a = new _(n && n.clientX || 0, n && n.clientY || 0), o = x.transformPoint(a, i.getScreenCTM().inverse());
		return x.getCTM(r, e || "view").transformPoint(o);
	},
	stopPropagation() {
		let e = this.originEvent;
		if (!e) return !0;
		e.stopPropagation ? e.stopPropagation() : e.cancelBubble = !1;
	}
}), C = {}, w = {}, T = 0;
function E(t, n, r) {
	return r = !!r, e.isString(t) && (t = t.match(/\S+/g)), e.each(t, function(e) {
		O.call(this, this.node, e, n, r);
	}, this), this;
}
function D(e, t) {
	var n;
	let r = this._EVNET_UID, i = (n = w[r]) == null ? void 0 : n[e];
	if (!i) return this;
	let a = t === void 0 ? [] : i.filter((e) => e !== t && e.handler !== t);
	return w[r][e] = a, a.length || (te(this.node, e, C[r][e]), delete w[r][e], delete C[r][e]), this;
}
function O(t, n, r, i) {
	let a = this._EVNET_UID, o = this;
	C[a] || (C[a] = {}), C[a][n] || (C[a][n] = function(t) {
		t = new S(t || window.event), e.each((w[a][n] || []).slice(), (e) => {
			var r;
			let i;
			return (r = w[a][n]) != null && r.includes(e) && (e.once && D.call(o, n, e), i = e.handler.call(o, t)), i;
		}, o);
	}), w[a] || (w[a] = {}), w[a][n] ? w[a][n].push({
		handler: r,
		once: i
	}) : (w[a][n] = [{
		handler: r,
		once: i
	}], t && "on" + n in t && ee(t, n, C[a][n]));
}
function ee(e, t, n) {
	e.addEventListener ? e.addEventListener(t, n, !1) : e.attachEvent("on" + t, n);
}
function te(e, t, n) {
	e && (e.removeEventListener ? e.removeEventListener(t, n, !1) : e.detachEvent(t, n));
}
function ne(t, n, r) {
	let i = null, a = null, o = C[t._EVNET_UID];
	o && (a = o[n], a && (i = e.extend({
		type: n,
		target: t
	}, r || {}), a.call(t, i)));
}
var k = c("EventHandler", {
	constructor() {
		this._EVNET_UID = ++T;
	},
	addEventListener(e, t) {
		return E.call(this, e, t, !1);
	},
	addOnceEventListener(e, t) {
		return E.call(this, e, t, !0);
	},
	removeEventListener(e, t) {
		return D.call(this, e, t);
	},
	on(...e) {
		return this.addEventListener(...e);
	},
	once(...e) {
		return this.addOnceEventListener(...e);
	},
	off(...e) {
		return this.removeEventListener(...e);
	},
	fire(...e) {
		return this.trigger(...e);
	},
	trigger(e, t) {
		return ne(this, e, t), this;
	}
}), A = c("ClassList", {
	constructor(e) {
		this._node = e, this._list = e.className.toString().split(" ");
	},
	_update() {
		this._node.className = this._list.join(" ");
	},
	add(e) {
		this._list.push(e), this._update();
	},
	remove(e) {
		let t = this._list.indexOf(e);
		~t && this._list.splice(t, 1), this._update();
	},
	contains(e) {
		return !!~this._list.indexOf(e);
	}
});
function j(e) {
	return e.classList ||= new A(e), e.classList;
}
var re = c("Styled", {
	addClass(e) {
		return j(this.node).add(e), this;
	},
	removeClass(e) {
		return j(this.node).remove(e), this;
	},
	hasClass(e) {
		return j(this.node).contains(e);
	},
	setStyle(e) {
		if (arguments.length == 2) return this.node.style[arguments[0]] = arguments[1], this;
		for (let t in e) e.hasOwnProperty(t) && (this.node.style[t] = e[t]);
		return this;
	}
}), M = c("Shape", {
	mixins: [
		k,
		re,
		c("Data", {
			constructor() {
				this._data = {};
			},
			setData(e, t) {
				return this._data[e] = t, this;
			},
			getData(e) {
				return this._data[e];
			},
			removeData(e) {
				return delete this._data[e], this;
			}
		})
	],
	constructor: function(e) {
		this.node = g.createNode(e), this.node.shape = this, this.transform = {
			translate: null,
			rotate: null,
			scale: null,
			matrix: null
		}, this.callMixin();
	},
	getId() {
		return this.node.id;
	},
	setId(e) {
		return this.node.id = e, this;
	},
	getNode() {
		return this.node;
	},
	getBoundaryBox() {
		let e;
		try {
			e = this.node.getBBox();
		} catch {
			e = {
				x: this.node.clientLeft,
				y: this.node.clientTop,
				width: this.node.clientWidth,
				height: this.node.clientHeight
			};
		}
		return new u(e);
	},
	getRenderBox(e) {
		let t = this.getBoundaryBox();
		return this.getTransform(e).transformBox(t);
	},
	getWidth() {
		return this.getRenderBox().width;
	},
	getHeight() {
		return this.getRenderBox().height;
	},
	getSize() {
		let e = this.getRenderBox();
		return delete e.x, delete e.y, e;
	},
	setOpacity(e) {
		return this.node.setAttribute("opacity", e), this;
	},
	getOpacity() {
		let e = this.node.getAttribute("opacity");
		return e ? +e : 1;
	},
	setVisible(e) {
		return e ? this.node.removeAttribute("display") : this.node.setAttribute("display", "none"), this;
	},
	getVisible() {
		this.node.getAttribute("display");
	},
	hasAncestor(e) {
		let t = this.container;
		for (; t;) {
			if (t === e) return !0;
			t = t.container;
		}
		return !1;
	},
	getTransform(e) {
		return x.getCTM(this, e);
	},
	clearTransform() {
		return this.node.removeAttribute("transform"), this.transform = {
			translate: null,
			rotate: null,
			scale: null,
			matrix: null
		}, this.trigger("shapeupdate", { type: "transform" }), this;
	},
	_applyTransform() {
		let t = this.transform, n = [];
		return t.translate && n.push([
			"translate(",
			t.translate,
			")"
		]), t.rotate && n.push([
			"rotate(",
			t.rotate,
			")"
		]), t.scale && n.push([
			"scale(",
			t.scale,
			")"
		]), t.matrix && n.push([
			"matrix(",
			t.matrix,
			")"
		]), this.node.setAttribute("transform", e.flatten(n).join(" ")), this;
	},
	setMatrix(e) {
		return this.transform.matrix = e, this._applyTransform();
	},
	setTranslate(...e) {
		return this.transform.translate = e[0] === null ? null : e, this._applyTransform();
	},
	setRotate(...e) {
		return this.transform.rotate = e[0] === null ? null : e, this._applyTransform();
	},
	setScale(...e) {
		return this.transform.scale = e[0] === null ? null : e, this._applyTransform();
	},
	translate(e, t) {
		let n = this.transform.matrix || new x();
		return t === void 0 && (t = 0), this.transform.matrix = n.translate(e, t), this._applyTransform();
	},
	rotate(e) {
		let t = this.transform.matrix || new x();
		return this.transform.matrix = t.rotate(e), this._applyTransform();
	},
	scale(e, t) {
		let n = this.transform.matrix || new x();
		return t === void 0 && (t = e), this.transform.matrix = n.scale(e, t), this._applyTransform();
	},
	skew(e, t) {
		let n = this.transform.matrix || new x();
		return t === void 0 && (t = e), this.transform.matrix = n.skew(e, t), this._applyTransform();
	},
	stroke(e, t) {
		return e && e.stroke ? e.stroke(this) : e ? (this.node.setAttribute("stroke", e.toString()), t && this.node.setAttribute("stroke-width", t)) : e === null && this.node.removeAttribute("stroe"), this;
	},
	fill(e) {
		return e && this.node.setAttribute("fill", e.toString()), e === null && this.node.removeAttribute("fill"), this;
	},
	setAttr(t, n) {
		let r = this;
		return e.isObject(t) && e.each(t, (e, t) => {
			r.setAttr(t, e);
		}), n == null || n === "" ? this.node.removeAttribute(t) : this.node.setAttribute(t, n), this;
	},
	getAttr(e) {
		return this.node.getAttribute(e);
	}
}), N = c("Vector", {
	base: _,
	constructor(e, t) {
		this.callBase(e, t);
	},
	square() {
		return this.x * this.x + this.y * this.y;
	},
	length() {
		return Math.sqrt(this.square());
	},
	add(e) {
		return new N(this.x + e.x, this.y + e.y);
	},
	minus(e) {
		return new N(this.x - e.x, this.y - e.y);
	},
	dot(e) {
		return this.x * e.x + this.y * e.y;
	},
	project(e) {
		return e.multipy(this.dot(e) / e.square());
	},
	normalize(e) {
		return e === void 0 && (e = 1), this.multipy(e / this.length());
	},
	multipy(e) {
		return new N(this.x * e, this.y * e);
	},
	rotate(e, t) {
		t == "rad" && (e = e / Math.PI * 180);
		let n = new x().rotate(e).transformPoint(this);
		return new N(n.x, n.y);
	},
	vertical() {
		return new N(this.y, -this.x);
	},
	reverse() {
		return this.multipy(-1);
	},
	getAngle() {
		let e = this.length();
		if (e === 0) return 0;
		let t = Math.acos(this.x / e);
		return (this.y > 0 ? 1 : -1) * 180 * t / Math.PI;
	}
});
N.fromPoints = function(e, t) {
	return new N(t.x - e.x, t.y - e.y);
}, N.fromPolar = function(...e) {
	let t = _.fromPolar(...e);
	return new N(t.x, t.y);
}, s(_, { asVector() {
	return new N(this.x, this.y);
} });
// src/graphic/geometry.js
var P = {}, ie = /([achlmrqstvz])[\s,]*((-?\d*\.?\d*(?:e[-+]?\d+)?[\s]*,?\s*)+)/gi, ae = /(-?\d*\.?\d*(?:e[-+]?\d+)?)\s*,?\s*/gi, F = {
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
function I(e) {
	let t, n, r, i, a = [];
	for (t = 0; t < e.length; t++) for (r = e[t], a.push(i = []), n = 0; n < r.length; n++) i.push(r[n]);
	return e.isUniform && (a.isUniform = !0), e.isAbsolute && (a.isAbsolute = !0), e.isCurve && (a.isCurve = !0), a;
}
function L(e, t, n) {
	function r(e, t) {
		for (let n = 0, r = e.length; n < r; n++) if (e[n] === t) return e.push(e.splice(n, 1)[0]);
	}
	function i(...a) {
		let o = a.join("␀"), s = i.cache = i.cache || {}, c = i.count = i.count || [];
		return s.hasOwnProperty(o) ? (r(c, o), n ? n(s[o]) : s[o]) : (c.length >= 1e3 && delete s[c.shift()], c.push(o), s[o] = e.apply(t, a), n ? n(s[o]) : s[o]);
	}
	return i;
}
P.pathToString = function(t) {
	if (t ||= this, typeof t == "string") return t;
	if (t instanceof Array) return t = e.flatten(t), t.join(",").replace(/,?([achlmqrstvxz]),?/gi, "$1");
}, P.parsePathString = L((e) => {
	let t = [];
	return e.replace(ie, (e, n, r) => {
		let i = [], a = n.toLowerCase();
		if (r.replace(ae, (e, t) => {
			t && i.push(+t);
		}), a == "m" && i.length > 2 && (t.push([n].concat(i.splice(0, 2))), a = "l", n = n == "m" ? "l" : "L"), a == "r") t.push([n].concat(i));
		else for (; i.length >= F[a] && (t.push([n].concat(i.splice(0, F[a]))), F[a]););
	}), t.isUniform = !0, t.toString = P.pathToString, t;
}), P.pathToAbsolute = L((e) => {
	let t = e.isUniform ? e : P.parsePathString(P.pathToString(e)), n = [], r = 0, i = 0, a = 0, o = 0, s = 0, c, l, u, d, f, p, m, h;
	for (t[0][0] == "M" && (r = +t[0][1], i = +t[0][2], a = r, o = i, s++, n[0] = [
		"M",
		r,
		i
	]), u = s, p = t.length; u < p; u++) {
		if (n.push(c = []), l = t[u], l[0] != l[0].toUpperCase()) switch (c[0] = l[0].toUpperCase(), c[0]) {
			case "A":
				c[1] = l[1], c[2] = l[2], c[3] = l[3], c[4] = l[4], c[5] = l[5], c[6] = +(l[6] + r), c[7] = +(l[7] + i);
				break;
			case "V":
				c[1] = +l[1] + i;
				break;
			case "H":
				c[1] = +l[1] + r;
				break;
			case "M":
				a = +l[1] + r, o = +l[2] + i;
				break;
			default: for (d = 1, m = l.length; d < m; d++) c[d] = +l[d] + (d % 2 ? r : i);
		}
		else for (f = 0, h = l.length; f < h; f++) c[f] = l[f];
		switch (c[0]) {
			case "Z":
				r = a, i = o;
				break;
			case "H":
				r = c[1];
				break;
			case "V":
				i = c[1];
				break;
			case "M":
				a = c[c.length - 2], o = c[c.length - 1];
				break;
			default: r = c[c.length - 2], i = c[c.length - 1];
		}
	}
	return n.isUniform = !0, n.isAbsolute = !0, n.toString = P.pathToString, n;
});
function oe(e, t, n, r, i, a, o, s, c, l) {
	let u = Math, d = u.PI, f = Math.abs, p = d * 120 / 180, m = d / 180 * (+i || 0), h = [], g, _ = function(e, t, n) {
		return {
			x: e * u.cos(n) - t * u.sin(n),
			y: e * u.sin(n) + t * u.cos(n)
		};
	}, v, y, b, x, S, C, w, T, E, D, O, ee, te, ne, k, A, j;
	l ? (E = l[0], D = l[1], w = l[2], T = l[3]) : (g = _(e, t, -m), e = g.x, t = g.y, g = _(s, c, -m), s = g.x, c = g.y, y = (e - s) / 2, b = (t - c) / 2, v = y * y / (n * n) + b * b / (r * r), v > 1 && (v = u.sqrt(v), n = v * n, r = v * r), x = n * n, S = r * r, C = (a == o ? -1 : 1) * u.sqrt(f((x * S - x * b * b - S * y * y) / (x * b * b + S * y * y))), w = C * n * b / r + (e + s) / 2, T = C * -r * y / n + (t + c) / 2, E = u.asin(((t - T) / r).toFixed(9)), D = u.asin(((c - T) / r).toFixed(9)), E = e < w ? d - E : E, D = s < w ? d - D : D, E < 0 && (E = d * 2 + E), D < 0 && (D = d * 2 + D), o && E > D && (E -= d * 2), !o && D > E && (D -= d * 2)), O = D - E, f(O) > p && (ee = D, te = s, ne = c, D = E + p * (o && D > E ? 1 : -1), s = w + n * u.cos(D), c = T + r * u.sin(D), h = oe(s, c, n, r, i, 0, o, te, ne, [
		D,
		ee,
		w,
		T
	])), O = D - E;
	let re = u.cos(E), M = u.sin(E), N = u.cos(D), P = u.sin(D), ie = u.tan(O / 4), ae = 4 / 3 * n * ie, F = 4 / 3 * r * ie, I = [e, t], L = [e + ae * M, t - F * re], R = [s + ae * P, c - F * N], z = [s, c];
	if (L[0] = 2 * I[0] - L[0], L[1] = 2 * I[1] - L[1], l) return [
		L,
		R,
		z
	].concat(h);
	for (h = [
		L,
		R,
		z
	].concat(h).join().split(","), k = [], A = 0, j = h.length; A < j; A++) k[A] = A % 2 ? _(h[A - 1], h[A], m).y : _(h[A], h[A + 1], m).x;
	return k;
}
function R(e, t, n, r, i, a) {
	let o = 1 / 3, s = 2 / 3;
	return [
		o * e + s * n,
		o * t + s * r,
		o * i + s * n,
		o * a + s * r,
		i,
		a
	];
}
P.pathToCurve = L((e) => {
	let t, n, r, i, a, o, s, c, l, u, d, f, p = [];
	for (e.isAbsolute || (e = P.pathToAbsolute(e)), t = 0; t < e.length; t++) if (r = e[t][0], i = e[t].slice(1), r == "M") a = l = o = i, p.push(e[t]);
	else {
		switch (r == "Z" && (c = !0, r = "L", i = a), s = i.slice(i.length - 2), r == "H" && (s = [i[0], o[1]], r = "L"), r == "V" && (s = [o[0], i[0]], r = "L"), (r == "S" || r == "T") && (u = [o[0] + (o[0] - l[0]), o[1] + (o[1] - l[1])]), r) {
			case "L":
				d = o, f = s;
				break;
			case "C":
				d = i.slice(0, 2), f = i.slice(2, 4);
				break;
			case "S":
				d = u.slice(), f = i.slice(0, 2);
				break;
			case "Q":
				l = i.slice(0, 2), i = R.apply(null, o.concat(i)), d = i.slice(0, 2), f = i.slice(2, 4);
				break;
			case "T":
				i = R.apply(null, o.concat(u).concat(i)), d = i.slice(0, 2), f = i.slice(2, 4);
				break;
			case "A": for (i = oe.apply(null, o.concat(i)), n = 0; n in i;) d = i.slice(n, n + 2), f = i.slice(n + 2, n + 4), s = i.slice(n + 4, n + 6), p.push(["C"].concat(d, f, s)), n += 6;
		}
		r != "A" && p.push(["C"].concat(d, f, s)), o = s, r != "Q" && (l = f), c &&= (p.push(["Z"]), !1);
	}
	return p.isUniform = !0, p.isAbsolute = !0, p.isCurve = !0, p.toString = P.pathToString, p;
});
function z(e, t) {
	function n(e) {
		return function(t, n) {
			return t + e * (n - t);
		};
	}
	let r = n(t || .5), i = e, a = i[0], o = i[1], s = i[2], c = i[3], l = i[4], u = i[5], d = i[6], f = i[7], p = r(a, s), m = r(o, c), h = r(s, l), g = r(c, u), _ = r(l, d), v = r(u, f), y = r(p, h), b = r(m, g), x = r(h, _), S = r(g, v), C = r(y, x), w = r(b, S);
	return [[
		a,
		o,
		p,
		m,
		y,
		b,
		C,
		w
	], [
		C,
		w,
		x,
		S,
		_,
		v,
		d,
		f
	]];
}
P.cutBezier = L(z), P.subBezier = function(e, t, n) {
	let r = z(e, t)[0];
	return n ? z(r, n / t)[1] : r;
}, P.pointAtBezier = function(e, t) {
	let n = z(e, t)[0], r = _.parse(n.slice(6)), i = _.parse(n.slice(4, 2)), a = N.fromPoints(i, r);
	return r.tan = t === 0 ? P.pointAtBezier(e, .01).tan : a.normalize(), r;
}, P.bezierLength = L((e) => {
	function t(e) {
		let t = l * e ** 4 + u * e ** 3 + d * e ** 2 + f * e + p;
		return t < 0 && (t = 0), t ** .5;
	}
	let n = e, r = -3 * n[0] + 9 * n[2] - 9 * n[4] + 3 * n[6], i = 6 * n[0] - 12 * n[2] + 6 * n[4], a = -3 * n[0] + 3 * n[2], o = -3 * n[1] + 9 * n[3] - 9 * n[5] + 3 * n[7], s = 6 * n[1] - 12 * n[3] + 6 * n[5], c = -3 * n[1] + 3 * n[3], l = r ** 2 + o ** 2, u = 2 * (r * i + o * s), d = 2 * (r * a + o * c) + i ** 2 + s ** 2, f = 2 * (i * a + s * c), p = a ** 2 + c ** 2;
	return (t(0) + t(1) + 4 * (t(.125) + t(.375) + t(.625) + t(.875)) + 2 * (t(.25) + t(.5) + t(.75))) / 24;
});
var se = L((e) => {
	let t, n, r, i, a, o, s = [];
	for (o = 0, t = 0, n = e.length; t < n; t++) r = e[t], r[0] == "M" ? (i = r.slice(1), s.push(null)) : r[0] == "Z" ? s.push(null) : (a = P.bezierLength(i.concat(r.slice(1))), s.push([o, o + a]), o += a, i = r.slice(4));
	return s.totalLength = o, s;
});
P.subPath = function(e, t, n) {
	let r;
	if (n ||= 0, r = t - n, r -= r | 0, n -= n | 0, t = n + r, t > 1) return P.subPath(e, 1, n).concat(P.subPath(e, t - 1));
	e.isCurve || (e = P.pathToCurve(e));
	let i = se(e), a = i.totalLength, o = a * t, s = a * (n || 0), c = [], l, u, d, f, p, m, h, g, _;
	for (l = 0, u = e.length; l < u; l++) if (e[l][0] == "M") m = e[l].slice(1), _ && c.push(e[l].slice());
	else if (e[l][0] != "Z") {
		if (d = i[l][0], f = i[l][1], p = f - d, h = m.concat(e[l].slice(1)), s > f) m = h.slice(h.length - 2);
		else {
			if (s >= d) g = P.subBezier(h, Math.min((o - d) / p, 1), (s - d) / p), _ = !0, m = g.slice(0, 2), c.push(["M"].concat(g.slice(0, 2))), c.push(["C"].concat(g.slice(2)));
			else if (o >= f) c.push(e[l].slice());
			else if (o >= d) g = P.subBezier(h, (o - d) / p), c.push(["C"].concat(g.slice(2))), _ = !1;
			else break;
			m = h.slice(h.length - 2);
		}
	}
	return c.isAbsolute = !0, c.isCurve = !0, c.isUniform = !0, c.toString = P.pathToString, c;
}, P.pointAtPath = function(e, t) {
	e.isCurve || (e = P.pathToCurve(e));
	let n = P.subPath(e, t), r = n[n.length - 1][0] == "Z" ? n[n.length - 2] : n[n.length - 1];
	r = r.slice(1);
	let i = _.parse(r.slice(4)), a = _.parse(r.slice(2, 4));
	return i.tan = N.fromPoints(a, i).normalize(), i;
}, P.pathLength = L((e) => (e.isCurve || (e = P.pathToCurve(e)), se(e).totalLength)), P.pathKeyPoints = L((e) => {
	let t, n;
	e.isCurve || (e = P.pathToCurve(e));
	let r = [];
	for (t = 0, n = e.length; t < n; t++) e[t][0] != "z" && r.push(e[t].slice(e[t].length - 2));
	return r;
});
var ce = L((e, t) => {
	e.isCurve || (e = P.pathToCurve(e)), t.isCurve || (t = P.pathToCurve(t));
	let n = I(e), r = I(t);
	n.i = 0, r.i = 0, n.o = r, r.o = n;
	function i(e, t) {
		return e[t || e.i] && e[t || e.i][0];
	}
	function a(e, t) {
		return e[t || e.i] && e[t || e.i].slice(1);
	}
	function o(e, t) {
		let n = a(e, t);
		return n && n.slice(-2);
	}
	function s(e) {
		return i(e) == "Z" && (e.splice(e.i, 1), !0);
	}
	function c(e) {
		return i(e) == "M" && (e.o.splice(e.o.i, 0, ["M"].concat(o(e.o, e.o.i - 1))), e.i++, e.o.i++, !0);
	}
	function l(e) {
		let t, n = 1;
		for (; !t;) t = o(e, e.length - n++);
		for (e.o.i = e.i; e.length < e.o.length;) s(e.o) || c(e.o) || (e.push(["C"].concat(t, t, t)), e.i++, e.o.i++);
	}
	for (; n.i < n.length && r.i < r.length;) s(n) || s(r) || (i(n) == i(r) ? (n.i++, r.i++) : c(n) || c(r) || (n.i++, r.i++));
	return n.i == n.length && l(n), r.i == r.length && l(r), delete n.i, delete n.o, delete r.i, delete r.o, [n, r];
});
P.alignCurve = ce, P.pathTween = function(e, t, n) {
	if (n === 0) return e;
	if (n === 1) return t;
	let r = ce(e, t), i = [], a, o, s;
	for (e = r[0], t = r[1], o = 0; o < e.length; o++) for (i.push(a = []), a.push(e[o][0]), s = 1; s < e[o].length; s++) a.push(e[o][s] + n * (t[o][s] - e[o][s]));
	return i.isUniform = i.isCurve = i.isAbsolute = !0, i;
}, P.transformPath = L((e, t) => {
	let n, r, i, a;
	e.isCurve || (e = P.pathToCurve(e));
	let o = [];
	for (n = 0, r = e.length; n < r; n++) for (o.push([e[n][0]]), i = 1; i < e[n].length; i += 2) a = e[n].slice(i, i + 2), a = t.transformPoint(_.parse(a)), o.push(a);
	return o;
}), s(x, { transformPath(e) {
	return P.transformPath(e, this);
} });
// src/graphic/path.js
var le = c("PathDrawer", {
	constructor(e) {
		this.segment = [], this.path = e, this.__clear = !1;
	},
	getPath() {
		return this.path;
	},
	redraw() {
		return this._transation = this._transation || [], this.clear();
	},
	done() {
		let e = this._transation;
		return this._transation = null, this.push(e), this;
	},
	clear() {
		return this._transation ? this._transation = [] : this.path.setPathData("M 0 0"), this._clear = !0, this;
	},
	push(...e) {
		let t;
		return this._transation ? (this._transation.push(e), this) : (this._clear ? (t = "", this._clear = !1) : t = this.path.getPathData(), t ||= "", this.path.setPathData(t + P.pathToString(e)), this);
	},
	moveTo(...e) {
		return this.push("M", e);
	},
	moveBy(...e) {
		return this.push("m", e);
	},
	lineTo(...e) {
		return this.push("L", e);
	},
	lineBy(...e) {
		return this.push("l", e);
	},
	arcTo(...e) {
		return this.push("A", e);
	},
	arcBy(...e) {
		return this.push("a", e);
	},
	carcTo(e, ...t) {
		return this.push("A", [
			e,
			e,
			0,
			...t
		]);
	},
	carcBy(e, ...t) {
		return this.push("a", [
			e,
			e,
			0,
			...t
		]);
	},
	bezierTo(...e) {
		return this.push("C", e);
	},
	bezierBy(...e) {
		return this.push("c", e);
	},
	close() {
		return this.push("z");
	}
}), B = c("Path", {
	base: M,
	constructor(e) {
		this.callBase("path"), e && this.setPathData(e), this.node.setAttribute("fill", g.defaults.fill), this.node.setAttribute("stroke", g.defaults.stroke);
	},
	setPathData(e) {
		return e ||= "M0,0", this.pathdata = P.pathToString(e), this.node.setAttribute("d", this.pathdata), this.trigger("shapeupdate", { type: "pathdata" }), this;
	},
	getPathData() {
		return this.pathdata || "";
	},
	getDrawer() {
		return new le(this);
	},
	isClosed() {
		let e = this.getPathData();
		return !!~e.indexOf("z") || !!~e.indexOf("Z");
	}
}), ue = c("Bezier", {
	mixins: [p],
	base: B,
	constructor(e) {
		this.callBase(), e ||= [], this.changeable = !0, this.setBezierPoints(e);
	},
	getBezierPoints() {
		return this.getPoints();
	},
	setBezierPoints(e) {
		return this.setPoints(e);
	},
	onContainerChanged() {
		this.changeable && this.update();
	},
	update() {
		let e = null, t = this.getBezierPoints();
		if (t.length < 2) return;
		e = this.getDrawer(), e.clear();
		let n = t[0].getVertex(), r = null, i = null;
		e.moveTo(n.x, n.y);
		for (let a = 1, o = t.length; a < o; a++) n = t[a].getVertex(), i = t[a].getBackward(), r = t[a - 1].getForward(), e.bezierTo(r.x, r.y, i.x, i.y, n.x, n.y);
		return this;
	}
}), V = c("ShapePoint", {
	base: _,
	constructor(e, t) {
		this.callBase(e, t);
	},
	setX(e) {
		return this.setPoint(e, this.y);
	},
	setY(e) {
		return this.setPoint(this.x, e);
	},
	setPoint(e, t) {
		return this.x = e, this.y = t, this.update(), this;
	},
	getPoint() {
		return this;
	},
	update() {
		return this.container && this.container.update && this.container.update(), this;
	}
}), de = c("BezierPoint", {
	constructor(e, t, n) {
		this.vertex = new V(e, t), this.forward = new V(e, t), this.backward = new V(e, t), this.setSmooth(n === void 0 || n), this.setSymReflaction(!0);
	},
	clone() {
		let e = new de(), t = null;
		return t = this.getVertex(), e.setVertex(t.x, t.y), t = this.getForward(), e.setForward(t.x, t.y), t = this.getBackward(), e.setBackward(t.x, t.y), e.setSymReflaction(this.isSymReflaction), e.setSmooth(this.isSmooth()), e;
	},
	setVertex(e, t) {
		return this.vertex.setPoint(e, t), this.update(), this;
	},
	moveTo(e, t) {
		let n = this.forward.getPoint(), r = this.backward.getPoint(), i = this.vertex.getPoint(), a = {
			left: e - i.x,
			top: t - i.y
		};
		this.forward.setPoint(n.x + a.left, n.y + a.top), this.backward.setPoint(r.x + a.left, r.y + a.top), this.vertex.setPoint(e, t), this.update();
	},
	setForward(e, t) {
		return this.forward.setPoint(e, t), this.smooth && this.updateAnother(this.forward, this.backward), this.update(), this.lastControlPointSet = this.forward, this;
	},
	setBackward(e, t) {
		return this.backward.setPoint(e, t), this.smooth && this.updateAnother(this.backward, this.forward), this.update(), this.lastControlPointSet = this.backward, this;
	},
	setSymReflaction(e) {
		return this.symReflaction = e, this.smooth && this.setSmooth(!0), this;
	},
	isSymReflaction() {
		return this.symReflaction;
	},
	updateAnother(e, t) {
		let n = this.getVertex(), r = N.fromPoints(e.getPoint(), n), i = N.fromPoints(n, t.getPoint());
		return i = r.normalize(this.isSymReflaction() ? r.length() : i.length()), t.setPoint(n.x + i.x, n.y + i.y), this;
	},
	setSmooth(e) {
		let t;
		return this.smooth = !!e, this.smooth && (t = this.lastControlPointSet) && this.updateAnother(t, t == this.forward ? this.backward : this.forward), this;
	},
	isSmooth() {
		return this.smooth;
	},
	getVertex() {
		return this.vertex.getPoint();
	},
	getForward() {
		return this.forward.getPoint();
	},
	getBackward() {
		return this.backward.getPoint();
	},
	update() {
		if (!this.container) return this;
		this.container.update && this.container.update(this);
	}
}), fe = c("Ellipse", {
	base: B,
	constructor(e, t, n, r) {
		this.callBase(), this.rx = e || 0, this.ry = t || 0, this.cx = n || 0, this.cy = r || 0, this.update();
	},
	update() {
		let e = this.rx, t = this.ry, n = this.cx + e, r = this.cx - e, i = this.cy, a = this.getDrawer();
		return a.clear(), a.moveTo(n, i), a.arcTo(e, t, 0, 1, 1, r, i), a.arcTo(e, t, 0, 1, 1, n, i), this;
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
		return new _(this.cx, this.cy);
	},
	getCenterX() {
		return this.cx;
	},
	getCenterY() {
		return this.cy;
	},
	setRadius(e, t) {
		return this.rx = e, this.ry = t, this.update();
	},
	setRadiusX(e) {
		return this.rx = e, this.update();
	},
	setRadiusY(e) {
		return this.ry = e, this.update();
	},
	setCenter(e, t) {
		if (arguments.length == 1) {
			let n = _.parse(arguments[0]);
			e = n.x, t = n.y;
		}
		return this.cx = e, this.cy = t, this.update();
	},
	setCenterX(e) {
		return this.cx = e, this.update();
	},
	setCenterY(e) {
		return this.cy = e, this.update();
	}
}), pe = c("Circle", {
	base: fe,
	constructor(e, t, n) {
		this.callBase(e, e, t, n);
	},
	getRadius() {
		return this.getRadiusX();
	},
	setRadius(e) {
		return this.callBase(e, e);
	}
}), H = c("ShapeContainer", {
	base: f,
	isShapeContainer: !0,
	handleAdd(e, t) {
		let n = this.getShapeNode();
		n.insertBefore(e.node, n.childNodes[t] || null), e.trigger("add", { container: this }), e.notifyTreeModification && e.notifyTreeModification("treeadd", this);
	},
	handleRemove(e, t) {
		this.getShapeNode().removeChild(e.node), e.trigger("remove", { container: this }), e.notifyTreeModification && e.notifyTreeModification("treeremove", this);
	},
	notifyTreeModification(e, t) {
		this.eachItem((n, r) => {
			r.notifyTreeModification && r.notifyTreeModification(e, t), r.trigger(e, { container: t });
		});
	},
	getShape(e) {
		return this.getItem(e);
	},
	addShape(e, t) {
		return this.addItem(e, t);
	},
	put(e) {
		return this.addShape(e), e;
	},
	appendShape(e) {
		return this.addShape(e);
	},
	prependShape(e) {
		return this.addShape(e, 0);
	},
	replaceShape(e, t) {
		let n = this.indexOf(t);
		if (n !== -1) return this.removeShape(n), this.addShape(e, n), this;
	},
	addShapeBefore(e, t) {
		let n = this.indexOf(t);
		return this.addShape(e, n);
	},
	addShapeAfter(e, t) {
		let n = this.indexOf(t);
		return this.addShape(e, n === -1 ? void 0 : n + 1);
	},
	addShapes(e) {
		return this.addItems(e);
	},
	removeShape(e) {
		return this.removeItem(e);
	},
	getShapes() {
		return this.getItems();
	},
	getShapesByType(t) {
		let n = [];
		function r(i) {
			t.toLowerCase() == i.getType().toLowerCase() && n.push(i), i.isShapeContainer && e.each(i.getShapes(), (e) => {
				r(e);
			});
		}
		return r(this), n;
	},
	getShapeById(e) {
		return this.getShapeNode().getElementById(e).shape;
	},
	arrangeShape(e, t) {
		return this.removeShape(e).addShape(e, t);
	},
	getShapeNode() {
		return this.shapeNode || this.node;
	}
});
s(M, {
	bringTo(e) {
		return this.container.arrangeShape(this, e), this;
	},
	bringFront() {
		return this.bringTo(this.container.indexOf(this) + 1);
	},
	bringBack() {
		return this.bringTo(this.container.indexOf(this) - 1);
	},
	bringTop() {
		return this.container.removeShape(this).addShape(this), this;
	},
	bringRear() {
		return this.bringTo(0);
	},
	bringRefer(e, t) {
		return e.container && (this.remove && this.remove(), e.container.addShape(this, e.container.indexOf(e) + (t || 0))), this;
	},
	bringAbove(e) {
		return this.bringRefer(e);
	},
	bringBelow(e) {
		return this.bringRefer(e, 1);
	},
	replaceBy(e) {
		return this.container && (e.bringAbove(this), this.remove()), this;
	}
});
// src/graphic/clip.js
var me = c("Clip", {
	base: M,
	mixins: [H],
	constructor(e) {
		this.callBase("clipPath", e);
	},
	clip(e) {
		return e.getNode().setAttribute("clip-path", this), this;
	}
});
s(M, { clipWith(e) {
	return e instanceof M && (e = new me(e.getPaper()).addShape(e)), e.clip(this), this;
} });
// src/graphic/standardcolor.js
var U = {
	COLOR_STANDARD: {
		aliceblue: "#f0f8ff",
		antiquewhite: "#faebd7",
		aqua: "#00ffff",
		aquamarine: "#7fffd4",
		azure: "#f0ffff",
		beige: "#f5f5dc",
		bisque: "#ffe4c4",
		black: "#000000",
		blanchedalmond: "#ffebcd",
		blue: "#0000ff",
		blueviolet: "#8a2be2",
		brown: "#a52a2a",
		burlywood: "#deb887",
		cadetblue: "#5f9ea0",
		chartreuse: "#7fff00",
		chocolate: "#d2691e",
		coral: "#ff7f50",
		cornflowerblue: "#6495ed",
		cornsilk: "#fff8dc",
		crimson: "#dc143c",
		cyan: "#00ffff",
		darkblue: "#00008b",
		darkcyan: "#008b8b",
		darkgoldenrod: "#b8860b",
		darkgray: "#a9a9a9",
		darkgreen: "#006400",
		darkgrey: "#a9a9a9",
		darkkhaki: "#bdb76b",
		darkmagenta: "#8b008b",
		darkolivegreen: "#556b2f",
		darkorange: "#ff8c00",
		darkorchid: "#9932cc",
		darkred: "#8b0000",
		darksalmon: "#e9967a",
		darkseagreen: "#8fbc8f",
		darkslateblue: "#483d8b",
		darkslategray: "#2f4f4f",
		darkslategrey: "#2f4f4f",
		darkturquoise: "#00ced1",
		darkviolet: "#9400d3",
		deeppink: "#ff1493",
		deepskyblue: "#00bfff",
		dimgray: "#696969",
		dimgrey: "#696969",
		dodgerblue: "#1e90ff",
		firebrick: "#b22222",
		floralwhite: "#fffaf0",
		forestgreen: "#228b22",
		fuchsia: "#ff00ff",
		gainsboro: "#dcdcdc",
		ghostwhite: "#f8f8ff",
		gold: "#ffd700",
		goldenrod: "#daa520",
		gray: "#808080",
		green: "#008000",
		greenyellow: "#adff2f",
		grey: "#808080",
		honeydew: "#f0fff0",
		hotpink: "#ff69b4",
		indianred: "#cd5c5c",
		indigo: "#4b0082",
		ivory: "#fffff0",
		khaki: "#f0e68c",
		lavender: "#e6e6fa",
		lavenderblush: "#fff0f5",
		lawngreen: "#7cfc00",
		lemonchiffon: "#fffacd",
		lightblue: "#add8e6",
		lightcoral: "#f08080",
		lightcyan: "#e0ffff",
		lightgoldenrodyellow: "#fafad2",
		lightgray: "#d3d3d3",
		lightgreen: "#90ee90",
		lightgrey: "#d3d3d3",
		lightpink: "#ffb6c1",
		lightsalmon: "#ffa07a",
		lightseagreen: "#20b2aa",
		lightskyblue: "#87cefa",
		lightslategray: "#778899",
		lightslategrey: "#778899",
		lightsteelblue: "#b0c4de",
		lightyellow: "#ffffe0",
		lime: "#00ff00",
		limegreen: "#32cd32",
		linen: "#faf0e6",
		magenta: "#ff00ff",
		maroon: "#800000",
		mediumaquamarine: "#66cdaa",
		mediumblue: "#0000cd",
		mediumorchid: "#ba55d3",
		mediumpurple: "#9370db",
		mediumseagreen: "#3cb371",
		mediumslateblue: "#7b68ee",
		mediumspringgreen: "#00fa9a",
		mediumturquoise: "#48d1cc",
		mediumvioletred: "#c71585",
		midnightblue: "#191970",
		mintcream: "#f5fffa",
		mistyrose: "#ffe4e1",
		moccasin: "#ffe4b5",
		navajowhite: "#ffdead",
		navy: "#000080",
		oldlace: "#fdf5e6",
		olive: "#808000",
		olivedrab: "#6b8e23",
		orange: "#ffa500",
		orangered: "#ff4500",
		orchid: "#da70d6",
		palegoldenrod: "#eee8aa",
		palegreen: "#98fb98",
		paleturquoise: "#afeeee",
		palevioletred: "#db7093",
		papayawhip: "#ffefd5",
		peachpuff: "#ffdab9",
		peru: "#cd853f",
		pink: "#ffc0cb",
		plum: "#dda0dd",
		powderblue: "#b0e0e6",
		purple: "#800080",
		red: "#ff0000",
		rosybrown: "#bc8f8f",
		royalblue: "#4169e1",
		saddlebrown: "#8b4513",
		salmon: "#fa8072",
		sandybrown: "#f4a460",
		seagreen: "#2e8b57",
		seashell: "#fff5ee",
		sienna: "#a0522d",
		silver: "#c0c0c0",
		skyblue: "#87ceeb",
		slateblue: "#6a5acd",
		slategray: "#708090",
		slategrey: "#708090",
		snow: "#fffafa",
		springgreen: "#00ff7f",
		steelblue: "#4682b4",
		tan: "#d2b48c",
		teal: "#008080",
		thistle: "#d8bfd8",
		tomato: "#ff6347",
		turquoise: "#40e0d0",
		violet: "#ee82ee",
		wheat: "#f5deb3",
		white: "#ffffff",
		whitesmoke: "#f5f5f5",
		yellow: "#ffff00"
	},
	EXTEND_STANDARD: {}
}, W = {}, G = c("Color", {
	constructor() {
		let t = null;
		typeof arguments[0] == "string" ? (t = W.parseToValue(arguments[0]), t === null && (t = {
			r: 0,
			g: 0,
			b: 0,
			h: 0,
			s: 0,
			l: 0,
			a: 1
		})) : (t = {
			r: arguments[0] | 0,
			g: arguments[1] | 0,
			b: arguments[2] | 0,
			a: arguments[3] === void 0 ? 1 : parseFloat(arguments[3])
		}, t = W.overflowFormat(t), t = e.extend(t, W.rgbValueToHslValue(t))), this._color = t;
	},
	set(t, n) {
		if (!G._MAX_VALUE[t]) throw Error("Color set(): Illegal parameter");
		return t !== "a" && (n = Math.floor(n)), t == "h" && (n = (n + 360) % 360), this._color[t] = Math.max(G._MIN_VALUE[t], Math.min(G._MAX_VALUE[t], n)), "rgb".indexOf(t) === -1 ? "hsl".indexOf(t) !== -1 && (this._color = e.extend(this._color, W.hslValueToRGBValue(this._color))) : this._color = e.extend(this._color, W.rgbValueToHslValue(this._color)), this;
	},
	inc(e, t) {
		return t = this.get(e) + t, e == "h" ? t = (t + 360) % 360 : (t = Math.min(G._MAX_VALUE[e], t), t = Math.max(G._MIN_VALUE[e], t)), this.clone().set(e, t);
	},
	dec(e, t) {
		return this.inc(e, -t);
	},
	clone() {
		return new G(this.toRGBA());
	},
	get(e) {
		return G._MAX_VALUE[e] ? this._color[e] : null;
	},
	getValues() {
		return e.clone(this._color);
	},
	valueOf() {
		return this.getValues();
	},
	toRGB() {
		return W.toString(this._color, "rgb");
	},
	toRGBA() {
		return W.toString(this._color, "rgba");
	},
	toHEX() {
		return W.toString(this._color, "hex");
	},
	toHSL() {
		return W.toString(this._color, "hsl");
	},
	toHSLA() {
		return W.toString(this._color, "hsla");
	},
	toString() {
		return this._color.a === 1 ? this.toRGB() : this.toRGBA();
	}
});
e.extend(G, {
	_MAX_VALUE: {
		r: 255,
		g: 255,
		b: 255,
		h: 360,
		s: 100,
		l: 100,
		a: 1
	},
	_MIN_VALUE: {
		r: 0,
		g: 0,
		b: 0,
		h: 0,
		s: 0,
		l: 0,
		a: 0
	},
	R: "r",
	G: "g",
	B: "b",
	H: "h",
	S: "s",
	L: "l",
	A: "a",
	parse(t) {
		let n;
		return e.isString(t) && (n = W.parseToValue(t)), e.isObject(t) && "r" in t && (n = t), n === null ? new G() : new G(n.r, n.g, n.b, n.a);
	},
	createHSL(e, t, n) {
		return G.createHSLA(e, t, n, 1);
	},
	createHSLA(e, t, n, r) {
		let i = null;
		return t += "%", n += "%", i = [
			"hsla(" + e,
			t,
			n,
			r + ")"
		], G.parse(i.join(", "));
	},
	createRGB(e, t, n) {
		return G.createRGBA(e, t, n, 1);
	},
	createRGBA(e, t, n, r) {
		return new G(e, t, n, r);
	}
}), e.extend(W, {
	parseToValue(e) {
		let t = {};
		if (e = U.EXTEND_STANDARD[e] || U.COLOR_STANDARD[e] || e, /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e)) t = W.hexToValue(e);
		else if (/^(rgba?)/i.test(e)) t = W.rgbaToValue(e);
		else if (/^(hsla?)/i.test(e)) t = W.hslaToValue(e);
		else return null;
		return W.overflowFormat(t);
	},
	hexToValue(t) {
		let n = {};
		return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t) ? (t = RegExp.$1.split(""), e.each([
			"r",
			"g",
			"b"
		], (e, r) => {
			t.length === 3 ? n[e] = W.toNumber(t[r] + t[r]) : n[e] = W.toNumber(t[r * 2] + t[r * 2 + 1]);
		}), n = e.extend(n, W.rgbValueToHslValue(n)), n.a = 1, n) : null;
	},
	rgbaToValue(t) {
		let n = {}, r = !1;
		return /^(rgba?)/i.test(t) ? (r = RegExp.$1.length === 4, t = t.replace(/^rgba?/i, "").replace(/\s+/g, "").replace(/[^0-9,.]/g, "").split(","), e.each([
			"r",
			"g",
			"b"
		], (e, r) => {
			n[e] = t[r] | 0;
		}), n = e.extend(n, W.rgbValueToHslValue(n)), n.a = r ? parseFloat(t[3]) : 1, n) : null;
	},
	hslaToValue(t) {
		let n = {}, r = !1;
		return /^(hsla?)/i.test(t) ? (r = RegExp.$1.length === 4, t = t.replace(/^hsla?/i, "").replace(/\s+/g, "").replace(/[^0-9,.]/g, "").split(","), n.h = t[0] | 0, n.s = t[1] | 0, n.l = t[2] | 0, n = e.extend(n, W.hslValueToRGBValue(n)), n = W.hslValueToRGBValue(n), n.a = r ? parseFloat(t[3]) : 1, n) : null;
	},
	hslValueToRGBValue(t) {
		function n(e, t, n) {
			return n < 0 ? n += 1 : n > 1 && --n, 6 * n < 1 ? e + (t - e) * 6 * n : 2 * n < 1 ? t : 3 * n < 2 ? e + (t - e) * ((2 / 3 - n) * 6) : e;
		}
		let r = null, i = null, a = {};
		return t = e.extend({}, t), t.h /= 360, t.s /= 100, t.l /= 100, t.s === 0 ? a.r = a.g = a.b = t.l : (r = t.l < .5 ? t.l * (1 + t.s) : t.l + t.s - t.l * t.s, i = 2 * t.l - r, a.r = n(i, r, t.h + 1 / 3), a.g = n(i, r, t.h), a.b = n(i, r, t.h - 1 / 3)), a.r = Math.min(Math.round(a.r * 255), 255), a.g = Math.min(Math.round(a.g * 255), 255), a.b = Math.min(Math.round(a.b * 255), 255), a;
	},
	rgbValueToHslValue(t) {
		let n = null, r = null, i = {};
		return t = e.extend({}, t), t.r /= 255, t.g /= 255, t.b /= 255, n = Math.max(t.r, t.g, t.b), r = Math.min(t.r, t.g, t.b), n === r ? i.h = 0 : n === t.r ? i.h = t.g >= t.b ? 60 * (t.g - t.b) / (n - r) : 60 * (t.g - t.b) / (n - r) + 360 : n === t.g ? i.h = 60 * (t.b - t.r) / (n - r) + 120 : n === t.b && (i.h = 60 * (t.r - t.g) / (n - r) + 240), i.l = (n + r) / 2, i.s = i.l === 0 || n === r ? 0 : i.l > 0 && i.l <= .5 ? (n - r) / (n + r) : (n - r) / (2 - n - r), i.h = Math.round(i.h), i.s = Math.round(i.s * 100), i.l = Math.round(i.l * 100), i;
	},
	toString(t, n) {
		let r = [];
		return t = e.extend({}, t), n.indexOf("hsl") !== -1 && (t.s += "%", t.l += "%"), n === "hex" ? (r.push(W.toHexValue(+t.r)), r.push(W.toHexValue(+t.g)), r.push(W.toHexValue(+t.b)), ("#" + r.join("")).toLowerCase()) : (e.each(n.split(""), (e) => {
			r.push(t[e]);
		}), (n + "(" + r.join(", ") + ")").toLowerCase());
	},
	toNumber(e) {
		return Number("0x" + e) | 0;
	},
	toHexValue(e) {
		let t = e.toString(16);
		return t.length === 1 ? "0" + t : t;
	},
	overflowFormat(t) {
		let n = e.extend({}, t);
		return e.each("rgba".split(""), (e) => {
			n.hasOwnProperty(e) && (n[e] = Math.min(G._MAX_VALUE[e], n[e]), n[e] = Math.max(G._MIN_VALUE[e], n[e]));
		}), n;
	}
});
// src/graphic/curve.js
var he = {
	getCurvePanLines(e, t) {
		let n = he.getCenterPoints(e), r = he.getPanLine(e.length, n);
		return he.getMovedPanLines(e, r, t);
	},
	getCenterPoints(e) {
		let t = {}, n = null;
		for (let r = 0, i = 0, a = e.length; r < a; r++) i = r === a - 1 ? 0 : r + 1, n = r + "," + i, t[n] = {
			x: (e[r].x + e[i].y) / 2,
			y: (e[r].x + e[i].y) / 2
		};
		return t;
	},
	getPanLine(e, t) {
		let n = {}, r = null;
		for (let i = 0, a; i < e; i++) {
			let o = null, s = null;
			a = (i + 1) % e, r = a, o = t[i + "," + a], i = a, a = (i + 1) % e, s = t[i + "," + a], n[r] = {
				points: [{
					x: o.x,
					y: o.y
				}, {
					x: s.x,
					y: s.y
				}],
				center: {
					x: (o.x + s.x) / 2,
					y: (o.y + s.y) / 2
				}
			}, i = (r + e - 1) % e;
		}
		return n;
	},
	getMovedPanLines(t, n, r) {
		let i = {};
		return e.each(t, (t, a) => {
			let o = n[a], s = o.center, c = {
				x: s.x - t.x,
				y: s.y - t.y
			}, l = i[a] = {
				points: [],
				center: {
					x: t.x,
					y: t.y
				}
			};
			e.each(o.points, (e, t) => {
				let n = {
					x: e.x - c.x,
					y: e.y - c.y
				}, i = l.center, a = n.x - i.x, o = n.y - i.y;
				n.x = i.x + r * a, n.y = i.y + r * o, l.points.push(n);
			});
		}), i;
	}
}, ge = c("Curve", {
	base: B,
	mixins: [p],
	constructor(e, t) {
		this.callBase(), this.setPoints(e || []), this.closeState = !!t, this.changeable = !0, this.smoothFactor = 1, this.update();
	},
	onContainerChanged() {
		this.changeable && this.update();
	},
	setSmoothFactor(e) {
		return this.smoothFactor = e < 0 ? 0 : e, this.update(), this;
	},
	getSmoothFactor() {
		return this.smoothFactor;
	},
	update() {
		let e = this.getPoints(), t = null, n = this.getDrawer(), r = null, i = null, a = null;
		if (n.clear(), e.length === 0 || (n.moveTo(e[0]), e.length === 1)) return this;
		if (e.length === 2) return n.lineTo(e[1]), this;
		t = he.getCurvePanLines(e, this.getSmoothFactor());
		for (let o = 1, s = e.length; o < s; o++) r = t[o].center, i = this.closeState || o != s - 1 ? t[o].points[0] : t[o].center, a = this.closeState || o != 1 ? t[o - 1].points[1] : t[o - 1].center, n.bezierTo(a.x, a.y, i.x, i.y, r.x, r.y);
		return this.closeState && (r = t[0].center, i = t[0].points[0], a = t[e.length - 1].points[1], n.bezierTo(a.x, a.y, i.x, i.y, r.x, r.y)), this;
	},
	close() {
		return this.closeState = !0, this.update();
	},
	open() {
		return this.closeState = !1, this.update();
	},
	isClose() {
		return !!this.closeState;
	}
}), _e = c("Group", {
	mixins: [H],
	base: M,
	constructor: function() {
		this.callBase("g");
	}
}), ve = c("Resource", {
	constructor(e, t) {
		this.callBase(), this.node = g.createNode(e), t && t.addResource(this);
	},
	toString() {
		return "url(#" + this.node.id + ")";
	}
}), ye = c("GradientBrush", {
	base: ve,
	constructor(e, t) {
		this.callBase(e, t), this.stops = [];
	},
	addStop(e, t, n) {
		let r = g.createNode("stop");
		return t instanceof G || (t = G.parse(t)), n === void 0 && (n = t.get("a")), r.setAttribute("offset", e), r.setAttribute("stop-color", t.toRGB()), n < 1 && r.setAttribute("stop-opacity", n), this.node.appendChild(r), this;
	}
}), be = c("HyperLink", {
	mixins: [H],
	base: M,
	constructor(e) {
		this.callBase("a"), this.setHref(e);
	},
	setHref(e) {
		return this.node.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e), this;
	},
	getHref() {
		return this.node.getAttributeNS("xlink:href");
	},
	setTarget(e) {
		return this.node.setAttribute("target", e), this;
	},
	getTarget() {
		return this.node.getAttribute("target");
	}
}), xe = c("Image", {
	base: M,
	constructor(e, t, n, r, i) {
		this.callBase("image"), this.url = e, this.width = t || 0, this.height = n || 0, this.x = r || 0, this.y = i || 0, this.update();
	},
	update() {
		return this.node.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", this.url), this.node.setAttribute("x", this.x), this.node.setAttribute("y", this.y), this.node.setAttribute("width", this.width), this.node.setAttribute("height", this.height), this;
	},
	setUrl(e) {
		return this.url = e === "" ? null : e, this.update();
	},
	getUrl() {
		return this.url;
	},
	setWidth(e) {
		return this.width = e, this.update();
	},
	getWidth() {
		return this.width;
	},
	setHeight(e) {
		return this.height = e, this.update();
	},
	getHeight() {
		return this.height;
	},
	setX(e) {
		return this.x = e, this.update();
	},
	getX() {
		return this.x;
	},
	setY(e) {
		return this.y = e, this.update();
	},
	getY() {
		return this.y;
	}
}), Se = c("Line", {
	base: B,
	constructor(e, t, n, r) {
		this.callBase(), this.point1 = {
			x: e || 0,
			y: t || 0
		}, this.point2 = {
			x: n || 0,
			y: r || 0
		}, this.update();
	},
	setPoint1(e, t) {
		return this.point1.x = e, this.point1.y = t, this.update();
	},
	setPoint2(e, t) {
		return this.point2.x = e, this.point2.y = t, this.update();
	},
	getPoint1() {
		return {
			x: this.point1.x,
			y: this.point1.y
		};
	},
	getPoint2() {
		return {
			x: this.point2.x,
			y: this.point2.y
		};
	},
	update() {
		let e = this.getDrawer();
		return e.clear(), e.moveTo(this.point1.x, this.point1.y), e.lineTo(this.point2.x, this.point2.y), this;
	}
}), Ce = c("LinearGradientBrush", {
	base: ye,
	constructor(e) {
		this.callBase("linearGradient", e), this.setStartPosition(0, 0), this.setEndPosition(1, 0);
	},
	setStartPosition(e, t) {
		return this.node.setAttribute("x1", e), this.node.setAttribute("y1", t), this;
	},
	setEndPosition(e, t) {
		return this.node.setAttribute("x2", e), this.node.setAttribute("y2", t), this;
	},
	getStartPosition() {
		return {
			x: +this.node.getAttribute("x1"),
			y: +this.node.getAttribute("y1")
		};
	},
	getEndPosition() {
		return {
			x: +this.node.getAttribute("x2"),
			y: +this.node.getAttribute("y2")
		};
	}
}), we = c("Mask", {
	base: M,
	mixins: [H],
	constructor() {
		this.callBase("mask");
	},
	mask(e) {
		return e.getNode().setAttribute("mask", "url(#" + this.getId() + ")"), this;
	}
});
s(M, { maskWith(e) {
	return e.mask(this), this;
} });
// src/graphic/viewbox.js
var Te = c("ViewBox", {
	getViewBox() {
		let e = this.node.getAttribute("viewBox");
		return e === null ? {
			x: 0,
			y: 0,
			width: this.node.clientWidth || this.node.parentNode.clientWidth,
			height: this.node.clientHeight || this.node.parentNode.clientHeight
		} : (e = e.split(" "), {
			x: +e[0],
			y: +e[1],
			width: +e[2],
			height: +e[3]
		});
	},
	setViewBox(e, t, n, r) {
		return this.node.setAttribute("viewBox", [
			e,
			t,
			n,
			r
		].join(" ")), this;
	}
}), Ee = c("Marker", {
	base: ve,
	mixins: [H, Te],
	constructor() {
		this.callBase("marker"), this.setOrient("auto");
	},
	setRef(e, t) {
		return arguments.length === 1 && (t = e.y, e = e.x), this.node.setAttribute("refX", e), this.node.setAttribute("refY", t), this;
	},
	getRef() {
		return new _(+this.node.getAttribute("refX"), +this.node.getAttribute("refY"));
	},
	setWidth(e) {
		return this.node.setAttribute("markerWidth", this.width = e), this;
	},
	setOrient(e) {
		return this.node.setAttribute("orient", this.orient = e), this;
	},
	getOrient() {
		return this.orient;
	},
	getWidth() {
		return +this.width;
	},
	setHeight(e) {
		return this.node.setAttribute("markerHeight", this.height = e), this;
	},
	getHeight() {
		return +this.height;
	}
});
s(B, { setMarker(e, t) {
	return t ||= "end", e ? this.node.setAttribute("marker-" + t, e.toString()) : this.node.removeAttribute("marker-" + t), this;
} });
// src/graphic/palette.js
var De = c("Palette", {
	constructor() {
		this.color = {};
	},
	get(e) {
		let t = this.color[e] || U.EXTEND_STANDARD[e] || U.COLOR_STANDARD[e] || "";
		return t ? new G(t) : null;
	},
	getColorValue(e) {
		return this.color[e] || U.EXTEND_STANDARD[e] || U.COLOR_STANDARD[e] || "";
	},
	add(e, t) {
		return typeof t == "string" ? this.color[e] = new G(t).toRGBA() : this.color[e] = t.toRGBA(), t;
	},
	remove(e) {
		return this.color.hasOwnProperty(e) ? (delete this.color[e], !0) : !1;
	}
});
e.extend(De, {
	getColor(e) {
		let t = U.EXTEND_STANDARD[e] || U.COLOR_STANDARD[e];
		return t ? new G(t) : null;
	},
	getColorValue(e) {
		return U.EXTEND_STANDARD[e] || U.COLOR_STANDARD[e] || "";
	},
	addColor(e, t) {
		return typeof t == "string" ? U.EXTEND_STANDARD[e] = new G(t).toRGBA() : U.EXTEND_STANDARD[e] = t.toRGBA(), t;
	},
	removeColor(e) {
		return U.EXTEND_STANDARD.hasOwnProperty(e) ? (delete U.EXTEND_STANDARD[e], !0) : !1;
	}
});
// src/graphic/paper.js
var Oe = c("Paper", {
	mixins: [
		H,
		k,
		re,
		Te
	],
	constructor(e) {
		this.callBase(), this.node = this.createSVGNode(), this.node.paper = this, this.node.appendChild(this.resourceNode = g.createNode("defs")), this.node.appendChild(this.shapeNode = g.createNode("g")), this.resources = new f(), this.setWidth("100%").setHeight("100%"), e && this.renderTo(e), this.callMixin();
	},
	renderTo(t) {
		e.isString(t) && (t = document.getElementById(t)), this.container = t, t.appendChild(this.node);
	},
	createSVGNode() {
		let e = g.createNode("svg");
		return e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"), e.setAttribute("version", "1.1"), e;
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
	setWidth(e) {
		return this.node.setAttribute("width", e), this;
	},
	getHeight() {
		return this.node.clientHeight;
	},
	setHeight(e) {
		return this.node.setAttribute("height", e), this;
	},
	setViewPort(e, t, n) {
		let r;
		arguments.length == 1 && (r = arguments[0], e = r.center.x, t = r.center.y, n = r.zoom), n ||= 1;
		let i = this.getViewBox(), a = new x(), o = i.x + i.width / 2 - e, s = i.y + i.height / 2 - t;
		return a.translate(-e, -t), a.scale(n), a.translate(e, t), a.translate(o, s), this.shapeNode.setAttribute("transform", "matrix(" + a + ")"), this.viewport = {
			center: {
				x: e,
				y: t
			},
			offset: {
				x: o,
				y: s
			},
			zoom: n
		}, this;
	},
	getViewPort() {
		if (!this.viewport) {
			let e = this.getViewBox();
			return {
				zoom: 1,
				center: {
					x: e.x + e.width / 2,
					y: e.y + e.height / 2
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
		return x.parse(this.shapeNode.getAttribute("transform"));
	},
	getViewPortTransform() {
		let e = this.shapeNode.getCTM();
		return new x(e.a, e.b, e.c, e.d, e.e, e.f);
	},
	getTransform() {
		return this.getViewPortTransform().reverse();
	},
	addResource(e) {
		return this.resources.appendItem(e), e.node && this.resourceNode.appendChild(e.node), this;
	},
	removeResource(e) {
		return e.remove && e.remove(), e.node && this.resourceNode.removeChild(e.node), this;
	},
	getPaper() {
		return this;
	}
});
s(M, {
	getPaper() {
		let e = this.container;
		for (; e && !(e instanceof Oe);) e = e.container;
		return e;
	},
	isAttached() {
		return !!this.getPaper();
	},
	whenPaperReady(e) {
		let t = this;
		function n() {
			let n = t.getPaper();
			return n && e && e.call(t, n), n;
		}
		return n() || this.on("add treeadd", function e() {
			n() && (t.off("add", e), t.off("treeadd", e));
		}), this;
	}
});
// src/graphic/pattern.js
var ke = c("PatternBrush", {
	base: ve,
	mixins: [H],
	constructor(e) {
		this.callBase("pattern", e), this.node.setAttribute("patternUnits", "userSpaceOnUse");
	},
	setX(e) {
		return this.x = e, this.node.setAttribute("x", e), this;
	},
	setY(e) {
		return this.y = e, this.node.setAttribute("y", e), this;
	},
	setWidth(e) {
		return this.width = e, this.node.setAttribute("width", e), this;
	},
	setHeight(e) {
		return this.height = e, this.node.setAttribute("height", e), this;
	},
	getWidth() {
		return this.width;
	},
	getHeight() {
		return this.height;
	}
}), Ae = c("Pen", {
	constructor(e, t) {
		this.brush = e, this.width = t || 1, this.linecap = null, this.linejoin = null, this.dashArray = null, this.opacity = 1;
	},
	getBrush() {
		return this.brush;
	},
	setBrush(e) {
		return this.brush = e, this;
	},
	setColor(e) {
		return this.setBrush(e);
	},
	getColor() {
		return this.brush instanceof G ? this.brush : null;
	},
	getWidth() {
		return this.width;
	},
	setWidth(e) {
		return this.width = e, this;
	},
	getOpacity() {
		return this.opacity;
	},
	setOpacity(e) {
		this.opacity = e;
	},
	getLineCap() {
		return this.linecap;
	},
	setLineCap(e) {
		return this.linecap = e, this;
	},
	getLineJoin() {
		return this.linejoin;
	},
	setLineJoin(e) {
		return this.linejoin = e, this;
	},
	getDashArray() {
		return this.dashArray;
	},
	setDashArray(e) {
		return this.dashArray = e, this;
	},
	stroke(e) {
		let t = e.node;
		t.setAttribute("stroke", this.brush.toString()), t.setAttribute("stroke-width", this.getWidth()), this.getOpacity() < 1 && t.setAttribute("stroke-opacity", this.getOpacity()), this.getLineCap() && t.setAttribute("stroke-linecap", this.getLineCap()), this.getLineJoin() && t.setAttribute("stroke-linejoin", this.getLineJoin()), this.getDashArray() && t.setAttribute("stroke-dasharray", this.getDashArray());
	}
}), je = c("Poly", {
	base: B,
	mixins: [p],
	constructor(e, t) {
		this.callBase(), this.closeable = !!t, this.setPoints(e || []), this.changeable = !0, this.update();
	},
	onContainerChanged() {
		this.changeable && this.update();
	},
	update() {
		let e = this.getDrawer(), t = this.getPoints();
		if (e.clear(), !t.length) return this;
		e.moveTo(t[0]);
		for (let n = 1; n < t.length; n++) {
			let r = t[n];
			e.lineTo(r);
		}
		return this.closeable && t.length > 2 && e.close(), this;
	}
}), Me = c("Polygon", {
	base: je,
	constructor(e) {
		this.callBase(e, !0);
	}
}), Ne = c("Polyline", {
	base: je,
	constructor(e) {
		this.callBase(e);
	}
}), Pe = c("Sweep", {
	base: B,
	constructor(e, t, n) {
		this.callBase(), this.sectionArray = e || [], this.angle = t || 0, this.angleOffset = n || 0, this.draw();
	},
	getSectionArray() {
		return this.sectionArray;
	},
	setSectionArray(e) {
		return this.sectionArray = e, this.draw();
	},
	getAngle() {
		return this.angle;
	},
	setAngle(e) {
		return this.angle = e, this.draw();
	},
	getAngleOffset() {
		return this.angleOffset;
	},
	setAngleOffset(e) {
		return this.angleOffset = e, this.draw();
	},
	draw() {
		let e = this.sectionArray, t = 0;
		for (; t < e.length; t += 2) this.drawSection(e[t], e[t + 1]);
		return this;
	},
	drawSection(e, t) {
		let n = this.angle && (this.angle % 360 ? this.angle % 360 : 360), r = this.angleOffset, i = r + n / 2, a = r + n, o = n < 0 ? 0 : 1, s = this.getDrawer();
		s.redraw(), n === 0 || (s.moveTo(_.fromPolar(e, r)), s.lineTo(_.fromPolar(t, r)), t && (s.carcTo(t, 0, o, _.fromPolar(t, i)), s.carcTo(t, 0, o, _.fromPolar(t, a))), s.lineTo(_.fromPolar(e, a)), e && (s.carcTo(e, 0, o, _.fromPolar(e, i)), s.carcTo(e, 0, o, _.fromPolar(e, r))), s.close()), s.done();
	}
}), Fe = c({
	base: Pe,
	constructor(e, t, n) {
		this.callBase([0, e], t, n);
	},
	getRadius() {
		return this.getSectionArray()[1];
	},
	setRadius(e) {
		this.setSectionArray([0, e]);
	}
}), Ie = c("RadialGradientBrush", {
	base: ye,
	constructor(e) {
		this.callBase("radialGradient", e), this.setCenter(.5, .5), this.setFocal(.5, .5), this.setRadius(.5);
	},
	setCenter(e, t) {
		return this.node.setAttribute("cx", e), this.node.setAttribute("cy", t), this;
	},
	getCenter() {
		return {
			x: +this.node.getAttribute("cx"),
			y: +this.node.getAttribute("cy")
		};
	},
	setFocal(e, t) {
		return this.node.setAttribute("fx", e), this.node.setAttribute("fy", t), this;
	},
	getFocal() {
		return {
			x: +this.node.getAttribute("fx"),
			y: +this.node.getAttribute("fy")
		};
	},
	setRadius(e) {
		return this.node.setAttribute("r", e), this;
	},
	getRadius() {
		return +this.node.getAttribute("r");
	}
}), Le = {};
e.extend(Le, { formatRadius(e, t, n) {
	let r = Math.floor(Math.min(e / 2, t / 2));
	return Math.min(r, n);
} });
var Re = c("Rect", {
	base: B,
	constructor(e, t, n, r, i) {
		this.callBase(), this.x = n || 0, this.y = r || 0, this.width = e || 0, this.height = t || 0, this.radius = Le.formatRadius(this.width, this.height, i || 0), this.update();
	},
	update() {
		let e = this.x, t = this.y, n = this.width, r = this.height, i = this.radius, a = this.getDrawer().redraw();
		return i ? (n -= 2 * i, r -= 2 * i, a.push("M", e + i, t), a.push("h", n), a.push("a", i, i, 0, 0, 1, i, i), a.push("v", r), a.push("a", i, i, 0, 0, 1, -i, i), a.push("h", -n), a.push("a", i, i, 0, 0, 1, -i, -i), a.push("v", -r), a.push("a", i, i, 0, 0, 1, i, -i), a.push("z")) : (a.push("M", e, t), a.push("h", n), a.push("v", r), a.push("h", -n), a.push("z")), a.done(), this;
	},
	setWidth(e) {
		return this.width = e, this.update();
	},
	setHeight(e) {
		return this.height = e, this.update();
	},
	setSize(e, t) {
		return this.width = e, this.height = t, this.update();
	},
	setBox(e) {
		return this.x = e.x, this.y = e.y, this.width = e.width, this.height = e.height, this.update();
	},
	getBox() {
		return new u(this.x, this.y, this.width, this.height);
	},
	getRadius() {
		return this.radius;
	},
	setRadius(e) {
		return this.radius = Le.formatRadius(this.width, this.height, e || 0), this.update();
	},
	getPosition() {
		return new _(this.x, this.y);
	},
	setPosition(e, t) {
		if (arguments.length == 1) {
			let n = _.parse(arguments[0]);
			t = n.y, e = n.x;
		}
		return this.x = e, this.y = t, this.update();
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
	setPositionX(e) {
		return this.x = e, this.update();
	},
	setPositionY(e) {
		return this.y = e, this.update();
	}
}), ze = c("RegularPolygon", {
	base: B,
	constructor(e, t, n, r) {
		this.callBase(), this.radius = t || 0, this.side = Math.max(e || 3, 3), arguments.length > 2 && arguments.length == 3 && (r = n.y, n = n.x), this.center = new _(n, r), this.draw();
	},
	getSide() {
		return this.side;
	},
	setSide(e) {
		return this.side = e, this.draw();
	},
	getRadius() {
		return this.radius;
	},
	setRadius(e) {
		return this.radius = e, this.draw();
	},
	draw() {
		let e = this.radius, t = this.side, n = Math.PI * 2 / t, r = this.getDrawer(), i;
		for (r.clear(), r.moveTo(_.fromPolar(e, Math.PI / 2, "rad").offset(this.center)), i = 0; i <= t; i++) r.lineTo(_.fromPolar(e, n * i + Math.PI / 2, "rad").offset(this.center));
		return r.close(), this;
	}
}), Be = c({
	base: Pe,
	constructor(e, t) {
		this.callBase([e, t], 360, 0);
	},
	getInnerRadius() {
		return this.getSectionArray()[0];
	},
	getOuterRadius() {
		return this.getSectionArray()[1];
	},
	setInnerRadius(e) {
		this.setSectionArray([e, this.getOuterRadius()]);
	},
	setOuterRadius(e) {
		this.setSectionArray([this.getInnerRadius(), e]);
	}
}), Ve = {
	3: .2,
	5: .38196601125,
	6: .57735026919,
	8: .541196100146,
	10: .726542528005,
	12: .707106781187
}, He = c("Star", {
	base: B,
	constructor(e, t, n, r, i) {
		this.callBase(), this.vertex = e || 3, this.radius = t || 0, this.shrink = n, this.offset = r || new _(0, 0), this.angleOffset = i || 0, this.draw();
	},
	getVertex() {
		return this.vertex;
	},
	setVertex(e) {
		return this.vertex = e, this.draw();
	},
	getRadius() {
		return this.radius;
	},
	setRadius(e) {
		return this.radius = e, this.draw();
	},
	getShrink() {
		return this.shrink;
	},
	setShrink(e) {
		return this.shrink = e, this.draw();
	},
	getOffset() {
		return this.offset;
	},
	setOffset(e) {
		return this.offset = e, this.draw();
	},
	getAngleOffset() {
		return this.angleOffset;
	},
	setAngleOffset(e) {
		return this.angleOffset = e, this.draw();
	},
	draw() {
		let e = this.radius, t = this.radius * (this.shrink || Ve[this.vertex] || .5), n = this.vertex, r = this.offset, i = 180 / n, a = this.angleOffset, o = this.getDrawer(), s, c;
		for (o.clear(), o.moveTo(_.fromPolar(t, 90)), s = 1; s <= n * 2; s++) c = 90 + i * s, s % 2 ? o.lineTo(_.fromPolar(e, c + a).offset(r)) : o.lineTo(_.fromPolar(t, c));
		o.close();
	}
}), Ue = c("TextContent", {
	base: M,
	constructor(e) {
		this.callBase(e), this.shapeNode = this.shapeNode || this.node, this.shapeNode.setAttribute("text-rendering", "geometricPrecision");
	},
	clearContent() {
		for (; this.shapeNode.firstChild;) this.shapeNode.removeChild(this.shapeNode.firstChild);
		return this;
	},
	setContent(e) {
		return this.shapeNode.textContent = e, this;
	},
	getContent() {
		return this.shapeNode.textContent;
	},
	appendContent(e) {
		return this.shapeNode.textContent += e, this;
	},
	setSize(e) {
		return this.setFontSize(e);
	},
	setFontSize(e) {
		return this.setFont({ size: e });
	},
	setFontFamily(e) {
		return this.setFont({ family: e });
	},
	setFontBold(e) {
		return this.setFont({ weight: e ? "bold" : "normal" });
	},
	setFontItalic(e) {
		return this.setFont({ style: e ? "italic" : "normal" });
	},
	setFont(e) {
		let t = this.node;
		return [
			"family",
			"size",
			"weight",
			"style"
		].forEach((n) => {
			e[n] === null ? t.removeAttribute("font-" + n) : e[n] && t.setAttribute("font-" + n, e[n]);
		}), this;
	},
	getExtentOfChar(e) {
		return this.node.getExtentOfChar(e);
	},
	getRotationOfChar(e) {
		return this.node.getRotationOfChar(e);
	},
	getCharNumAtPosition(e, t) {
		return this.node.getCharNumAtPosition(this.node.viewportElement.createSVGPoint(e, t));
	}
}), We = {};
function Ge(e) {
	let t = e._cachedFontHash;
	if (We[t]) return We[t];
	let n = e.getContent();
	e.setContent("百度Fex");
	let r = e.getBoundaryBox(), i = e.getY();
	if (!r.height) return {
		top: 0,
		bottom: 0,
		middle: 0
	};
	let a = i - r.y + +e.node.getAttribute("dy"), o = a - r.height;
	return e.setContent(n), We[t] = {
		top: a,
		bottom: o,
		middle: (a + o) / 2
	};
}
var Ke = c("Text", {
	base: Ue,
	mixins: [H],
	constructor(e) {
		this.callBase("text"), e !== void 0 && this.setContent(e), this._buildFontHash();
	},
	fixPosition() {
		this.__fixedPosition || this.setVerticalAlign(this.getVerticalAlign());
	},
	_buildFontHash() {
		let e = window.getComputedStyle(this.node);
		this._cachedFontHash = [
			e.fontFamily,
			e.fontSize,
			e.fontStretch,
			e.fontStyle,
			e.fontVariant,
			e.fontWeight
		].join("-");
	},
	_fontChanged(t) {
		let n = this._lastFont, r = e.extend({}, n, t);
		if (!n) return this._lastFont = t, !0;
		let i = n.family != r.family || n.size != r.size || n.style != r.style || n.weight != r.weight;
		return this._lastFont = r, i;
	},
	setX(e) {
		return this.node.setAttribute("x", e), this;
	},
	setPosition(e, t) {
		return this.setX(e).setY(t);
	},
	setY(e) {
		return this.node.setAttribute("y", e), this;
	},
	getX() {
		return +this.node.getAttribute("x") || 0;
	},
	getY() {
		return +this.node.getAttribute("y") || 0;
	},
	setFont(e) {
		return this.callBase(e), this._fontChanged(e) && (this._buildFontHash(), this.setVerticalAlign(this.getVerticalAlign())), this;
	},
	setTextAnchor(e) {
		return this.node.setAttribute("text-anchor", e), this;
	},
	getTextAnchor() {
		return this.node.getAttribute("text-anchor") || "start";
	},
	setVerticalAlign(e) {
		return this.whenPaperReady(function() {
			let t;
			switch (e) {
				case "top":
					t = Ge(this).top;
					break;
				case "bottom":
					t = Ge(this).bottom;
					break;
				case "middle":
					t = Ge(this).middle;
					break;
				default: t = 0;
			}
			t && (this.__fixedPosition = !0), this.node.setAttribute("dy", t);
		}), this.verticalAlign = e, this;
	},
	getVerticalAlign() {
		return this.verticalAlign || "baseline";
	},
	setStartOffset(e) {
		this.shapeNode != this.node && this.shapeNode.setAttribute("startOffset", e * 100 + "%");
	},
	addSpan(e) {
		return this.addShape(e), this;
	},
	setPath(e) {
		let t = this.shapeNode;
		if (this.shapeNode == this.node) {
			for (t = this.shapeNode = g.createNode("textPath"); this.node.firstChild;) this.shapeNode.appendChild(this.node.firstChild);
			this.node.appendChild(t);
		}
		return t.setAttributeNS(g.xlink, "xlink:href", "#" + e.node.id), this.setTextAnchor(this.getTextAnchor()), this;
	}
}), qe = c("TextSpan", {
	base: Ue,
	mixins: [re],
	constructor(e) {
		this.callBase("tspan"), this.setContent(e);
	}
}), Je = c("Use", {
	base: M,
	constructor(e) {
		this.callBase("use"), this.ref(e);
	},
	ref(e) {
		if (!e) return this.node.removeAttributeNS(g.xlink, "xlink:href"), this;
		let t = e.getId();
		return t && this.node.setAttributeNS(g.xlink, "xlink:href", "#" + t), e.node.getAttribute("fill") === "none" && e.node.removeAttribute("fill"), e.node.getAttribute("stroke") === "none" && e.node.removeAttribute("stroke"), this;
	}
});
s(M, { use() {
	return new Je(this);
} });
// src/animate/frame.js
var Ye = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame || window.msRequestAnimationFrame || function(e) {
	return setTimeout(e, 1e3 / 60);
}, Xe = window.cancelAnimationFrame || window.mozCancelAnimationFrame || window.webkitCancelAnimationFrame || window.msCancelAnimationFrame || window.clearTimeout, Ze, K = [];
function Qe(e) {
	K.push(e) === 1 && (Ze = Ye($e));
}
function $e() {
	let e = K;
	for (K = []; e.length;) rt(e.pop());
	Ze = 0;
}
function et(e) {
	let t = nt(e);
	return Qe(t), t;
}
function tt(e) {
	let t = K.indexOf(e);
	~t && K.splice(t, 1), K.length === 0 && Xe(Ze);
}
function nt(e) {
	let t = {
		index: 0,
		time: +/* @__PURE__ */ new Date(),
		elapsed: 0,
		action: e,
		next() {
			Qe(t);
		}
	};
	return t;
}
function rt(e) {
	let t = +/* @__PURE__ */ new Date(), n = t - e.time;
	n > 200 && (n = 1e3 / 60), e.dur = n, e.elapsed += n, e.time = t, e.action.call(null, e), e.index++;
}
var q = {
	requestFrame: et,
	releaseFrame: tt
};
// src/animate/timeline.js
function it(t, n, r) {
	return e.paralle(t, n, (e, t) => e + (t - e) * r);
}
function at(t, n) {
	return e.paralle(t, n, (e, t) => t - e);
}
function J(e, t, n) {
	this.timeline = e, this.target = e.target, this.type = t;
	for (let e in n) n.hasOwnProperty(e) && (this[e] = n[e]);
}
var ot = c("Timeline", {
	mixins: [k],
	constructor(e, t, n, r) {
		this.callMixin(), this.target = t, this.time = 0, this.duration = n, this.easing = r, this.animator = e, this.beginValue = e.beginValue, this.finishValue = e.finishValue, this.setter = e.setter, this.status = "ready";
	},
	nextFrame(e) {
		this.status == "playing" && (this.time += e.dur, this.setValue(this.getValue()), this.time >= this.duration && this.timeUp(), e.next());
	},
	getPlayTime() {
		return this.rollbacking ? this.duration - this.time : this.time;
	},
	getTimeProportion() {
		return this.getPlayTime() / this.duration;
	},
	getValueProportion() {
		return this.easing(this.getPlayTime(), 0, 1, this.duration);
	},
	getValue() {
		return it(this.beginValue, this.finishValue, this.getValueProportion());
	},
	setValue(e) {
		this.lastValue = this.currentValue, this.currentValue = e, this.setter.call(this.target, this.target, e, this);
	},
	getDelta() {
		return this.lastValue = this.lastValue === void 0 ? this.beginValue : this.lastValue, at(this.lastValue, this.currentValue);
	},
	play() {
		let t = this.status;
		switch (this.status = "playing", t) {
			case "ready":
				e.isFunction(this.beginValue) && (this.beginValue = this.beginValue.call(this.target, this.target)), e.isFunction(this.finishValue) && (this.finishValue = this.finishValue.call(this.target, this.target)), this.time = 0, this.setValue(this.beginValue), this.frame = q.requestFrame(this.nextFrame.bind(this));
				break;
			case "finished":
			case "stoped":
				this.time = 0, this.frame = q.requestFrame(this.nextFrame.bind(this));
				break;
			case "paused": this.frame.next();
		}
		return this.fire("play", new J(this, "play", { lastStatus: t })), this;
	},
	pause() {
		return this.status = "paused", this.fire("pause", new J(this, "pause")), q.releaseFrame(this.frame), this;
	},
	stop() {
		return this.status = "stoped", this.setValue(this.finishValue), this.rollbacking = !1, this.fire("stop", new J(this, "stop")), q.releaseFrame(this.frame), this;
	},
	timeUp() {
		this.repeatOption ? (this.time = 0, this.rollback ? this.rollbacking ? (this.decreaseRepeat(), this.rollbacking = !1) : (this.rollbacking = !0, this.fire("rollback", new J(this, "rollback"))) : this.decreaseRepeat(), this.repeatOption ? this.fire("repeat", new J(this, "repeat")) : this.finish()) : this.finish();
	},
	finish() {
		this.setValue(this.finishValue), this.status = "finished", this.fire("finish", new J(this, "finish")), q.releaseFrame(this.frame);
	},
	decreaseRepeat() {
		this.repeatOption !== !0 && this.repeatOption--;
	},
	repeat(e, t) {
		return this.repeatOption = e, this.rollback = t, this;
	}
});
ot.requestFrame = q.requestFrame, ot.releaseFrame = q.releaseFrame;
// src/animate/easing.js
var Y = {
	linear(e, t, n, r) {
		return e / r * n + t;
	},
	swing(e, t, n, r) {
		return Y.easeOutQuad(e, t, n, r);
	},
	ease(e, t, n, r) {
		return Y.easeInOutCubic(e, t, n, r);
	},
	easeInQuad(e, t, n, r) {
		return n * (e /= r) * e + t;
	},
	easeOutQuad(e, t, n, r) {
		return -n * (e /= r) * (e - 2) + t;
	},
	easeInOutQuad(e, t, n, r) {
		return (e /= r / 2) < 1 ? n / 2 * e * e + t : -n / 2 * (--e * (e - 2) - 1) + t;
	},
	easeInCubic(e, t, n, r) {
		return n * (e /= r) * e * e + t;
	},
	easeOutCubic(e, t, n, r) {
		return n * ((e = e / r - 1) * e * e + 1) + t;
	},
	easeInOutCubic(e, t, n, r) {
		return (e /= r / 2) < 1 ? n / 2 * e * e * e + t : n / 2 * ((e -= 2) * e * e + 2) + t;
	},
	easeInQuart(e, t, n, r) {
		return n * (e /= r) * e * e * e + t;
	},
	easeOutQuart(e, t, n, r) {
		return -n * ((e = e / r - 1) * e * e * e - 1) + t;
	},
	easeInOutQuart(e, t, n, r) {
		return (e /= r / 2) < 1 ? n / 2 * e * e * e * e + t : -n / 2 * ((e -= 2) * e * e * e - 2) + t;
	},
	easeInQuint(e, t, n, r) {
		return n * (e /= r) * e * e * e * e + t;
	},
	easeOutQuint(e, t, n, r) {
		return n * ((e = e / r - 1) * e * e * e * e + 1) + t;
	},
	easeInOutQuint(e, t, n, r) {
		return (e /= r / 2) < 1 ? n / 2 * e * e * e * e * e + t : n / 2 * ((e -= 2) * e * e * e * e + 2) + t;
	},
	easeInSine(e, t, n, r) {
		return -n * Math.cos(e / r * (Math.PI / 2)) + n + t;
	},
	easeOutSine(e, t, n, r) {
		return n * Math.sin(e / r * (Math.PI / 2)) + t;
	},
	easeInOutSine(e, t, n, r) {
		return -n / 2 * (Math.cos(Math.PI * e / r) - 1) + t;
	},
	easeInExpo(e, t, n, r) {
		return e === 0 ? t : n * 2 ** (10 * (e / r - 1)) + t;
	},
	easeOutExpo(e, t, n, r) {
		return e == r ? t + n : n * (-(2 ** (-10 * e / r)) + 1) + t;
	},
	easeInOutExpo(e, t, n, r) {
		return e === 0 ? t : e == r ? t + n : (e /= r / 2) < 1 ? n / 2 * 2 ** (10 * (e - 1)) + t : n / 2 * (-(2 ** (-10 * --e)) + 2) + t;
	},
	easeInCirc(e, t, n, r) {
		return -n * (Math.sqrt(1 - (e /= r) * e) - 1) + t;
	},
	easeOutCirc(e, t, n, r) {
		return n * Math.sqrt(1 - (e = e / r - 1) * e) + t;
	},
	easeInOutCirc(e, t, n, r) {
		return (e /= r / 2) < 1 ? -n / 2 * (Math.sqrt(1 - e * e) - 1) + t : n / 2 * (Math.sqrt(1 - (e -= 2) * e) + 1) + t;
	},
	easeInElastic(e, t, n, r) {
		let i = 1.70158, a = 0, o = n;
		return e === 0 ? t : (e /= r) == 1 ? t + n : (a ||= r * .3, o < Math.abs(n) ? (o = n, i = a / 4) : i = a / (2 * Math.PI) * Math.asin(n / o), -(o * 2 ** (10 * --e) * Math.sin((e * r - i) * (2 * Math.PI) / a)) + t);
	},
	easeOutElastic(e, t, n, r) {
		let i = 1.70158, a = 0, o = n;
		return e === 0 ? t : (e /= r) == 1 ? t + n : (a ||= r * .3, o < Math.abs(n) ? (o = n, i = a / 4) : i = a / (2 * Math.PI) * Math.asin(n / o), o * 2 ** (-10 * e) * Math.sin((e * r - i) * (2 * Math.PI) / a) + n + t);
	},
	easeInOutElastic(e, t, n, r) {
		let i = 1.70158, a = 0, o = n;
		return e === 0 ? t : (e /= r / 2) == 2 ? t + n : (a ||= .3 * 1.5 * r, o < Math.abs(n) ? (o = n, i = a / 4) : i = a / (2 * Math.PI) * Math.asin(n / o), e < 1 ? -.5 * (o * 2 ** (10 * --e) * Math.sin((e * r - i) * (2 * Math.PI) / a)) + t : o * 2 ** (-10 * --e) * Math.sin((e * r - i) * (2 * Math.PI) / a) * .5 + n + t);
	},
	easeInBack(e, t, n, r, i) {
		return i ??= 1.70158, n * (e /= r) * e * ((i + 1) * e - i) + t;
	},
	easeOutBack(e, t, n, r, i) {
		return i ??= 1.70158, n * ((e = e / r - 1) * e * ((i + 1) * e + i) + 1) + t;
	},
	easeInOutBack(e, t, n, r, i) {
		return i ??= 1.70158, (e /= r / 2) < 1 ? n / 2 * (e * e * (((i *= 1.525) + 1) * e - i)) + t : n / 2 * ((e -= 2) * e * (((i *= 1.525) + 1) * e + i) + 2) + t;
	},
	easeInBounce(e, t, n, r) {
		return n - Y.easeOutBounce(r - e, 0, n, r) + t;
	},
	easeOutBounce(e, t, n, r) {
		return (e /= r) < 1 / 2.75 ? n * (7.5625 * e * e) + t : e < 2 / 2.75 ? n * (7.5625 * (e -= 1.5 / 2.75) * e + .75) + t : e < 2.5 / 2.75 ? n * (7.5625 * (e -= 2.25 / 2.75) * e + .9375) + t : n * (7.5625 * (e -= 2.625 / 2.75) * e + .984375) + t;
	},
	easeInOutBounce(e, t, n, r) {
		return e < r / 2 ? Y.easeInBounce(e * 2, 0, n, r) * .5 + t : Y.easeOutBounce(e * 2 - r, 0, n, r) * .5 + n * .5 + t;
	}
};
// src/animate/animator.js
function st(e) {
	let t = parseFloat(e, 10);
	return /ms/.test(e) ? t : /s/.test(e) ? t * 1e3 : /min/.test(e) ? t * 60 * 1e3 : t;
}
var X = c("Animator", {
	constructor(e, t, n) {
		if (arguments.length == 1) {
			let e = arguments[0];
			this.beginValue = e.beginValue, this.finishValue = e.finishValue, this.setter = e.setter;
		} else this.beginValue = e, this.finishValue = t, this.setter = n;
	},
	start(e, t, n, r, i) {
		arguments.length === 2 && typeof t == "object" && (n = t.easing, r = t.delay, i = t.callback, t = t.duration), arguments.length === 4 && typeof r == "function" && (i = r, r = 0);
		let a = this.create(e, t, n, i);
		return r = st(r), r > 0 ? setTimeout(() => {
			a.play();
		}, r) : a.play(), a;
	},
	create(e, t, n, r) {
		t = t && st(t) || X.DEFAULT_DURATION, n ||= X.DEFAULT_EASING, typeof n == "string" && (n = Y[n]);
		let i = new ot(this, e, t, n);
		return typeof r == "function" && i.on("finish", r), i;
	},
	reverse() {
		return new X(this.finishValue, this.beginValue, this.setter);
	}
});
X.DEFAULT_DURATION = 300, X.DEFAULT_EASING = "linear", s(M, {
	animate(e, t, n, r, i) {
		let a = this._KityAnimateQueue = this._KityAnimateQueue || [], o = e.create(this, t, n, i);
		function s() {
			a.shift(), a.length && setTimeout(a[0].t.play.bind(a[0].t), a[0].d);
		}
		return o.on("finish", s), a.push({
			t: o,
			d: r
		}), a.length == 1 && setTimeout(o.play.bind(o), r), this;
	},
	timeline() {
		return this._KityAnimateQueue[0].t;
	},
	stop() {
		let e = this._KityAnimateQueue;
		if (e) for (; e.length;) e.shift().t.stop();
		return this;
	}
});
// src/animate/opacityanimator.js
var ct = c("OpacityAnimator", {
	base: X,
	constructor(e) {
		this.callBase({
			beginValue(e) {
				return e.getOpacity();
			},
			finishValue: e,
			setter(e, t) {
				e.setOpacity(t);
			}
		});
	}
});
s(M, {
	fxOpacity(e, t, n, r, i) {
		return this.animate(new ct(e), t, n, r, i);
	},
	fadeTo(...e) {
		return this.fxOpacity(...e);
	},
	fadeIn(...e) {
		return this.fxOpacity(1, ...e);
	},
	fadeOut(...e) {
		return this.fxOpacity(0, ...e);
	}
});
// src/animate/rotateanimator.js
var lt = c("RotateAnimator", {
	base: X,
	constructor(e) {
		this.callBase({
			beginValue: 0,
			finishValue: e,
			setter(e, t, n) {
				let r = n.getDelta();
				e.rotate(r);
			}
		});
	}
});
s(M, { fxRotate(e, t, n, r, i) {
	return this.animate(new lt(e), t, n, r, i);
} });
// src/animate/scaleanimator.js
var ut = c("ScaleAnimator", {
	base: X,
	constructor(e, t) {
		this.callBase({
			beginValue: 0,
			finishValue: 1,
			setter(n, r, i) {
				let a = i.getDelta(), o = e ** +a, s = t ** +a;
				n.scale(s, o);
			}
		});
	}
});
s(M, { fxScale(e, t, n, r, i, a) {
	return this.animate(new ut(e, t), n, r, i, a);
} });
// src/animate/translateanimator.js
var dt = c("TranslateAnimator", {
	base: X,
	constructor(e, t) {
		this.callBase({
			x: 0,
			y: 0
		}, {
			x: e,
			y: t
		}, (e, t, n) => {
			let r = n.getDelta();
			e.translate(r.x, r.y);
		});
	}
});
s(M, { fxTranslate(e, t, n, r, i, a) {
	return this.animate(new dt(e, t), n, r, i, a);
} });
// src/animate/pathanimator.js
var ft = c("OpacityAnimator", {
	base: X,
	constructor(e) {
		this.callBase({
			beginValue(e) {
				return this.beginPath = e.getPathData(), 0;
			},
			finishValue: 1,
			setter(t, n) {
				t.setPathData(P.pathTween(this.beginPath, e, n));
			}
		});
	}
});
s(B, { fxPath(e, t, n, r, i) {
	return this.animate(new ft(e), t, n, r, i);
} });
// src/animate/motionanimator.js
var pt = c("MotionAnimator", {
	base: X,
	constructor(e, t) {
		let n = this;
		this.callBase({
			beginValue: 0,
			finishValue: 1,
			setter(e, t) {
				let r = n.motionPath instanceof B ? n.motionPath.getPathData() : n.motionPath, i = P.pointAtPath(r, t);
				e.setTranslate(i.x, i.y), this.doRotate && e.setRotate(i.tan.getAngle());
			}
		}), this.doRotate = t, this.motionPath = e;
	}
});
s(M, { motion(e, t, n, r, i) {
	return this.animate(new pt(e), t, n, r, i);
} });
// src/filter/filter.js
var mt = c("Filter", {
	mixins: [c("EffectContainer", {
		base: f,
		addEffect(...e) {
			return this.addItem(...e);
		},
		prependEffect(...e) {
			return this.prependItem(...e);
		},
		appendEffect(...e) {
			return this.appendItem(...e);
		},
		removeEffect(...e) {
			return this.removeItem(...e);
		},
		addEffects(...e) {
			return this.addItems(...e);
		},
		setEffects(...e) {
			return this.setItems(...e);
		},
		getEffect(...e) {
			return this.getItem(...e);
		},
		getEffects(...e) {
			return this.getItems(...e);
		},
		getFirstEffect(...e) {
			return this.getFirstItem(...e);
		},
		getLastEffect(...e) {
			return this.getLastItem(...e);
		},
		handleAdd(e, t) {
			let n = this.getEffects().length, r = this.getItem(t + 1);
			n === t + 1 ? this.node.appendChild(e.getNode()) : this.node.insertBefore(e.getNode(), r.getNode());
		}
	})],
	constructor(e, t, n, r) {
		this.node = g.createNode("filter"), e !== void 0 && this.set("x", e), t !== void 0 && this.set("y", t), n !== void 0 && this.set("width", n), r !== void 0 && this.set("height", r);
	},
	getId() {
		return this.id;
	},
	setId(e) {
		return this.node.id = e, this;
	},
	set(e, t) {
		return this.node.setAttribute(e, t), this;
	},
	get(e) {
		return this.node.getAttribute(e);
	},
	getNode() {
		return this.node;
	}
});
s(M, { applyFilter(e) {
	let t = e.get("id");
	return t && this.node.setAttribute("filter", "url(#" + t + ")"), this;
} });
// src/filter/effect/effect.js
var Z = c("Effect", {
	constructor(e) {
		this.node = g.createNode(e);
	},
	getId() {
		return this.node.id;
	},
	setId(e) {
		return this.node.id = e, this;
	},
	set(e, t) {
		return this.node.setAttribute(e, t), this;
	},
	get(e) {
		return this.node.getAttribute(e);
	},
	getNode() {
		return this.node;
	},
	toString() {
		return this.node.getAttribute("result") || "";
	}
});
e.extend(Z, {
	NAME_GAUSSIAN_BLUR: "feGaussianBlur",
	NAME_OFFSET: "feOffset",
	NAME_COMPOSITE: "feComposite",
	NAME_COLOR_MATRIX: "feColorMatrix",
	NAME_CONVOLVE_MATRIX: "feConvolveMatrix",
	INPUT_SOURCE_GRAPHIC: "SourceGraphic",
	INPUT_SOURCE_ALPHA: "SourceAlpha",
	INPUT_BACKGROUND_IMAGE: "BackgroundImage",
	INPUT_BACKGROUND_ALPHA: "BackgroundAlpha",
	INPUT_FILL_PAINT: "FillPaint",
	INPUT_STROKE_PAINT: "StrokePaint"
});
// src/filter/effect/gaussianblureffect.js
var ht = c("GaussianblurEffect", {
	base: Z,
	constructor(t, n) {
		this.callBase(Z.NAME_GAUSSIAN_BLUR), this.set("stdDeviation", e.getValue(t, 1)), this.set("in", e.getValue(n, Z.INPUT_SOURCE_GRAPHIC));
	}
}), gt = c("GaussianblurFilter", {
	base: mt,
	constructor(e) {
		this.callBase(), this.addEffect(new ht(e));
	}
}), Q = c("ColorMatrixEffect", {
	base: Z,
	constructor(t, n) {
		this.callBase(Z.NAME_COLOR_MATRIX), this.set("type", e.getValue(t, Q.TYPE_MATRIX)), this.set("in", e.getValue(n, Z.INPUT_SOURCE_GRAPHIC));
	}
});
e.extend(Q, {
	TYPE_MATRIX: "matrix",
	TYPE_SATURATE: "saturate",
	TYPE_HUE_ROTATE: "hueRotate",
	TYPE_LUMINANCE_TO_ALPHA: "luminanceToAlpha",
	MATRIX_ORIGINAL: "10000010000010000010".split("").join(" "),
	MATRIX_EMPTY: "00000000000000000000".split("").join(" ")
});
// src/filter/effect/compositeeffect.js
var $ = c("CompositeEffect", {
	base: Z,
	constructor(t, n, r) {
		this.callBase(Z.NAME_COMPOSITE), this.set("operator", e.getValue(t, $.OPERATOR_OVER)), n && this.set("in", n), r && this.set("in2", r);
	}
});
e.extend($, {
	OPERATOR_OVER: "over",
	OPERATOR_IN: "in",
	OPERATOR_OUT: "out",
	OPERATOR_ATOP: "atop",
	OPERATOR_XOR: "xor",
	OPERATOR_ARITHMETIC: "arithmetic"
});
// src/filter/effect/offseteffect.js
var _t = c("OffsetEffect", {
	base: Z,
	constructor(t, n, r) {
		this.callBase(Z.NAME_OFFSET), this.set("dx", e.getValue(t, 0)), this.set("dy", e.getValue(n, 0)), this.set("in", e.getValue(r, Z.INPUT_SOURCE_GRAPHIC));
	}
}), vt = c("ProjectionFilter", {
	base: mt,
	constructor(e, t, n) {
		this.callBase(), this.gaussianblurEffect = new ht(e, Z.INPUT_SOURCE_ALPHA), this.gaussianblurEffect.set("result", "gaussianblur"), this.addEffect(this.gaussianblurEffect), this.offsetEffect = new _t(t, n, this.gaussianblurEffect), this.offsetEffect.set("result", "offsetBlur"), this.addEffect(this.offsetEffect), this.colorMatrixEffect = new Q(Q.TYPE_MATRIX, this.offsetEffect), this.colorMatrixEffect.set("values", Q.MATRIX_ORIGINAL), this.colorMatrixEffect.set("result", "colorOffsetBlur"), this.addEffect(this.colorMatrixEffect), this.compositeEffect = new $($.OPERATOR_OVER, Z.INPUT_SOURCE_GRAPHIC, this.colorMatrixEffect), this.addEffect(this.compositeEffect);
	},
	setColor(t) {
		let n = null, r = [];
		if (e.isString(t) && (t = G.parse(t)), !t) return this;
		n = Q.MATRIX_EMPTY.split(" "), r.push(t.get("r")), r.push(t.get("g")), r.push(t.get("b"));
		for (let e = 0, t = r.length; e < t; e++) n[e * 5 + 3] = r[e] / 255;
		return n[18] = t.get("a"), this.colorMatrixEffect.set("values", n.join(" ")), this;
	},
	setOpacity(e) {
		let t = this.colorMatrixEffect.get("values").split(" ");
		return t[18] = e, this.colorMatrixEffect.set("values", t.join(" ")), this;
	},
	setOffset(e, t) {
		this.setOffsetX(e), this.setOffsetY(t);
	},
	setOffsetX(e) {
		this.offsetEffect.set("dx", e);
	},
	setOffsetY(e) {
		this.offsetEffect.set("dy", e);
	},
	setDeviation(e) {
		this.gaussianblurEffect.set("stdDeviation", e);
	}
}), yt = c("ConvolveMatrixEffect", {
	base: Z,
	constructor(t, n) {
		this.callBase(Z.NAME_CONVOLVE_MATRIX), this.set("edgeMode", e.getValue(t, yt.MODE_DUPLICATE)), this.set("in", e.getValue(n, Z.INPUT_SOURCE_GRAPHIC));
	}
});
e.extend(yt, {
	MODE_DUPLICATE: "duplicate",
	MODE_WRAP: "wrap",
	MODE_NONE: "none"
});
// src/kity.js
var bt = {
	version: "2.0.0",
	createClass: c,
	extendClass: s,
	Utils: e,
	Browser: l,
	Box: u,
	Bezier: ue,
	BezierPoint: de,
	Circle: pe,
	Clip: me,
	Color: G,
	Container: f,
	Curve: ge,
	Ellipse: fe,
	Group: _e,
	Gradient: ye,
	HyperLink: be,
	Image: xe,
	Line: Se,
	LinearGradient: Ce,
	Mask: we,
	Matrix: x,
	Marker: Ee,
	Palette: De,
	Paper: Oe,
	Path: B,
	Pattern: ke,
	Pen: Ae,
	Point: _,
	PointContainer: p,
	Polygon: Me,
	Polyline: Ne,
	Pie: Fe,
	RadialGradient: Ie,
	Resource: ve,
	Rect: Re,
	RegularPolygon: ze,
	Ring: Be,
	Shape: M,
	ShapePoint: V,
	ShapeContainer: H,
	Sweep: Pe,
	Star: He,
	Text: Ke,
	TextSpan: qe,
	Use: Je,
	Vector: N,
	g: P,
	Animator: X,
	Easing: Y,
	OpacityAnimator: ct,
	RotateAnimator: lt,
	ScaleAnimator: ut,
	Timeline: ot,
	TranslateAnimator: dt,
	PathAnimator: ft,
	MotionAnimator: pt,
	requestFrame: et,
	releaseFrame: tt,
	Filter: mt,
	GaussianblurFilter: gt,
	ProjectionFilter: vt,
	ColorMatrixEffect: Q,
	CompositeEffect: $,
	ConvolveMatrixEffect: yt,
	Effect: Z,
	GaussianblurEffect: ht,
	OffsetEffect: _t
}, xt = bt, St = bt.Utils, { createClass: Ct, extendClass: wt, Browser: Tt, Box: Et, Bezier: Dt, BezierPoint: Ot, Circle: kt, Clip: At, Color: jt, Container: Mt, Curve: Nt, Ellipse: Pt, Group: Ft, Gradient: It, HyperLink: Lt, Image: Rt, Line: zt, LinearGradient: Bt, Mask: Vt, Matrix: Ht, Marker: Ut, Palette: Wt, Paper: Gt, Path: Kt, Pattern: qt, Pen: Jt, Point: Yt, PointContainer: Xt, Polygon: Zt, Polyline: Qt, Pie: $t, RadialGradient: en, Resource: tn, Rect: nn, RegularPolygon: rn, Ring: an, Shape: on, ShapePoint: sn, ShapeContainer: cn, Sweep: ln, Star: un, Text: dn, TextSpan: fn, Use: pn, Vector: mn, g: hn, Animator: gn, Easing: _n, OpacityAnimator: vn, RotateAnimator: yn, ScaleAnimator: bn, Timeline: xn, TranslateAnimator: Sn, PathAnimator: Cn, MotionAnimator: wn, requestFrame: Tn, releaseFrame: En, Filter: Dn, GaussianblurFilter: On, ProjectionFilter: kn, ColorMatrixEffect: An, CompositeEffect: jn, ConvolveMatrixEffect: Mn, Effect: Nn, GaussianblurEffect: Pn, OffsetEffect: Fn, version: In } = bt;
export { gn as Animator, Dt as Bezier, Ot as BezierPoint, Et as Box, Tt as Browser, kt as Circle, At as Clip, jt as Color, An as ColorMatrixEffect, jn as CompositeEffect, Mt as Container, Mn as ConvolveMatrixEffect, Nt as Curve, _n as Easing, Nn as Effect, Pt as Ellipse, Dn as Filter, Pn as GaussianblurEffect, On as GaussianblurFilter, It as Gradient, Ft as Group, Lt as HyperLink, Rt as Image, zt as Line, Bt as LinearGradient, Ut as Marker, Vt as Mask, Ht as Matrix, wn as MotionAnimator, Fn as OffsetEffect, vn as OpacityAnimator, Wt as Palette, Gt as Paper, Kt as Path, Cn as PathAnimator, qt as Pattern, Jt as Pen, $t as Pie, Yt as Point, Xt as PointContainer, Zt as Polygon, Qt as Polyline, kn as ProjectionFilter, en as RadialGradient, nn as Rect, rn as RegularPolygon, tn as Resource, an as Ring, yn as RotateAnimator, bn as ScaleAnimator, on as Shape, cn as ShapeContainer, sn as ShapePoint, un as Star, ln as Sweep, dn as Text, fn as TextSpan, xn as Timeline, Sn as TranslateAnimator, pn as Use, St as Utils, mn as Vector, Ct as createClass, xt as default, wt as extendClass, hn as g, En as releaseFrame, Tn as requestFrame, In as version };
