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
// src/graphic/point.js
var l = c("Point", {
	constructor(e, t) {
		this.x = e || 0, this.y = t || 0;
	},
	offset(e, t) {
		return arguments.length == 1 && (t = e.y, e = e.x), new l(this.x + e, this.y + t);
	},
	valueOf() {
		return [this.x, this.y];
	},
	toString() {
		return this.valueOf().join(" ");
	},
	spof() {
		return new l((this.x | 0) + .5, (this.y | 0) + .5);
	},
	round() {
		return new l(this.x | 0, this.y | 0);
	},
	isOrigin() {
		return this.x === 0 && this.y === 0;
	}
});
l.fromPolar = function(e, t, n) {
	return n != "rad" && (t = t / 180 * Math.PI), new l(e * Math.cos(t), e * Math.sin(t));
}, l.parse = function(e) {
	if (!e) return new l();
	if (e instanceof l) return e;
	if (typeof e == "string") return l.parse(e.split(/\s*[\s,]\s*/));
	if ("0" in e && "1" in e) return new l(e[0], e[1]);
};
// src/graphic/svg.js
var u = document, d = 0, f = {
	createNode(e) {
		let t = u.createElementNS(f.ns, e);
		return t.id = "kity_" + e + "_" + d++, t;
	},
	defaults: {
		stroke: "none",
		fill: "none"
	},
	xlink: "http://www.w3.org/1999/xlink",
	ns: "http://www.w3.org/2000/svg"
}, p = c("Box", {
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
		if (this.isEmpty()) return new p(e.x, e.y, e.width, e.height);
		let t = Math.min(this.left, e.left), n = Math.max(this.right, e.right), r = Math.min(this.top, e.top), i = Math.max(this.bottom, e.bottom);
		return new p(t, r, n - t, i - r);
	},
	intersect(e) {
		e instanceof p || (e = new p(e));
		let t = Math.max(this.left, e.left), n = Math.min(this.right, e.right), r = Math.max(this.top, e.top), i = Math.min(this.bottom, e.bottom);
		return t > n || r > i ? new p() : new p(t, r, n - t, i - r);
	},
	expand(e, t, n, r) {
		return arguments.length < 1 ? new p(this) : (arguments.length < 2 && (t = e), arguments.length < 3 && (n = e), arguments.length < 4 && (r = t), new p(this.left - r, this.top - e, this.width + t + r, this.height + e + n));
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
p.parse = function(e) {
	return typeof e == "string" ? p.parse(e.split(/[\s,]+/).map(parseFloat)) : e instanceof Array ? new p(e[0], e[1], e[2], e[3]) : "x" in e ? new p(e) : null;
};
// src/graphic/matrix.js
var m = /matrix\s*\((.+)\)/i;
function h(e, t) {
	return {
		a: t.a * e.a + t.c * e.b,
		b: t.b * e.a + t.d * e.b,
		c: t.a * e.c + t.c * e.d,
		d: t.b * e.c + t.d * e.d,
		e: t.a * e.e + t.c * e.f + t.e,
		f: t.b * e.e + t.d * e.f + t.f
	};
}
function g(e) {
	return e * Math.PI / 180;
}
var _ = c("Matrix", {
	constructor(...e) {
		e.length ? this.setMatrix(...e) : this.setMatrix(1, 0, 0, 1, 0, 0);
	},
	translate(e, t) {
		return this.m = h(this.m, {
			a: 1,
			c: 0,
			e,
			b: 0,
			d: 1,
			f: t
		}), this;
	},
	rotate(e) {
		let t = g(e), n = Math.sin(t), r = Math.cos(t);
		return this.m = h(this.m, {
			a: r,
			c: -n,
			e: 0,
			b: n,
			d: r,
			f: 0
		}), this;
	},
	scale(e, t) {
		return t === void 0 && (t = e), this.m = h(this.m, {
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
		let n = Math.tan(g(e)), r = Math.tan(g(t));
		return this.m = h(this.m, {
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
		return new _(r / o, -t / o, -n / o, e / o, (n * a - i * r) / o, (t * i - e * a) / o);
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
		return new _(h(this.m, e.m));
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
		return _.transformPoint(...e, this.m);
	},
	transformBox(e) {
		return _.transformBox(e, this.m);
	},
	clone() {
		return new _(this.m);
	}
});
_.parse = function(e) {
	let t, n = parseFloat;
	if (e instanceof Array) return new _({
		a: e[0],
		b: e[1],
		c: e[2],
		d: e[3],
		e: e[4],
		f: e[5]
	});
	if (t = m.exec(e)) {
		let e = t[1].split(",");
		return e.length != 6 && (e = t[1].split(" ")), new _({
			a: n(e[0]),
			b: n(e[1]),
			c: n(e[2]),
			d: n(e[3]),
			e: n(e[4]),
			f: n(e[5])
		});
	}
	return new _();
}, _.transformPoint = function(e, t, n) {
	return arguments.length === 2 && (n = t, t = e.y, e = e.x), new l(n.a * e + n.c * t + n.e, n.b * e + n.d * t + n.f);
}, _.transformBox = function(t, n) {
	let r = Number.MAX_VALUE, i = -Number.MAX_VALUE, a = Number.MAX_VALUE, o = -Number.MAX_VALUE, s = [
		[t.x, t.y],
		[t.x + t.width, t.y],
		[t.x, t.y + t.height],
		[t.x + t.width, t.y + t.height]
	], c, l, u = [];
	for (; c = s.pop();) l = _.transformPoint(c[0], c[1], n), u.push(l), r = Math.min(r, l.x), i = Math.max(i, l.x), a = Math.min(a, l.y), o = Math.max(o, l.y);
	return t = new p({
		x: r,
		y: a,
		width: i - r,
		height: o - a
	}), e.extend(t, { closurePoints: u }), t;
}, _.getCTM = function(e, t) {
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
	return n ? new _(n.a, n.b, n.c, n.d, n.e, n.f) : new _();
};
// src/graphic/shapeevent.js
var v = c("ShapeEvent", {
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
		let n = this.originEvent.touches ? this.originEvent.touches[t || 0] : this.originEvent, r = this.targetShape, i = r.shapeNode || r.node, a = new l(n && n.clientX || 0, n && n.clientY || 0), o = _.transformPoint(a, i.getScreenCTM().inverse());
		return _.getCTM(r, e || "view").transformPoint(o);
	},
	stopPropagation() {
		let e = this.originEvent;
		if (!e) return !0;
		e.stopPropagation ? e.stopPropagation() : e.cancelBubble = !1;
	}
}), y = {}, b = {}, x = 0;
function S(t, n, r) {
	return r = !!r, e.isString(t) && (t = t.match(/\S+/g)), e.each(t, function(e) {
		w.call(this, this.node, e, n, r);
	}, this), this;
}
function C(e, t) {
	var n;
	let r = this._EVNET_UID, i = (n = b[r]) == null ? void 0 : n[e];
	if (!i) return this;
	let a = t === void 0 ? [] : i.filter((e) => e !== t && e.handler !== t);
	return b[r][e] = a, a.length || (E(this.node, e, y[r][e]), delete b[r][e], delete y[r][e]), this;
}
function w(t, n, r, i) {
	let a = this._EVNET_UID, o = this;
	y[a] || (y[a] = {}), y[a][n] || (y[a][n] = function(t) {
		t = new v(t || window.event), e.each((b[a][n] || []).slice(), (e) => {
			var r;
			let i;
			return (r = b[a][n]) != null && r.includes(e) && (e.once && C.call(o, n, e), i = e.handler.call(o, t)), i;
		}, o);
	}), b[a] || (b[a] = {}), b[a][n] ? b[a][n].push({
		handler: r,
		once: i
	}) : (b[a][n] = [{
		handler: r,
		once: i
	}], t && "on" + n in t && T(t, n, y[a][n]));
}
function T(e, t, n) {
	e.addEventListener ? e.addEventListener(t, n, !1) : e.attachEvent("on" + t, n);
}
function E(e, t, n) {
	e && (e.removeEventListener ? e.removeEventListener(t, n, !1) : e.detachEvent(t, n));
}
function D(t, n, r) {
	let i = null, a = null, o = y[t._EVNET_UID];
	o && (a = o[n], a && (i = e.extend({
		type: n,
		target: t
	}, r || {}), a.call(t, i)));
}
var O = c("EventHandler", {
	constructor() {
		this._EVNET_UID = ++x;
	},
	addEventListener(e, t) {
		return S.call(this, e, t, !1);
	},
	addOnceEventListener(e, t) {
		return S.call(this, e, t, !0);
	},
	removeEventListener(e, t) {
		return C.call(this, e, t);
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
		return D(this, e, t), this;
	}
}), k = c("ClassList", {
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
function A(e) {
	return e.classList ||= new k(e), e.classList;
}
var j = c("Styled", {
	addClass(e) {
		return A(this.node).add(e), this;
	},
	removeClass(e) {
		return A(this.node).remove(e), this;
	},
	hasClass(e) {
		return A(this.node).contains(e);
	},
	setStyle(e) {
		if (arguments.length == 2) return this.node.style[arguments[0]] = arguments[1], this;
		for (let t in e) e.hasOwnProperty(t) && (this.node.style[t] = e[t]);
		return this;
	}
}), M = c("Shape", {
	mixins: [
		O,
		j,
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
		this.node = f.createNode(e), this.node.shape = this, this.transform = {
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
		return new p(e);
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
		return _.getCTM(this, e);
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
		let n = this.transform.matrix || new _();
		return t === void 0 && (t = 0), this.transform.matrix = n.translate(e, t), this._applyTransform();
	},
	rotate(e) {
		let t = this.transform.matrix || new _();
		return this.transform.matrix = t.rotate(e), this._applyTransform();
	},
	scale(e, t) {
		let n = this.transform.matrix || new _();
		return t === void 0 && (t = e), this.transform.matrix = n.scale(e, t), this._applyTransform();
	},
	skew(e, t) {
		let n = this.transform.matrix || new _();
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
	base: l,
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
		let n = new _().rotate(e).transformPoint(this);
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
	let t = l.fromPolar(...e);
	return new N(t.x, t.y);
}, s(l, { asVector() {
	return new N(this.x, this.y);
} });
// src/graphic/geometry.js
var P = {}, F = /([achlmrqstvz])[\s,]*((-?\d*\.?\d*(?:e[-+]?\d+)?[\s]*,?\s*)+)/gi, I = /(-?\d*\.?\d*(?:e[-+]?\d+)?)\s*,?\s*/gi, L = {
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
function R(e) {
	let t, n, r, i, a = [];
	for (t = 0; t < e.length; t++) for (r = e[t], a.push(i = []), n = 0; n < r.length; n++) i.push(r[n]);
	return e.isUniform && (a.isUniform = !0), e.isAbsolute && (a.isAbsolute = !0), e.isCurve && (a.isCurve = !0), a;
}
function z(e, t, n) {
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
}, P.parsePathString = z((e) => {
	let t = [];
	return e.replace(F, (e, n, r) => {
		let i = [], a = n.toLowerCase();
		if (r.replace(I, (e, t) => {
			t && i.push(+t);
		}), a == "m" && i.length > 2 && (t.push([n].concat(i.splice(0, 2))), a = "l", n = n == "m" ? "l" : "L"), a == "r") t.push([n].concat(i));
		else for (; i.length >= L[a] && (t.push([n].concat(i.splice(0, L[a]))), L[a]););
	}), t.isUniform = !0, t.toString = P.pathToString, t;
}), P.pathToAbsolute = z((e) => {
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
function B(e, t, n, r, i, a, o, s, c, l) {
	let u = Math, d = u.PI, f = Math.abs, p = d * 120 / 180, m = d / 180 * (+i || 0), h = [], g, _ = function(e, t, n) {
		return {
			x: e * u.cos(n) - t * u.sin(n),
			y: e * u.sin(n) + t * u.cos(n)
		};
	}, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
	l ? (E = l[0], D = l[1], w = l[2], T = l[3]) : (g = _(e, t, -m), e = g.x, t = g.y, g = _(s, c, -m), s = g.x, c = g.y, y = (e - s) / 2, b = (t - c) / 2, v = y * y / (n * n) + b * b / (r * r), v > 1 && (v = u.sqrt(v), n = v * n, r = v * r), x = n * n, S = r * r, C = (a == o ? -1 : 1) * u.sqrt(f((x * S - x * b * b - S * y * y) / (x * b * b + S * y * y))), w = C * n * b / r + (e + s) / 2, T = C * -r * y / n + (t + c) / 2, E = u.asin(((t - T) / r).toFixed(9)), D = u.asin(((c - T) / r).toFixed(9)), E = e < w ? d - E : E, D = s < w ? d - D : D, E < 0 && (E = d * 2 + E), D < 0 && (D = d * 2 + D), o && E > D && (E -= d * 2), !o && D > E && (D -= d * 2)), O = D - E, f(O) > p && (k = D, A = s, j = c, D = E + p * (o && D > E ? 1 : -1), s = w + n * u.cos(D), c = T + r * u.sin(D), h = B(s, c, n, r, i, 0, o, A, j, [
		D,
		k,
		w,
		T
	])), O = D - E;
	let F = u.cos(E), I = u.sin(E), L = u.cos(D), R = u.sin(D), z = u.tan(O / 4), V = 4 / 3 * n * z, H = 4 / 3 * r * z, U = [e, t], W = [e + V * I, t - H * F], G = [s + V * R, c - H * L], K = [s, c];
	if (W[0] = 2 * U[0] - W[0], W[1] = 2 * U[1] - W[1], l) return [
		W,
		G,
		K
	].concat(h);
	for (h = [
		W,
		G,
		K
	].concat(h).join().split(","), M = [], N = 0, P = h.length; N < P; N++) M[N] = N % 2 ? _(h[N - 1], h[N], m).y : _(h[N], h[N + 1], m).x;
	return M;
}
function V(e, t, n, r, i, a) {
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
P.pathToCurve = z((e) => {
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
				l = i.slice(0, 2), i = V.apply(null, o.concat(i)), d = i.slice(0, 2), f = i.slice(2, 4);
				break;
			case "T":
				i = V.apply(null, o.concat(u).concat(i)), d = i.slice(0, 2), f = i.slice(2, 4);
				break;
			case "A": for (i = B.apply(null, o.concat(i)), n = 0; n in i;) d = i.slice(n, n + 2), f = i.slice(n + 2, n + 4), s = i.slice(n + 4, n + 6), p.push(["C"].concat(d, f, s)), n += 6;
		}
		r != "A" && p.push(["C"].concat(d, f, s)), o = s, r != "Q" && (l = f), c &&= (p.push(["Z"]), !1);
	}
	return p.isUniform = !0, p.isAbsolute = !0, p.isCurve = !0, p.toString = P.pathToString, p;
});
function H(e, t) {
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
P.cutBezier = z(H), P.subBezier = function(e, t, n) {
	let r = H(e, t)[0];
	return n ? H(r, n / t)[1] : r;
}, P.pointAtBezier = function(e, t) {
	let n = H(e, t)[0], r = l.parse(n.slice(6)), i = l.parse(n.slice(4, 2)), a = N.fromPoints(i, r);
	return r.tan = t === 0 ? P.pointAtBezier(e, .01).tan : a.normalize(), r;
}, P.bezierLength = z((e) => {
	function t(e) {
		let t = l * e ** 4 + u * e ** 3 + d * e ** 2 + f * e + p;
		return t < 0 && (t = 0), t ** .5;
	}
	let n = e, r = -3 * n[0] + 9 * n[2] - 9 * n[4] + 3 * n[6], i = 6 * n[0] - 12 * n[2] + 6 * n[4], a = -3 * n[0] + 3 * n[2], o = -3 * n[1] + 9 * n[3] - 9 * n[5] + 3 * n[7], s = 6 * n[1] - 12 * n[3] + 6 * n[5], c = -3 * n[1] + 3 * n[3], l = r ** 2 + o ** 2, u = 2 * (r * i + o * s), d = 2 * (r * a + o * c) + i ** 2 + s ** 2, f = 2 * (i * a + s * c), p = a ** 2 + c ** 2;
	return (t(0) + t(1) + 4 * (t(.125) + t(.375) + t(.625) + t(.875)) + 2 * (t(.25) + t(.5) + t(.75))) / 24;
});
var U = z((e) => {
	let t, n, r, i, a, o, s = [];
	for (o = 0, t = 0, n = e.length; t < n; t++) r = e[t], r[0] == "M" ? (i = r.slice(1), s.push(null)) : r[0] == "Z" ? s.push(null) : (a = P.bezierLength(i.concat(r.slice(1))), s.push([o, o + a]), o += a, i = r.slice(4));
	return s.totalLength = o, s;
});
P.subPath = function(e, t, n) {
	let r;
	if (n ||= 0, r = t - n, r -= r | 0, n -= n | 0, t = n + r, t > 1) return P.subPath(e, 1, n).concat(P.subPath(e, t - 1));
	e.isCurve || (e = P.pathToCurve(e));
	let i = U(e), a = i.totalLength, o = a * t, s = a * (n || 0), c = [], l, u, d, f, p, m, h, g, _;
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
	let i = l.parse(r.slice(4)), a = l.parse(r.slice(2, 4));
	return i.tan = N.fromPoints(a, i).normalize(), i;
}, P.pathLength = z((e) => (e.isCurve || (e = P.pathToCurve(e)), U(e).totalLength)), P.pathKeyPoints = z((e) => {
	let t, n;
	e.isCurve || (e = P.pathToCurve(e));
	let r = [];
	for (t = 0, n = e.length; t < n; t++) e[t][0] != "z" && r.push(e[t].slice(e[t].length - 2));
	return r;
});
var W = z((e, t) => {
	e.isCurve || (e = P.pathToCurve(e)), t.isCurve || (t = P.pathToCurve(t));
	let n = R(e), r = R(t);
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
P.alignCurve = W, P.pathTween = function(e, t, n) {
	if (n === 0) return e;
	if (n === 1) return t;
	let r = W(e, t), i = [], a, o, s;
	for (e = r[0], t = r[1], o = 0; o < e.length; o++) for (i.push(a = []), a.push(e[o][0]), s = 1; s < e[o].length; s++) a.push(e[o][s] + n * (t[o][s] - e[o][s]));
	return i.isUniform = i.isCurve = i.isAbsolute = !0, i;
}, P.transformPath = z((e, t) => {
	let n, r, i, a;
	e.isCurve || (e = P.pathToCurve(e));
	let o = [];
	for (n = 0, r = e.length; n < r; n++) for (o.push([e[n][0]]), i = 1; i < e[n].length; i += 2) a = e[n].slice(i, i + 2), a = t.transformPoint(l.parse(a)), o.push(a);
	return o;
}), s(_, { transformPath(e) {
	return P.transformPath(e, this);
} });
// src/graphic/path.js
var G = c("PathDrawer", {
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
}), K = c("Path", {
	base: M,
	constructor(e) {
		this.callBase("path"), e && this.setPathData(e), this.node.setAttribute("fill", f.defaults.fill), this.node.setAttribute("stroke", f.defaults.stroke);
	},
	setPathData(e) {
		return e ||= "M0,0", this.pathdata = P.pathToString(e), this.node.setAttribute("d", this.pathdata), this.trigger("shapeupdate", { type: "pathdata" }), this;
	},
	getPathData() {
		return this.pathdata || "";
	},
	getDrawer() {
		return new G(this);
	},
	isClosed() {
		let e = this.getPathData();
		return !!~e.indexOf("z") || !!~e.indexOf("Z");
	}
}), q = c("Circle", {
	base: c("Ellipse", {
		base: K,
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
			return new l(this.cx, this.cy);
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
				let n = l.parse(arguments[0]);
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
	}),
	constructor(e, t, n) {
		this.callBase(e, e, t, n);
	},
	getRadius() {
		return this.getRadiusX();
	},
	setRadius(e) {
		return this.callBase(e, e);
	}
});
// src/graphic/container.js
function ee() {
	return this.container.removeItem(this), this;
}
var te = c("Container", {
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
		return ~r.indexOf(e) || (t >= 0 && t < i || (t = i), r.splice(t, 0, e), typeof e == "object" && (e.container = this, e.remove = ee), this.handleAdd(e, t), n || this.onContainerChanged("add", [e])), this;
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
}), J = c("ShapeContainer", {
	base: te,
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
// src/graphic/group.js
var ne = c("Group", {
	mixins: [J],
	base: M,
	constructor: function() {
		this.callBase("g");
	}
}), Y = c("Paper", {
	mixins: [
		J,
		O,
		j,
		c("ViewBox", {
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
		})
	],
	constructor(e) {
		this.callBase(), this.node = this.createSVGNode(), this.node.paper = this, this.node.appendChild(this.resourceNode = f.createNode("defs")), this.node.appendChild(this.shapeNode = f.createNode("g")), this.resources = new te(), this.setWidth("100%").setHeight("100%"), e && this.renderTo(e), this.callMixin();
	},
	renderTo(t) {
		e.isString(t) && (t = document.getElementById(t)), this.container = t, t.appendChild(this.node);
	},
	createSVGNode() {
		let e = f.createNode("svg");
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
		let i = this.getViewBox(), a = new _(), o = i.x + i.width / 2 - e, s = i.y + i.height / 2 - t;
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
		return _.parse(this.shapeNode.getAttribute("transform"));
	},
	getViewPortTransform() {
		let e = this.shapeNode.getCTM();
		return new _(e.a, e.b, e.c, e.d, e.e, e.f);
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
		for (; e && !(e instanceof Y);) e = e.container;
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
// src/graphic/rect.js
var X = {};
e.extend(X, { formatRadius(e, t, n) {
	let r = Math.floor(Math.min(e / 2, t / 2));
	return Math.min(r, n);
} });
var re = c("Rect", {
	base: K,
	constructor(e, t, n, r, i) {
		this.callBase(), this.x = n || 0, this.y = r || 0, this.width = e || 0, this.height = t || 0, this.radius = X.formatRadius(this.width, this.height, i || 0), this.update();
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
		return new p(this.x, this.y, this.width, this.height);
	},
	getRadius() {
		return this.radius;
	},
	setRadius(e) {
		return this.radius = X.formatRadius(this.width, this.height, e || 0), this.update();
	},
	getPosition() {
		return new l(this.x, this.y);
	},
	setPosition(e, t) {
		if (arguments.length == 1) {
			let n = l.parse(arguments[0]);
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
}), ie = c("TextContent", {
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
}), Z = {};
function Q(e) {
	let t = e._cachedFontHash;
	if (Z[t]) return Z[t];
	let n = e.getContent();
	e.setContent("百度Fex");
	let r = e.getBoundaryBox(), i = e.getY();
	if (!r.height) return {
		top: 0,
		bottom: 0,
		middle: 0
	};
	let a = i - r.y + +e.node.getAttribute("dy"), o = a - r.height;
	return e.setContent(n), Z[t] = {
		top: a,
		bottom: o,
		middle: (a + o) / 2
	};
}
var ae = c("Text", {
	base: ie,
	mixins: [J],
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
					t = Q(this).top;
					break;
				case "bottom":
					t = Q(this).bottom;
					break;
				case "middle":
					t = Q(this).middle;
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
			for (t = this.shapeNode = f.createNode("textPath"); this.node.firstChild;) this.shapeNode.appendChild(this.node.firstChild);
			this.node.appendChild(t);
		}
		return t.setAttributeNS(f.xlink, "xlink:href", "#" + e.node.id), this.setTextAnchor(this.getTextAnchor()), this;
	}
}), $ = c("Use", {
	base: M,
	constructor(e) {
		this.callBase("use"), this.ref(e);
	},
	ref(e) {
		if (!e) return this.node.removeAttributeNS(f.xlink, "xlink:href"), this;
		let t = e.getId();
		return t && this.node.setAttributeNS(f.xlink, "xlink:href", "#" + t), e.node.getAttribute("fill") === "none" && e.node.removeAttribute("fill"), e.node.getAttribute("stroke") === "none" && e.node.removeAttribute("stroke"), this;
	}
});
s(M, { use() {
	return new $(this);
} });
// src/formula.js
var oe = {
	createClass: c,
	extendClass: s,
	Utils: e,
	Circle: q,
	Group: ne,
	Matrix: _,
	Paper: Y,
	Path: K,
	Rect: re,
	Shape: M,
	Text: ae,
	Use: $
};
export { q as Circle, ne as Group, _ as Matrix, Y as Paper, K as Path, re as Rect, M as Shape, ae as Text, $ as Use, e as Utils, c as createClass, oe as default, s as extendClass };
