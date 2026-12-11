// ==UserScript==
// @name         GDG QR Check-in + Niimbot B1 Badge Printer
// @namespace    bambit.gdg.checkin
// @version      1.0.0
// @description  Skanuje QR z biletu kamerką, odznacza uczestnika w Bevy (gdg.community.dev) i automatycznie drukuje identyfikator (imię i nazwisko) na drukarce Niimbot B1.
// @license      ISC
// @match        https://gdg.community.dev/dashboard/*
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        unsafeWindow
// @grant        window.onurlchange
// @run-at       document-idle
// ==/UserScript==

(function() {
	"use strict";
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __esmMin = (fn, res, err) => () => {
		if (err) throw err[0];
		try {
			return fn && (res = fn(fn = 0)), res;
		} catch (e) {
			throw err = [e], e;
		}
	};
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
	var __exportAll = (all, flags) => {
		let target = Object.setPrototypeOf({}, null);
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
		if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
		return flags & 2 ? target : Object.preventExtensions(target);
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __hasOwnProp.call(mod, "module.exports") ? mod["module.exports"] : __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var __requireESM = (() => {
		var cache = new WeakMap();
		return (mod) => {
			var value = cache.get(mod);
			if (value) return value;
			value = __toCommonJS(mod);
			cache.set(mod, value);
			return value;
		};
	})();
	var require_eventemitter3 = __commonJSMin(((exports, module) => {
		var has = Object.prototype.hasOwnProperty;
		var prefix = "~";
		function Events() {}
		if (Object.create) {
			Events.prototype = Object.create(null);
			if (!new Events().__proto__) prefix = false;
		}
		function EE(fn, context, once) {
			this.fn = fn;
			this.context = context;
			this.once = once || false;
		}
		function addListener(emitter, event, fn, context, once) {
			if (typeof fn !== "function") throw new TypeError("The listener must be a function");
			var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
			if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
			else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
			else emitter._events[evt] = [emitter._events[evt], listener];
			return emitter;
		}
		function clearEvent(emitter, evt) {
			if (--emitter._eventsCount === 0) emitter._events = new Events();
			else delete emitter._events[evt];
		}
		function EventEmitter() {
			this._events = new Events();
			this._eventsCount = 0;
		}
		EventEmitter.prototype.eventNames = function eventNames() {
			var names = [], events, name;
			if (this._eventsCount === 0) return names;
			for (name in events = this._events) if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
			if (Object.getOwnPropertySymbols) return names.concat(Object.getOwnPropertySymbols(events));
			return names;
		};
		EventEmitter.prototype.listeners = function listeners(event) {
			var evt = prefix ? prefix + event : event, handlers = this._events[evt];
			if (!handlers) return [];
			if (handlers.fn) return [handlers.fn];
			for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) ee[i] = handlers[i].fn;
			return ee;
		};
		EventEmitter.prototype.listenerCount = function listenerCount(event) {
			var evt = prefix ? prefix + event : event, listeners = this._events[evt];
			if (!listeners) return 0;
			if (listeners.fn) return 1;
			return listeners.length;
		};
		EventEmitter.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
			var evt = prefix ? prefix + event : event;
			if (!this._events[evt]) return false;
			var listeners = this._events[evt], len = arguments.length, args, i;
			if (listeners.fn) {
				if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
				switch (len) {
					case 1: return listeners.fn.call(listeners.context), true;
					case 2: return listeners.fn.call(listeners.context, a1), true;
					case 3: return listeners.fn.call(listeners.context, a1, a2), true;
					case 4: return listeners.fn.call(listeners.context, a1, a2, a3), true;
					case 5: return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
					case 6: return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
				}
				for (i = 1, args = new Array(len - 1); i < len; i++) args[i - 1] = arguments[i];
				listeners.fn.apply(listeners.context, args);
			} else {
				var length = listeners.length, j;
				for (i = 0; i < length; i++) {
					if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
					switch (len) {
						case 1:
							listeners[i].fn.call(listeners[i].context);
							break;
						case 2:
							listeners[i].fn.call(listeners[i].context, a1);
							break;
						case 3:
							listeners[i].fn.call(listeners[i].context, a1, a2);
							break;
						case 4:
							listeners[i].fn.call(listeners[i].context, a1, a2, a3);
							break;
						default:
							if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) args[j - 1] = arguments[j];
							listeners[i].fn.apply(listeners[i].context, args);
					}
				}
			}
			return true;
		};
		EventEmitter.prototype.on = function on(event, fn, context) {
			return addListener(this, event, fn, context, false);
		};
		EventEmitter.prototype.once = function once(event, fn, context) {
			return addListener(this, event, fn, context, true);
		};
		EventEmitter.prototype.removeListener = function removeListener(event, fn, context, once) {
			var evt = prefix ? prefix + event : event;
			if (!this._events[evt]) return this;
			if (!fn) {
				clearEvent(this, evt);
				return this;
			}
			var listeners = this._events[evt];
			if (listeners.fn) {
				if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) clearEvent(this, evt);
			} else {
				for (var i = 0, events = [], length = listeners.length; i < length; i++) if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) events.push(listeners[i]);
				if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
				else clearEvent(this, evt);
			}
			return this;
		};
		EventEmitter.prototype.removeAllListeners = function removeAllListeners(event) {
			var evt;
			if (event) {
				evt = prefix ? prefix + event : event;
				if (this._events[evt]) clearEvent(this, evt);
			} else {
				this._events = new Events();
				this._eventsCount = 0;
			}
			return this;
		};
		EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
		EventEmitter.prototype.addListener = EventEmitter.prototype.on;
		EventEmitter.prefixed = prefix;
		EventEmitter.EventEmitter = EventEmitter;
		if ("undefined" !== typeof module) module.exports = EventEmitter;
	}));
	var tslib_es6_exports = __exportAll({
		__addDisposableResource: () => __addDisposableResource,
		__assign: () => __assign,
		__asyncDelegator: () => __asyncDelegator,
		__asyncGenerator: () => __asyncGenerator,
		__asyncValues: () => __asyncValues,
		__await: () => __await,
		__awaiter: () => __awaiter,
		__classPrivateFieldGet: () => __classPrivateFieldGet,
		__classPrivateFieldIn: () => __classPrivateFieldIn,
		__classPrivateFieldSet: () => __classPrivateFieldSet,
		__createBinding: () => __createBinding,
		__decorate: () => __decorate,
		__disposeResources: () => __disposeResources,
		__esDecorate: () => __esDecorate,
		__exportStar: () => __exportStar,
		__extends: () => __extends,
		__generator: () => __generator,
		__importDefault: () => __importDefault,
		__importStar: () => __importStar,
		__makeTemplateObject: () => __makeTemplateObject,
		__metadata: () => __metadata,
		__param: () => __param,
		__propKey: () => __propKey,
		__read: () => __read,
		__rest: () => __rest,
		__rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
		__runInitializers: () => __runInitializers,
		__setFunctionName: () => __setFunctionName,
		__spread: () => __spread,
		__spreadArray: () => __spreadArray,
		__spreadArrays: () => __spreadArrays,
		__values: () => __values,
		default: () => tslib_es6_default
	});
	function __extends(d, b) {
		if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	}
	function __rest(s, e) {
		var t = {};
		for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
		if (s != null && typeof Object.getOwnPropertySymbols === "function") {
			for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
		}
		return t;
	}
	function __decorate(decorators, target, key, desc) {
		var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
		if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
		else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
		return c > 3 && r && Object.defineProperty(target, key, r), r;
	}
	function __param(paramIndex, decorator) {
		return function(target, key) {
			decorator(target, key, paramIndex);
		};
	}
	function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
		function accept(f) {
			if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
			return f;
		}
		var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
		var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
		var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
		var _, done = false;
		for (var i = decorators.length - 1; i >= 0; i--) {
			var context = {};
			for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
			for (var p in contextIn.access) context.access[p] = contextIn.access[p];
			context.addInitializer = function(f) {
				if (done) throw new TypeError("Cannot add initializers after decoration has completed");
				extraInitializers.push(accept(f || null));
			};
			var result = (0, decorators[i])(kind === "accessor" ? {
				get: descriptor.get,
				set: descriptor.set
			} : descriptor[key], context);
			if (kind === "accessor") {
				if (result === void 0) continue;
				if (result === null || typeof result !== "object") throw new TypeError("Object expected");
				if (_ = accept(result.get)) descriptor.get = _;
				if (_ = accept(result.set)) descriptor.set = _;
				if (_ = accept(result.init)) initializers.unshift(_);
			} else if (_ = accept(result)) {
				if (kind === "field") initializers.unshift(_);
				else descriptor[key] = _;
			}
		}
		if (target) Object.defineProperty(target, contextIn.name, descriptor);
		done = true;
	}
	function __runInitializers(thisArg, initializers, value) {
		var useValue = arguments.length > 2;
		for (var i = 0; i < initializers.length; i++) value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
		return useValue ? value : void 0;
	}
	function __propKey(x) {
		return typeof x === "symbol" ? x : "".concat(x);
	}
	function __setFunctionName(f, name, prefix) {
		if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
		return Object.defineProperty(f, "name", {
			configurable: true,
			value: prefix ? "".concat(prefix, " ", name) : name
		});
	}
	function __metadata(metadataKey, metadataValue) {
		if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
	}
	function __awaiter(thisArg, _arguments, P, generator) {
		function adopt(value) {
			return value instanceof P ? value : new P(function(resolve) {
				resolve(value);
			});
		}
		return new (P || (P = Promise))(function(resolve, reject) {
			function fulfilled(value) {
				try {
					step(generator.next(value));
				} catch (e) {
					reject(e);
				}
			}
			function rejected(value) {
				try {
					step(generator["throw"](value));
				} catch (e) {
					reject(e);
				}
			}
			function step(result) {
				result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
			}
			step((generator = generator.apply(thisArg, _arguments || [])).next());
		});
	}
	function __generator(thisArg, body) {
		var _ = {
			label: 0,
			sent: function() {
				if (t[0] & 1) throw t[1];
				return t[1];
			},
			trys: [],
			ops: []
		}, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
		return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
			return this;
		}), g;
		function verb(n) {
			return function(v) {
				return step([n, v]);
			};
		}
		function step(op) {
			if (f) throw new TypeError("Generator is already executing.");
			while (g && (g = 0, op[0] && (_ = 0)), _) try {
				if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
				if (y = 0, t) op = [op[0] & 2, t.value];
				switch (op[0]) {
					case 0:
					case 1:
						t = op;
						break;
					case 4:
						_.label++;
						return {
							value: op[1],
							done: false
						};
					case 5:
						_.label++;
						y = op[1];
						op = [0];
						continue;
					case 7:
						op = _.ops.pop();
						_.trys.pop();
						continue;
					default:
						if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
							_ = 0;
							continue;
						}
						if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
							_.label = op[1];
							break;
						}
						if (op[0] === 6 && _.label < t[1]) {
							_.label = t[1];
							t = op;
							break;
						}
						if (t && _.label < t[2]) {
							_.label = t[2];
							_.ops.push(op);
							break;
						}
						if (t[2]) _.ops.pop();
						_.trys.pop();
						continue;
				}
				op = body.call(thisArg, _);
			} catch (e) {
				op = [6, e];
				y = 0;
			} finally {
				f = t = 0;
			}
			if (op[0] & 5) throw op[1];
			return {
				value: op[0] ? op[1] : void 0,
				done: true
			};
		}
	}
	function __exportStar(m, o) {
		for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
	}
	function __values(o) {
		var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
		if (m) return m.call(o);
		if (o && typeof o.length === "number") return { next: function() {
			if (o && i >= o.length) o = void 0;
			return {
				value: o && o[i++],
				done: !o
			};
		} };
		throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
	}
	function __read(o, n) {
		var m = typeof Symbol === "function" && o[Symbol.iterator];
		if (!m) return o;
		var i = m.call(o), r, ar = [], e;
		try {
			while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
		} catch (error) {
			e = { error };
		} finally {
			try {
				if (r && !r.done && (m = i["return"])) m.call(i);
			} finally {
				if (e) throw e.error;
			}
		}
		return ar;
	}
	function __spread() {
		for (var ar = [], i = 0; i < arguments.length; i++) ar = ar.concat(__read(arguments[i]));
		return ar;
	}
	function __spreadArrays() {
		for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
		for (var r = Array(s), k = 0, i = 0; i < il; i++) for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++) r[k] = a[j];
		return r;
	}
	function __spreadArray(to, from, pack) {
		if (pack || arguments.length === 2) {
			for (var i = 0, l = from.length, ar; i < l; i++) if (ar || !(i in from)) {
				if (!ar) ar = Array.prototype.slice.call(from, 0, i);
				ar[i] = from[i];
			}
		}
		return to.concat(ar || Array.prototype.slice.call(from));
	}
	function __await(v) {
		return this instanceof __await ? (this.v = v, this) : new __await(v);
	}
	function __asyncGenerator(thisArg, _arguments, generator) {
		if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
		var g = generator.apply(thisArg, _arguments || []), i, q = [];
		return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
			return this;
		}, i;
		function awaitReturn(f) {
			return function(v) {
				return Promise.resolve(v).then(f, reject);
			};
		}
		function verb(n, f) {
			if (g[n]) {
				i[n] = function(v) {
					return new Promise(function(a, b) {
						q.push([
							n,
							v,
							a,
							b
						]) > 1 || resume(n, v);
					});
				};
				if (f) i[n] = f(i[n]);
			}
		}
		function resume(n, v) {
			try {
				step(g[n](v));
			} catch (e) {
				settle(q[0][3], e);
			}
		}
		function step(r) {
			r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
		}
		function fulfill(value) {
			resume("next", value);
		}
		function reject(value) {
			resume("throw", value);
		}
		function settle(f, v) {
			if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
		}
	}
	function __asyncDelegator(o) {
		var i = {}, p;
		return verb("next"), verb("throw", function(e) {
			throw e;
		}), verb("return"), i[Symbol.iterator] = function() {
			return this;
		}, i;
		function verb(n, f) {
			i[n] = o[n] ? function(v) {
				return (p = !p) ? {
					value: __await(o[n](v)),
					done: false
				} : f ? f(v) : v;
			} : f;
		}
	}
	function __asyncValues(o) {
		if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
		var m = o[Symbol.asyncIterator], i;
		return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
			return this;
		}, i);
		function verb(n) {
			i[n] = o[n] && function(v) {
				return new Promise(function(resolve, reject) {
					v = o[n](v), settle(resolve, reject, v.done, v.value);
				});
			};
		}
		function settle(resolve, reject, d, v) {
			Promise.resolve(v).then(function(v) {
				resolve({
					value: v,
					done: d
				});
			}, reject);
		}
	}
	function __makeTemplateObject(cooked, raw) {
		if (Object.defineProperty) Object.defineProperty(cooked, "raw", { value: raw });
		else cooked.raw = raw;
		return cooked;
	}
	function __importStar(mod) {
		if (mod && mod.__esModule) return mod;
		var result = {};
		if (mod != null) {
			for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
		}
		__setModuleDefault(result, mod);
		return result;
	}
	function __importDefault(mod) {
		return mod && mod.__esModule ? mod : { default: mod };
	}
	function __classPrivateFieldGet(receiver, state, kind, f) {
		if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
		if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
		return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
	}
	function __classPrivateFieldSet(receiver, state, value, kind, f) {
		if (kind === "m") throw new TypeError("Private method is not writable");
		if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
		if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
		return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
	}
	function __classPrivateFieldIn(state, receiver) {
		if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
		return typeof state === "function" ? receiver === state : state.has(receiver);
	}
	function __addDisposableResource(env, value, async) {
		if (value !== null && value !== void 0) {
			if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
			var dispose, inner;
			if (async) {
				if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
				dispose = value[Symbol.asyncDispose];
			}
			if (dispose === void 0) {
				if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
				dispose = value[Symbol.dispose];
				if (async) inner = dispose;
			}
			if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
			if (inner) dispose = function() {
				try {
					inner.call(this);
				} catch (e) {
					return Promise.reject(e);
				}
			};
			env.stack.push({
				value,
				dispose,
				async
			});
		} else if (async) env.stack.push({ async: true });
		return value;
	}
	function __disposeResources(env) {
		function fail(e) {
			env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
			env.hasError = true;
		}
		var r, s = 0;
		function next() {
			while (r = env.stack.pop()) try {
				if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
				if (r.dispose) {
					var result = r.dispose.call(r.value);
					if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) {
						fail(e);
						return next();
					});
				} else s |= 1;
			} catch (e) {
				fail(e);
			}
			if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
			if (env.hasError) throw env.error;
		}
		return next();
	}
	function __rewriteRelativeImportExtension(path, preserveJsx, extraExtensions, ignoreCase) {
		if (typeof path === "string" && /^\.\.?\//.test(path)) {
			if (extraExtensions) for (var extension in extraExtensions) {
				var suffix = path.slice(-extension.length);
				if (suffix === extension || ignoreCase && suffix.toLowerCase() === extension.toLowerCase()) {
					var output = extraExtensions[extension];
					return output === extension ? path : path.slice(0, -extension.length) + output;
				}
			}
			return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
				return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
			});
		}
		return path;
	}
	var extendStatics;
	var __assign;
	var __createBinding;
	var __setModuleDefault;
	var ownKeys;
	var _SuppressedError;
	var tslib_es6_default;
	var init_tslib_es6 = __esmMin((() => {
		extendStatics = function(d, b) {
			extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
				d.__proto__ = b;
			} || function(d, b) {
				for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
			};
			return extendStatics(d, b);
		};
		__assign = function() {
			__assign = Object.assign || function __assign(t) {
				for (var s, i = 1, n = arguments.length; i < n; i++) {
					s = arguments[i];
					for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
				}
				return t;
			};
			return __assign.apply(this, arguments);
		};
		__createBinding = Object.create ? (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			var desc = Object.getOwnPropertyDescriptor(m, k);
			if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
				enumerable: true,
				get: function() {
					return m[k];
				}
			};
			Object.defineProperty(o, k2, desc);
		}) : (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			o[k2] = m[k];
		});
		__setModuleDefault = Object.create ? (function(o, v) {
			Object.defineProperty(o, "default", {
				enumerable: true,
				value: v
			});
		}) : function(o, v) {
			o["default"] = v;
		};
		ownKeys = function(o) {
			ownKeys = Object.getOwnPropertyNames || function(o) {
				var ar = [];
				for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
				return ar;
			};
			return ownKeys(o);
		};
		_SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
			var e = new Error(message);
			return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
		};
		tslib_es6_default = {
			__extends,
			__assign,
			__rest,
			__decorate,
			__param,
			__esDecorate,
			__runInitializers,
			__propKey,
			__setFunctionName,
			__metadata,
			__awaiter,
			__generator,
			__createBinding,
			__exportStar,
			__values,
			__read,
			__spread,
			__spreadArrays,
			__spreadArray,
			__await,
			__asyncGenerator,
			__asyncDelegator,
			__asyncValues,
			__makeTemplateObject,
			__importStar,
			__importDefault,
			__classPrivateFieldGet,
			__classPrivateFieldSet,
			__classPrivateFieldIn,
			__addDisposableResource,
			__disposeResources,
			__rewriteRelativeImportExtension
		};
	}));
	var require_errors = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.E_CANCELED = exports.E_ALREADY_LOCKED = exports.E_TIMEOUT = void 0;
		exports.E_TIMEOUT = new Error("timeout while waiting for mutex to become available");
		exports.E_ALREADY_LOCKED = new Error("mutex already locked");
		exports.E_CANCELED = new Error("request for lock canceled");
	}));
	var require_Semaphore = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		var tslib_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports));
		var errors_1 = require_errors();
		var Semaphore = function() {
			function Semaphore(_value, _cancelError) {
				if (_cancelError === void 0) _cancelError = errors_1.E_CANCELED;
				this._value = _value;
				this._cancelError = _cancelError;
				this._queue = [];
				this._weightedWaiters = [];
			}
			Semaphore.prototype.acquire = function(weight, priority) {
				var _this = this;
				if (weight === void 0) weight = 1;
				if (priority === void 0) priority = 0;
				if (weight <= 0) throw new Error("invalid weight ".concat(weight, ": must be positive"));
				return new Promise(function(resolve, reject) {
					var task = {
						resolve,
						reject,
						weight,
						priority
					};
					var i = findIndexFromEnd(_this._queue, function(other) {
						return priority <= other.priority;
					});
					if (i === -1 && weight <= _this._value) _this._dispatchItem(task);
					else _this._queue.splice(i + 1, 0, task);
				});
			};
			Semaphore.prototype.runExclusive = function(callback_1) {
				return tslib_1.__awaiter(this, arguments, void 0, function(callback, weight, priority) {
					var _a, value, release;
					if (weight === void 0) weight = 1;
					if (priority === void 0) priority = 0;
					return tslib_1.__generator(this, function(_b) {
						switch (_b.label) {
							case 0: return [4, this.acquire(weight, priority)];
							case 1:
								_a = _b.sent(), value = _a[0], release = _a[1];
								_b.label = 2;
							case 2:
								_b.trys.push([
									2,
									,
									4,
									5
								]);
								return [4, callback(value)];
							case 3: return [2, _b.sent()];
							case 4:
								release();
								return [7];
							case 5: return [2];
						}
					});
				});
			};
			Semaphore.prototype.waitForUnlock = function(weight, priority) {
				var _this = this;
				if (weight === void 0) weight = 1;
				if (priority === void 0) priority = 0;
				if (weight <= 0) throw new Error("invalid weight ".concat(weight, ": must be positive"));
				if (this._couldLockImmediately(weight, priority)) return Promise.resolve();
				else return new Promise(function(resolve) {
					if (!_this._weightedWaiters[weight - 1]) _this._weightedWaiters[weight - 1] = [];
					insertSorted(_this._weightedWaiters[weight - 1], {
						resolve,
						priority
					});
				});
			};
			Semaphore.prototype.isLocked = function() {
				return this._value <= 0;
			};
			Semaphore.prototype.getValue = function() {
				return this._value;
			};
			Semaphore.prototype.setValue = function(value) {
				this._value = value;
				this._dispatchQueue();
			};
			Semaphore.prototype.release = function(weight) {
				if (weight === void 0) weight = 1;
				if (weight <= 0) throw new Error("invalid weight ".concat(weight, ": must be positive"));
				this._value += weight;
				this._dispatchQueue();
			};
			Semaphore.prototype.cancel = function() {
				var _this = this;
				this._queue.forEach(function(entry) {
					return entry.reject(_this._cancelError);
				});
				this._queue = [];
			};
			Semaphore.prototype._dispatchQueue = function() {
				this._drainUnlockWaiters();
				while (this._queue.length > 0 && this._queue[0].weight <= this._value) {
					this._dispatchItem(this._queue.shift());
					this._drainUnlockWaiters();
				}
			};
			Semaphore.prototype._dispatchItem = function(item) {
				var previousValue = this._value;
				this._value -= item.weight;
				item.resolve([previousValue, this._newReleaser(item.weight)]);
			};
			Semaphore.prototype._newReleaser = function(weight) {
				var _this = this;
				var called = false;
				return function() {
					if (called) return;
					called = true;
					_this.release(weight);
				};
			};
			Semaphore.prototype._drainUnlockWaiters = function() {
				if (this._queue.length === 0) for (var weight = this._value; weight > 0; weight--) {
					var waiters = this._weightedWaiters[weight - 1];
					if (!waiters) continue;
					waiters.forEach(function(waiter) {
						return waiter.resolve();
					});
					this._weightedWaiters[weight - 1] = [];
				}
				else {
					var queuedPriority_1 = this._queue[0].priority;
					for (var weight = this._value; weight > 0; weight--) {
						var waiters = this._weightedWaiters[weight - 1];
						if (!waiters) continue;
						var i = waiters.findIndex(function(waiter) {
							return waiter.priority <= queuedPriority_1;
						});
						(i === -1 ? waiters : waiters.splice(0, i)).forEach((function(waiter) {
							return waiter.resolve();
						}));
					}
				}
			};
			Semaphore.prototype._couldLockImmediately = function(weight, priority) {
				return (this._queue.length === 0 || this._queue[0].priority < priority) && weight <= this._value;
			};
			return Semaphore;
		}();
		function insertSorted(a, v) {
			var i = findIndexFromEnd(a, function(other) {
				return v.priority <= other.priority;
			});
			a.splice(i + 1, 0, v);
		}
		function findIndexFromEnd(a, predicate) {
			for (var i = a.length - 1; i >= 0; i--) if (predicate(a[i])) return i;
			return -1;
		}
		exports.default = Semaphore;
	}));
	var require_Mutex = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		var tslib_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports));
		var Semaphore_1 = require_Semaphore();
		exports.default = function() {
			function Mutex(cancelError) {
				this._semaphore = new Semaphore_1.default(1, cancelError);
			}
			Mutex.prototype.acquire = function() {
				return tslib_1.__awaiter(this, arguments, void 0, function(priority) {
					var _a, releaser;
					if (priority === void 0) priority = 0;
					return tslib_1.__generator(this, function(_b) {
						switch (_b.label) {
							case 0: return [4, this._semaphore.acquire(1, priority)];
							case 1:
								_a = _b.sent(), releaser = _a[1];
								return [2, releaser];
						}
					});
				});
			};
			Mutex.prototype.runExclusive = function(callback, priority) {
				if (priority === void 0) priority = 0;
				return this._semaphore.runExclusive(function() {
					return callback();
				}, 1, priority);
			};
			Mutex.prototype.isLocked = function() {
				return this._semaphore.isLocked();
			};
			Mutex.prototype.waitForUnlock = function(priority) {
				if (priority === void 0) priority = 0;
				return this._semaphore.waitForUnlock(1, priority);
			};
			Mutex.prototype.release = function() {
				if (this._semaphore.isLocked()) this._semaphore.release();
			};
			Mutex.prototype.cancel = function() {
				return this._semaphore.cancel();
			};
			return Mutex;
		}();
	}));
	var require_withTimeout = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.withTimeout = void 0;
		var tslib_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports));
		var errors_1 = require_errors();
		function withTimeout(sync, timeout, timeoutError) {
			var _this = this;
			if (timeoutError === void 0) timeoutError = errors_1.E_TIMEOUT;
			return {
				acquire: function(weightOrPriority, priority) {
					var weight;
					if (isSemaphore(sync)) weight = weightOrPriority;
					else {
						weight = void 0;
						priority = weightOrPriority;
					}
					if (weight !== void 0 && weight <= 0) throw new Error("invalid weight ".concat(weight, ": must be positive"));
					return new Promise(function(resolve, reject) {
						return tslib_1.__awaiter(_this, void 0, void 0, function() {
							var isTimeout, handle, ticket, release, e_1;
							return tslib_1.__generator(this, function(_a) {
								switch (_a.label) {
									case 0:
										isTimeout = false;
										handle = setTimeout(function() {
											isTimeout = true;
											reject(timeoutError);
										}, timeout);
										_a.label = 1;
									case 1:
										_a.trys.push([
											1,
											3,
											,
											4
										]);
										return [4, isSemaphore(sync) ? sync.acquire(weight, priority) : sync.acquire(priority)];
									case 2:
										ticket = _a.sent();
										if (isTimeout) {
											release = Array.isArray(ticket) ? ticket[1] : ticket;
											release();
										} else {
											clearTimeout(handle);
											resolve(ticket);
										}
										return [3, 4];
									case 3:
										e_1 = _a.sent();
										if (!isTimeout) {
											clearTimeout(handle);
											reject(e_1);
										}
										return [3, 4];
									case 4: return [2];
								}
							});
						});
					});
				},
				runExclusive: function(callback, weight, priority) {
					return tslib_1.__awaiter(this, void 0, void 0, function() {
						var release, ticket;
						return tslib_1.__generator(this, function(_a) {
							switch (_a.label) {
								case 0:
									release = function() {};
									_a.label = 1;
								case 1:
									_a.trys.push([
										1,
										,
										7,
										8
									]);
									return [4, this.acquire(weight, priority)];
								case 2:
									ticket = _a.sent();
									if (!Array.isArray(ticket)) return [3, 4];
									release = ticket[1];
									return [4, callback(ticket[0])];
								case 3: return [2, _a.sent()];
								case 4:
									release = ticket;
									return [4, callback()];
								case 5: return [2, _a.sent()];
								case 6: return [3, 8];
								case 7:
									release();
									return [7];
								case 8: return [2];
							}
						});
					});
				},
				release: function(weight) {
					sync.release(weight);
				},
				cancel: function() {
					return sync.cancel();
				},
				waitForUnlock: function(weightOrPriority, priority) {
					var weight;
					if (isSemaphore(sync)) weight = weightOrPriority;
					else {
						weight = void 0;
						priority = weightOrPriority;
					}
					if (weight !== void 0 && weight <= 0) throw new Error("invalid weight ".concat(weight, ": must be positive"));
					return new Promise(function(resolve, reject) {
						var handle = setTimeout(function() {
							return reject(timeoutError);
						}, timeout);
						(isSemaphore(sync) ? sync.waitForUnlock(weight, priority) : sync.waitForUnlock(priority)).then(function() {
							clearTimeout(handle);
							resolve();
						});
					});
				},
				isLocked: function() {
					return sync.isLocked();
				},
				getValue: function() {
					return sync.getValue();
				},
				setValue: function(value) {
					return sync.setValue(value);
				}
			};
		}
		exports.withTimeout = withTimeout;
		function isSemaphore(sync) {
			return sync.getValue !== void 0;
		}
	}));
	var require_tryAcquire = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.tryAcquire = void 0;
		var errors_1 = require_errors();
		var withTimeout_1 = require_withTimeout();
		function tryAcquire(sync, alreadyAcquiredError) {
			if (alreadyAcquiredError === void 0) alreadyAcquiredError = errors_1.E_ALREADY_LOCKED;
			return (0, withTimeout_1.withTimeout)(sync, 0, alreadyAcquiredError);
		}
		exports.tryAcquire = tryAcquire;
	}));
	var require_lib = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.tryAcquire = exports.withTimeout = exports.Semaphore = exports.Mutex = void 0;
		var tslib_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports));
		var Mutex_1 = require_Mutex();
		Object.defineProperty(exports, "Mutex", {
			enumerable: true,
			get: function() {
				return Mutex_1.default;
			}
		});
		var Semaphore_1 = require_Semaphore();
		Object.defineProperty(exports, "Semaphore", {
			enumerable: true,
			get: function() {
				return Semaphore_1.default;
			}
		});
		var withTimeout_1 = require_withTimeout();
		Object.defineProperty(exports, "withTimeout", {
			enumerable: true,
			get: function() {
				return withTimeout_1.withTimeout;
			}
		});
		var tryAcquire_1 = require_tryAcquire();
		Object.defineProperty(exports, "tryAcquire", {
			enumerable: true,
			get: function() {
				return tryAcquire_1.tryAcquire;
			}
		});
		tslib_1.__exportStar(require_errors(), exports);
	}));
	var require_validators = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.Validators = void 0;
		var utils_1 = require_utils$1();
		var Validators = class {
			static u8ArraysEqual(arr, b, message) {
				if (!utils_1.Utils.u8ArraysEqual(arr, b)) throw new Error(message ?? "Arrays must be equal");
			}
			static arrayLengthEquals(arr, len, message) {
				if (arr.length !== len) throw new Error(message ?? `Array length must be ${len}`);
			}
			static arrayLengthAtLeast(arr, len, message) {
				if (arr.length < len) throw new Error(message ?? `Array length must be at least ${len}`);
			}
		};
		exports.Validators = Validators;
	}));
	var require_web_worker_sleep = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.workerSleep = void 0;
		var timeoutSleep = (ms) => new Promise((resolve) => setTimeout(() => resolve(void 0), ms));
		var createWorkerSleep = () => {
			let worker;
			let initialized = false;
			let nextId = 0;
			const pending = new Map();
			const fallbackToTimeout = () => {
				const stuck = [...pending.values()];
				pending.clear();
				try {
					worker?.terminate();
				} catch {}
				worker = void 0;
				for (const { resolve, ms } of stuck) setTimeout(resolve, ms);
			};
			const initWorker = () => {
				initialized = true;
				if (!(typeof document !== "undefined" && typeof Worker !== "undefined" && typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function")) return;
				let url;
				try {
					url = URL.createObjectURL(new Blob([`self.onmessage = function(e) {
              setTimeout(function() {
                self.postMessage(e.data.id);
              }, e.data.ms);
            }`], { type: "text/javascript" }));
					const blobUrl = url;
					const w = new Worker(blobUrl);
					w.onmessage = (e) => {
						URL.revokeObjectURL(blobUrl);
						const entry = pending.get(e.data);
						if (entry) {
							pending.delete(e.data);
							entry.resolve();
						}
					};
					w.onerror = () => {
						URL.revokeObjectURL(blobUrl);
						fallbackToTimeout();
					};
					worker = w;
				} catch {
					if (url) URL.revokeObjectURL(url);
					worker = void 0;
				}
			};
			return (ms) => {
				if (ms <= 0) return Promise.resolve(void 0);
				if (!initialized) initWorker();
				const w = worker;
				if (!w) return timeoutSleep(ms);
				return new Promise((resolve) => {
					const id = nextId++;
					pending.set(id, {
						resolve: () => resolve(void 0),
						ms
					});
					try {
						w.postMessage({
							id,
							ms
						});
					} catch {
						fallbackToTimeout();
					}
				});
			};
		};
		exports.workerSleep = createWorkerSleep();
	}));
	var require_utils$1 = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.Utils = void 0;
		var validators_1 = require_validators();
		var web_worker_sleep_1 = require_web_worker_sleep();
		exports.Utils = class Utils {
			static numberToHex(n) {
				const hex = n.toString(16);
				return hex.length === 1 ? `0${hex}` : hex;
			}
			static bufToHex(buf, separator = " ") {
				return (buf instanceof DataView ? this.dataViewToNumberArray(buf) : Array.from(buf)).map((n) => Utils.numberToHex(n)).join(separator);
			}
			static hexToBuf(str) {
				const match = str.match(/[\da-f]{2}/gi);
				if (!match) return new Uint8Array();
				return new Uint8Array(match.map((h) => {
					return parseInt(h, 16);
				}));
			}
			static dataViewToNumberArray(dw) {
				const a = [];
				for (let i = 0; i < dw.byteLength; i++) a.push(dw.getUint8(i));
				return a;
			}
			static dataViewToU8Array(dw) {
				return Uint8Array.from(this.dataViewToNumberArray(dw));
			}
			static u8ArrayToString(arr) {
				return new TextDecoder().decode(arr);
			}
			static countPixelsForBitmapPacket(buf, printheadPixels, mode = "auto") {
				let total = 0;
				const parts = [
					0,
					0,
					0
				];
				const chunkSize = Math.floor(printheadPixels / 8 / 3);
				let split = buf.byteLength <= chunkSize * 3;
				if (mode === "total") split = false;
				else if (mode === "split") {
					if (buf.byteLength > chunkSize * 3) console.warn(`Can't use split mode: buffer size (${buf.byteLength}) is large than chunk size * 3 (${chunkSize * 3}), maybe printheadPixels is set incorrectly`);
					else split = true;
				}
				buf.forEach((value, byteN) => {
					const chunkIdx = Math.floor(byteN / chunkSize);
					for (let bitN = 0; bitN < 8; bitN++) if ((value & 1 << bitN) !== 0) {
						total++;
						if (!split) continue;
						if (chunkIdx > 2) {
							console.warn(`Overflow (chunk index ${chunkIdx})`);
							continue;
						}
						parts[chunkIdx]++;
						if (parts[chunkIdx] > 255) console.warn("Pixel count overflow");
					}
				});
				if (split) return {
					total,
					parts
				};
				const [c, b] = this.u16ToBytes(total);
				return {
					total,
					parts: [
						0,
						b,
						c
					]
				};
			}
			static u16ToBytes(n) {
				return [n >> 8 & 255, n % 256 & 255];
			}
			static u32ToBytes(n) {
				return [
					n >> 24 & 255,
					n >> 16 & 255,
					n >> 8 & 255,
					n & 255
				];
			}
			static bytesToI16(arr) {
				validators_1.Validators.arrayLengthEquals(arr, 2);
				return new DataView(arr.buffer).getInt16(0, false);
			}
			static bytesToU16(arr) {
				validators_1.Validators.arrayLengthEquals(arr, 2);
				return new DataView(arr.buffer).getUint16(0, false);
			}
			static bytesToI32(arr) {
				validators_1.Validators.arrayLengthEquals(arr, 4);
				return new DataView(arr.buffer).getInt32(0, false);
			}
			static bytesToU32(arr) {
				validators_1.Validators.arrayLengthEquals(arr, 4);
				return new DataView(arr.buffer).getUint32(0, false);
			}
			static bytesToBitPositions(arr) {
				const result = [];
				const len = arr.length;
				for (let i = 0; i < len; i++) {
					const byte = arr[i];
					if (byte === 0) continue;
					const byteOffset = (len - 1 - i) * 8;
					for (let bit = 0; bit < 8; bit++) if ((byte & 1 << bit) !== 0) result.push(byteOffset + bit + 1);
				}
				return result;
			}
			static u8ArraysEqual(a, b) {
				return a.length === b.length && a.every((el, i) => el === b[i]);
			}
			static u8ArrayAppend(src, data) {
				const newBuf = new Uint8Array(src.length + data.length);
				newBuf.set(src, 0);
				newBuf.set(data, src.length);
				return newBuf;
			}
			static sleep(ms) {
				return (0, web_worker_sleep_1.workerSleep)(ms);
			}
			static hasSubarrayAtPos(arr, sub, pos) {
				if (pos > arr.length - sub.length) return false;
				for (let i = 0; i < sub.length; i++) if (arr[pos + i] !== sub[i]) return false;
				return true;
			}
			static async doUntilTrue(fn, attempts, delay) {
				let lastError = new Error("Maximum attempts reached");
				for (let attempt = 0; attempt < attempts; attempt++) try {
					if (await fn()) return;
					await Utils.sleep(delay);
				} catch (e) {
					console.warn(`Attempt ${attempt + 1} failed:`, e);
					lastError = e;
				}
				throw lastError;
			}
		};
	}));
	var require_image_encoder = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.ImageEncoder = exports.CanvasImageSource = void 0;
		var _1 = require_utils();
		var packets_1 = require_packets();
		var CanvasImageSource = class CanvasImageSource {
			constructor(iData, width, height) {
				this.iData = iData;
				this.width = width;
				this.height = height;
			}
			static fromCanvas(canvas) {
				const iData = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
				return new CanvasImageSource(iData, canvas.width, canvas.height);
			}
			getPixelColor(x, y, printDirection = "left") {
				let idx = y * this.iData.width + x;
				if (printDirection === "left") idx = (this.iData.height - 1 - x) * this.iData.width + y;
				idx *= 4;
				return this.iData.data[idx + 2] | this.iData.data[idx + 1] << 8 | this.iData.data[idx] << 16;
			}
		};
		exports.CanvasImageSource = CanvasImageSource;
		exports.ImageEncoder = class ImageEncoder {
			static encodeCanvas(canvas, pageColor, printDirection) {
				const imageSource = CanvasImageSource.fromCanvas(canvas);
				return ImageEncoder.encode(imageSource, pageColor, printDirection);
			}
			static colorToGrayLevel(color) {
				const red = color >> 16 & 255;
				const green = color >> 8 & 255;
				const blue = color & 255;
				const luminance = .299 * red + .587 * green + .114 * blue;
				return Math.max(0, Math.min(15, Math.round((1 - luminance / 255) * 15)));
			}
			static encode(source, pageColor, printDirection) {
				const rowsData = [];
				const isGrayscale = pageColor === packets_1.PageColorType.Grayscale;
				let originalCols = source.width;
				let rows = source.height;
				if (printDirection === "left") {
					originalCols = source.height;
					rows = source.width;
				}
				const cols = Math.ceil(originalCols / 8) * 8;
				for (let row = 0; row < rows; row++) {
					let isVoid = true;
					let blackPixelsCount = 0;
					let redPixelsCount = 0;
					let grayPixelsCount = 0;
					const blackRowData = isGrayscale ? void 0 : new Uint8Array(cols / 8);
					const redRowData = isGrayscale ? void 0 : new Uint8Array(cols / 8);
					const grayRowData = isGrayscale ? new Uint8Array(cols / 2) : void 0;
					if (isGrayscale) for (let colPair = 0; colPair < cols / 2; colPair++) {
						const col1 = colPair * 2;
						const col2 = col1 + 1;
						const level1 = col1 < originalCols ? ImageEncoder.colorToGrayLevel(source.getPixelColor(col1, row, printDirection)) : 0;
						const level2 = col2 < originalCols ? ImageEncoder.colorToGrayLevel(source.getPixelColor(col2, row, printDirection)) : 0;
						if (level1 !== 0) {
							isVoid = false;
							grayPixelsCount++;
						}
						if (level2 !== 0) {
							isVoid = false;
							grayPixelsCount++;
						}
						grayRowData[colPair] = level1 << 4 | level2;
					}
					else for (let colOct = 0; colOct < cols / 8; colOct++) {
						let blackPixelsOctet = 0;
						let redPixelsOctet = 0;
						for (let colBit = 0; colBit < 8; colBit++) {
							const col = colOct * 8 + colBit;
							const color = source.getPixelColor(col, row, printDirection);
							if (col >= originalCols) continue;
							if (color === 0xff0000 && pageColor === packets_1.PageColorType.DoubleColor) {
								redPixelsOctet |= 1 << 7 - colBit;
								isVoid = false;
								redPixelsCount++;
							} else if (color !== 0xffffff) {
								blackPixelsOctet |= 1 << 7 - colBit;
								isVoid = false;
								blackPixelsCount++;
							}
						}
						blackRowData[colOct] = blackPixelsOctet;
						redRowData[colOct] = redPixelsOctet;
					}
					const newPart = {
						dataType: isVoid ? "void" : "pixels",
						rowNumber: row,
						repeat: 1,
						rowDataBlack: isVoid ? void 0 : blackRowData,
						rowDataRed: isVoid ? void 0 : redRowData,
						rowDataGray: isVoid ? void 0 : grayRowData,
						blackPixelsCount,
						redPixelsCount,
						grayPixelsCount
					};
					if (rowsData.length === 0) rowsData.push(newPart);
					else {
						const lastPacket = rowsData[rowsData.length - 1];
						let same = newPart.dataType === lastPacket.dataType;
						if (same && newPart.dataType === "pixels") {
							if (isGrayscale) same = _1.Utils.u8ArraysEqual(newPart.rowDataGray, lastPacket.rowDataGray);
							else same = _1.Utils.u8ArraysEqual(newPart.rowDataBlack, lastPacket.rowDataBlack) && _1.Utils.u8ArraysEqual(newPart.rowDataRed, lastPacket.rowDataRed);
						}
						if (same) lastPacket.repeat++;
						else rowsData.push(newPart);
						const checkInterval = isGrayscale ? 100 : 200;
						if (row % checkInterval === checkInterval - 1) rowsData.push({
							dataType: "check",
							rowNumber: row,
							repeat: 0,
							blackPixelsCount: 0,
							redPixelsCount: 0
						});
					}
				}
				return {
					cols,
					rows,
					rowsData,
					pageColor
				};
			}
			static indexPixels(data) {
				const result = [];
				for (let bytePos = 0; bytePos < data.byteLength; bytePos++) {
					const b = data[bytePos];
					for (let bitPos = 0; bitPos < 8; bitPos++) if (b & 1 << 7 - bitPos) result.push(..._1.Utils.u16ToBytes(bytePos * 8 + bitPos));
				}
				return new Uint8Array(result);
			}
		};
	}));
	var require_utils = __commonJSMin(((exports, module, this$6) => {
		var __createBinding = this$6 && this$6.__createBinding || (Object.create ? (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			var desc = Object.getOwnPropertyDescriptor(m, k);
			if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
				enumerable: true,
				get: function() {
					return m[k];
				}
			};
			Object.defineProperty(o, k2, desc);
		}) : (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			o[k2] = m[k];
		}));
		var __exportStar = this$6 && this$6.__exportStar || function(m, exports) {
			for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
		};
		Object.defineProperty(exports, "__esModule", { value: true });
		__exportStar(require_utils$1(), exports);
		__exportStar(require_validators(), exports);
		__exportStar(require_image_encoder(), exports);
	}));
	var require_crc32 = __commonJSMin(((exports) => {
		var define;
		(function(factory) {
			if (typeof DO_NOT_EXPORT_CRC === "undefined") {
				if ("object" === typeof exports) factory(exports);
				else if ("function" === typeof define && define.amd) define(function() {
					var module = {};
					factory(module);
					return module;
				});
				else factory({});
			} else factory({});
		})(function(CRC32) {
			CRC32.version = "1.2.2";
			function signed_crc_table() {
				var c = 0, table = new Array(256);
				for (var n = 0; n != 256; ++n) {
					c = n;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
					table[n] = c;
				}
				return typeof Int32Array !== "undefined" ? new Int32Array(table) : table;
			}
			var T0 = signed_crc_table();
			function slice_by_16_tables(T) {
				var c = 0, v = 0, n = 0, table = typeof Int32Array !== "undefined" ? new Int32Array(4096) : new Array(4096);
				for (n = 0; n != 256; ++n) table[n] = T[n];
				for (n = 0; n != 256; ++n) {
					v = T[n];
					for (c = 256 + n; c < 4096; c += 256) v = table[c] = v >>> 8 ^ T[v & 255];
				}
				var out = [];
				for (n = 1; n != 16; ++n) out[n - 1] = typeof Int32Array !== "undefined" ? table.subarray(n * 256, n * 256 + 256) : table.slice(n * 256, n * 256 + 256);
				return out;
			}
			var TT = slice_by_16_tables(T0);
			var T1 = TT[0], T2 = TT[1], T3 = TT[2], T4 = TT[3], T5 = TT[4];
			var T6 = TT[5], T7 = TT[6], T8 = TT[7], T9 = TT[8], Ta = TT[9];
			var Tb = TT[10], Tc = TT[11], Td = TT[12], Te = TT[13], Tf = TT[14];
			function crc32_bstr(bstr, seed) {
				var C = seed ^ -1;
				for (var i = 0, L = bstr.length; i < L;) C = C >>> 8 ^ T0[(C ^ bstr.charCodeAt(i++)) & 255];
				return ~C;
			}
			function crc32_buf(B, seed) {
				var C = seed ^ -1, L = B.length - 15, i = 0;
				for (; i < L;) C = Tf[B[i++] ^ C & 255] ^ Te[B[i++] ^ C >> 8 & 255] ^ Td[B[i++] ^ C >> 16 & 255] ^ Tc[B[i++] ^ C >>> 24] ^ Tb[B[i++]] ^ Ta[B[i++]] ^ T9[B[i++]] ^ T8[B[i++]] ^ T7[B[i++]] ^ T6[B[i++]] ^ T5[B[i++]] ^ T4[B[i++]] ^ T3[B[i++]] ^ T2[B[i++]] ^ T1[B[i++]] ^ T0[B[i++]];
				L += 15;
				while (i < L) C = C >>> 8 ^ T0[(C ^ B[i++]) & 255];
				return ~C;
			}
			function crc32_str(str, seed) {
				var C = seed ^ -1;
				for (var i = 0, L = str.length, c = 0, d = 0; i < L;) {
					c = str.charCodeAt(i++);
					if (c < 128) C = C >>> 8 ^ T0[(C ^ c) & 255];
					else if (c < 2048) {
						C = C >>> 8 ^ T0[(C ^ (192 | c >> 6 & 31)) & 255];
						C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
					} else if (c >= 55296 && c < 57344) {
						c = (c & 1023) + 64;
						d = str.charCodeAt(i++) & 1023;
						C = C >>> 8 ^ T0[(C ^ (240 | c >> 8 & 7)) & 255];
						C = C >>> 8 ^ T0[(C ^ (128 | c >> 2 & 63)) & 255];
						C = C >>> 8 ^ T0[(C ^ (128 | d >> 6 & 15 | (c & 3) << 4)) & 255];
						C = C >>> 8 ^ T0[(C ^ (128 | d & 63)) & 255];
					} else {
						C = C >>> 8 ^ T0[(C ^ (224 | c >> 12 & 15)) & 255];
						C = C >>> 8 ^ T0[(C ^ (128 | c >> 6 & 63)) & 255];
						C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
					}
				}
				return ~C;
			}
			CRC32.table = T0;
			CRC32.bstr = crc32_bstr;
			CRC32.buf = crc32_buf;
			CRC32.str = crc32_str;
		});
	}));
	var require_packet = __commonJSMin(((exports, module, this$5) => {
		var __importDefault = this$5 && this$5.__importDefault || function(mod) {
			return mod && mod.__esModule ? mod : { "default": mod };
		};
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.NiimbotCrc32Packet = exports.NiimbotPacket16 = exports.NiimbotPacket = void 0;
		var utils_1 = require_utils();
		var _1 = require_packets();
		var crc_32_1 = __importDefault(require_crc32());
		var NiimbotPacket = class NiimbotPacket {
			constructor(command, data, validResponseIds = []) {
				this._command = command;
				this._data = data instanceof Uint8Array ? data : new Uint8Array(data);
				this._validResponseIds = validResponseIds;
				this._oneWay = false;
			}
			get dataLength() {
				return this._data.length;
			}
			get length() {
				return NiimbotPacket.HEAD.length + 1 + 1 + this.dataLength + 1 + NiimbotPacket.TAIL.length;
			}
			set oneWay(value) {
				this._oneWay = value;
			}
			get oneWay() {
				return this._oneWay;
			}
			get validResponseIds() {
				return this._validResponseIds;
			}
			set validResponseIds(ids) {
				this._validResponseIds = ids;
			}
			get command() {
				return this._command;
			}
			get data() {
				return this._data;
			}
			get checksum() {
				let checksum = 0;
				checksum ^= this._command;
				checksum ^= this._data.length;
				this._data.forEach((i) => checksum ^= i);
				return checksum;
			}
			toBytes() {
				if (this._data.length > 255) throw new Error(`Packet data is too large for 8-bit length (${this._data.length} > 255)`);
				const buf = new ArrayBuffer(NiimbotPacket.HEAD.length + 1 + 1 + this._data.length + 1 + NiimbotPacket.TAIL.length);
				const arr = new Uint8Array(buf);
				let pos = 0;
				arr.set(NiimbotPacket.HEAD, pos);
				pos += NiimbotPacket.HEAD.length;
				arr[pos] = this._command;
				pos += 1;
				arr[pos] = this._data.length;
				pos += 1;
				arr.set(this._data, pos);
				pos += this._data.length;
				arr[pos] = this.checksum;
				pos += 1;
				arr.set(NiimbotPacket.TAIL, pos);
				if (this._command === _1.RequestCommandId.Connect) return new Uint8Array([3, ...arr]);
				return arr;
			}
			static fromBytes(buf) {
				const reader = new _1.SequentialDataReader(buf);
				const minPacketSize = NiimbotPacket.HEAD.length + 1 + 1 + 1 + NiimbotPacket.TAIL.length;
				if (buf.length < minPacketSize) throw new Error(`Packet is too small (${buf.length} < ${minPacketSize})`);
				utils_1.Validators.u8ArraysEqual(reader.readBytes(NiimbotPacket.HEAD.length), NiimbotPacket.HEAD, "Invalid packet head");
				const cmd = reader.readU8();
				const dataLen = reader.readU8();
				if (buf.length !== minPacketSize + dataLen) throw new Error(`Invalid packet size (${buf.length} < ${minPacketSize + dataLen})`);
				const data = reader.readBytes(dataLen);
				const checksum = reader.readU8();
				utils_1.Validators.u8ArraysEqual(reader.readBytes(NiimbotPacket.TAIL.length), NiimbotPacket.TAIL, "Invalid packet tail");
				reader.end();
				const packet = new NiimbotPacket(cmd, data);
				if (packet.checksum !== checksum) throw new Error(`Invalid packet checksum (${packet.checksum} !== ${checksum})`);
				return packet;
			}
			static fromHex(hex) {
				return NiimbotPacket.fromBytes(utils_1.Utils.hexToBuf(hex));
			}
		};
		exports.NiimbotPacket = NiimbotPacket;
		NiimbotPacket.HEAD = new Uint8Array([85, 85]);
		NiimbotPacket.TAIL = new Uint8Array([170, 170]);
		exports.NiimbotPacket16 = class NiimbotPacket16 extends NiimbotPacket {
			get length() {
				return NiimbotPacket.HEAD.length + 1 + 2 + this.dataLength + 1 + NiimbotPacket.TAIL.length;
			}
			get checksum() {
				let checksum = 0;
				checksum ^= this._command;
				checksum ^= this._data.length >> 8 & 255;
				checksum ^= this._data.length & 255;
				this._data.forEach((i) => checksum ^= i);
				return checksum;
			}
			toBytes() {
				if (this._data.length > 65535) throw new Error(`Packet data is too large for 16-bit length (${this._data.length} > 65535)`);
				const buf = new ArrayBuffer(this.length);
				const arr = new Uint8Array(buf);
				let pos = 0;
				arr.set(NiimbotPacket.HEAD, pos);
				pos += NiimbotPacket.HEAD.length;
				arr[pos] = this._command;
				pos += 1;
				arr[pos] = this._data.length >> 8 & 255;
				pos += 1;
				arr[pos] = this._data.length & 255;
				pos += 1;
				arr.set(this._data, pos);
				pos += this._data.length;
				arr[pos] = this.checksum;
				pos += 1;
				arr.set(NiimbotPacket.TAIL, pos);
				return arr;
			}
			static fromBytes(buf) {
				const reader = new _1.SequentialDataReader(buf);
				const minPacketSize = NiimbotPacket.HEAD.length + 1 + 2 + 1 + NiimbotPacket.TAIL.length;
				if (buf.length < minPacketSize) throw new Error(`Packet is too small (${buf.length} < ${minPacketSize})`);
				utils_1.Validators.u8ArraysEqual(reader.readBytes(NiimbotPacket.HEAD.length), NiimbotPacket.HEAD, "Invalid packet head");
				const cmd = reader.readU8();
				const dataLen = reader.readU16();
				if (buf.length !== minPacketSize + dataLen) throw new Error(`Invalid packet size (${buf.length} !== ${minPacketSize + dataLen})`);
				const data = reader.readBytes(dataLen);
				const checksum = reader.readU8();
				utils_1.Validators.u8ArraysEqual(reader.readBytes(NiimbotPacket.TAIL.length), NiimbotPacket.TAIL, "Invalid packet tail");
				reader.end();
				const packet = new NiimbotPacket16(cmd, data);
				if (packet.checksum !== checksum) throw new Error(`Invalid packet checksum (${packet.checksum} !== ${checksum})`);
				return packet;
			}
			static fromHex(hex) {
				return NiimbotPacket16.fromBytes(utils_1.Utils.hexToBuf(hex));
			}
		};
		exports.NiimbotCrc32Packet = class NiimbotCrc32Packet extends NiimbotPacket {
			constructor(command, chunkNumber, data, validResponseIds = []) {
				super(command, data, validResponseIds);
				this._chunkNumber = chunkNumber;
			}
			get chunkNumber() {
				return this._chunkNumber;
			}
			get checksum() {
				const data = [
					this._command,
					...utils_1.Utils.u16ToBytes(this._chunkNumber),
					this._data.length,
					...this._data
				];
				return crc_32_1.default.buf(data) >>> 0;
			}
			static fromBytes(buf) {
				const reader = new _1.SequentialDataReader(buf);
				const minPacketSize = NiimbotPacket.HEAD.length + 1 + 2 + 1 + 4 + NiimbotPacket.TAIL.length;
				if (buf.length < minPacketSize) throw new Error(`Packet is too small (${buf.length} < ${minPacketSize})`);
				utils_1.Validators.u8ArraysEqual(reader.readBytes(NiimbotPacket.HEAD.length), NiimbotPacket.HEAD, "Invalid packet head");
				const cmd = reader.readU8();
				const chunkNumber = reader.readU16();
				const dataLen = reader.readU8();
				if (buf.length !== minPacketSize + dataLen) throw new Error(`Invalid packet size (${buf.length} < ${minPacketSize + dataLen})`);
				const data = reader.readBytes(dataLen);
				const checksum = reader.readU32();
				utils_1.Validators.u8ArraysEqual(reader.readBytes(NiimbotPacket.TAIL.length), NiimbotPacket.TAIL, "Invalid packet tail");
				reader.end();
				const packet = new NiimbotCrc32Packet(cmd, chunkNumber, data);
				if (packet.checksum !== checksum) throw new Error(`Invalid packet checksum (${packet.checksum} !== ${checksum})`);
				return packet;
			}
			toBytes() {
				if (this._data.length > 255) throw new Error(`Packet data is too large for 8-bit length (${this._data.length} > 255)`);
				const buf = new ArrayBuffer(NiimbotPacket.HEAD.length + 1 + 2 + 1 + this._data.length + 4 + NiimbotPacket.TAIL.length);
				const arr = new Uint8Array(buf);
				let pos = 0;
				arr.set(NiimbotPacket.HEAD, pos);
				pos += NiimbotPacket.HEAD.length;
				arr[pos] = this._command;
				pos += 1;
				const [h, l] = utils_1.Utils.u16ToBytes(this._chunkNumber);
				arr[pos] = h;
				pos += 1;
				arr[pos] = l;
				pos += 1;
				arr[pos] = this._data.length;
				pos += 1;
				arr.set(this._data, pos);
				pos += this._data.length;
				const crc = this.checksum;
				arr[pos] = crc >> 24 & 255;
				pos += 1;
				arr[pos] = crc >> 16 & 255;
				pos += 1;
				arr[pos] = crc >> 8 & 255;
				pos += 1;
				arr[pos] = crc & 255;
				pos += 1;
				arr.set(NiimbotPacket.TAIL, pos);
				return arr;
			}
			static fromHex(hex) {
				return NiimbotCrc32Packet.fromBytes(utils_1.Utils.hexToBuf(hex));
			}
		};
	}));
	var require_commands = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.twoByteLengthPackets = exports.crc32Packets = exports.commandsMap = exports.ResponseCommandId = exports.RequestCommandId = void 0;
		var RequestCommandId;
		(function(RequestCommandId) {
			RequestCommandId[RequestCommandId["Invalid"] = -1] = "Invalid";
			RequestCommandId[RequestCommandId["Connect"] = 193] = "Connect";
			RequestCommandId[RequestCommandId["CancelPrint"] = 218] = "CancelPrint";
			RequestCommandId[RequestCommandId["GetPaperInfo"] = 89] = "GetPaperInfo";
			RequestCommandId[RequestCommandId["Heartbeat"] = 220] = "Heartbeat";
			RequestCommandId[RequestCommandId["LabelPositioningCalibration"] = 142] = "LabelPositioningCalibration";
			RequestCommandId[RequestCommandId["PageEnd"] = 227] = "PageEnd";
			RequestCommandId[RequestCommandId["PrinterLog"] = 5] = "PrinterLog";
			RequestCommandId[RequestCommandId["PageStart"] = 3] = "PageStart";
			RequestCommandId[RequestCommandId["PrintBitmapRow"] = 133] = "PrintBitmapRow";
			RequestCommandId[RequestCommandId["PrintBitmapRowIndexed"] = 131] = "PrintBitmapRowIndexed";
			RequestCommandId[RequestCommandId["PrintClear"] = 32] = "PrintClear";
			RequestCommandId[RequestCommandId["PrintEmptyRow"] = 132] = "PrintEmptyRow";
			RequestCommandId[RequestCommandId["PrintEnd"] = 243] = "PrintEnd";
			RequestCommandId[RequestCommandId["PrinterInfo"] = 64] = "PrinterInfo";
			RequestCommandId[RequestCommandId["GetPrinterCapabilities"] = 175] = "GetPrinterCapabilities";
			RequestCommandId[RequestCommandId["PrinterStatusData"] = 165] = "PrinterStatusData";
			RequestCommandId[RequestCommandId["PrinterReset"] = 40] = "PrinterReset";
			RequestCommandId[RequestCommandId["PrintQuantity"] = 21] = "PrintQuantity";
			RequestCommandId[RequestCommandId["PrintStart"] = 1] = "PrintStart";
			RequestCommandId[RequestCommandId["PrintStatus"] = 163] = "PrintStatus";
			RequestCommandId[RequestCommandId["RfidInfo"] = 26] = "RfidInfo";
			RequestCommandId[RequestCommandId["RfidInfo2"] = 28] = "RfidInfo2";
			RequestCommandId[RequestCommandId["RfidSuccessTimes"] = 84] = "RfidSuccessTimes";
			RequestCommandId[RequestCommandId["SetAutoShutdownTime"] = 39] = "SetAutoShutdownTime";
			RequestCommandId[RequestCommandId["SetDensity"] = 33] = "SetDensity";
			RequestCommandId[RequestCommandId["SetPrintSpeed"] = 34] = "SetPrintSpeed";
			RequestCommandId[RequestCommandId["SetLabelType"] = 35] = "SetLabelType";
			RequestCommandId[RequestCommandId["SetLanguageType"] = 38] = "SetLanguageType";
			RequestCommandId[RequestCommandId["SetVolumeLevel"] = 46] = "SetVolumeLevel";
			RequestCommandId[RequestCommandId["SetAntiSetter"] = 47] = "SetAntiSetter";
			RequestCommandId[RequestCommandId["SetPageSize"] = 19] = "SetPageSize";
			RequestCommandId[RequestCommandId["SetReversePrinterFeedOrMarginTop"] = 30] = "SetReversePrinterFeedOrMarginTop";
			RequestCommandId[RequestCommandId["SoundSettings"] = 88] = "SoundSettings";
			RequestCommandId[RequestCommandId["AntiFake"] = 11] = "AntiFake";
			RequestCommandId[RequestCommandId["GetVolumeLevel"] = 112] = "GetVolumeLevel";
			RequestCommandId[RequestCommandId["PrintTestPage"] = 90] = "PrintTestPage";
			RequestCommandId[RequestCommandId["StartFirmwareUpgrade"] = 245] = "StartFirmwareUpgrade";
			RequestCommandId[RequestCommandId["FirmwareCrc"] = 145] = "FirmwareCrc";
			RequestCommandId[RequestCommandId["FirmwareCommit"] = 146] = "FirmwareCommit";
			RequestCommandId[RequestCommandId["FirmwareChunk"] = 155] = "FirmwareChunk";
			RequestCommandId[RequestCommandId["FirmwareNoMoreChunks"] = 156] = "FirmwareNoMoreChunks";
			RequestCommandId[RequestCommandId["PrinterCheckLine"] = 134] = "PrinterCheckLine";
			RequestCommandId[RequestCommandId["SetCurrentTimeFormat"] = 17] = "SetCurrentTimeFormat";
			RequestCommandId[RequestCommandId["GetCurrentTimeFormatOrTemplateInfo"] = 18] = "GetCurrentTimeFormatOrTemplateInfo";
			RequestCommandId[RequestCommandId["PrinterConfig2"] = 7] = "PrinterConfig2";
			RequestCommandId[RequestCommandId["GetKeyFunction"] = 9] = "GetKeyFunction";
			RequestCommandId[RequestCommandId["GetPrintQuality"] = 13] = "GetPrintQuality";
			RequestCommandId[RequestCommandId["GetPrinterConfigurationWifi"] = 162] = "GetPrinterConfigurationWifi";
			RequestCommandId[RequestCommandId["TubeTypeAndWidth"] = 15] = "TubeTypeAndWidth";
			RequestCommandId[RequestCommandId["HalfCut"] = 92] = "HalfCut";
			RequestCommandId[RequestCommandId["GetPrinterUsage"] = 25] = "GetPrinterUsage";
			RequestCommandId[RequestCommandId["GetTemplateHistory"] = 23] = "GetTemplateHistory";
			RequestCommandId[RequestCommandId["GetCompress"] = 137] = "GetCompress";
			RequestCommandId[RequestCommandId["GetPrinterFree"] = 195] = "GetPrinterFree";
			RequestCommandId[RequestCommandId["PrintBitmapRowDoubleColor"] = 138] = "PrintBitmapRowDoubleColor";
			RequestCommandId[RequestCommandId["PrintBitmapRowGray"] = 141] = "PrintBitmapRowGray";
			RequestCommandId[RequestCommandId["SetLabelMaterial"] = 45] = "SetLabelMaterial";
			RequestCommandId[RequestCommandId["TubeSettings"] = 14] = "TubeSettings";
			RequestCommandId[RequestCommandId["Pause"] = 166] = "Pause";
		})(RequestCommandId || (exports.RequestCommandId = RequestCommandId = {}));
		var ResponseCommandId;
		(function(ResponseCommandId) {
			ResponseCommandId[ResponseCommandId["In_Invalid"] = -1] = "In_Invalid";
			ResponseCommandId[ResponseCommandId["In_NotSupported"] = 0] = "In_NotSupported";
			ResponseCommandId[ResponseCommandId["In_Connect"] = 194] = "In_Connect";
			ResponseCommandId[ResponseCommandId["In_GetPaperInfo"] = 105] = "In_GetPaperInfo";
			ResponseCommandId[ResponseCommandId["In_CancelPrint"] = 208] = "In_CancelPrint";
			ResponseCommandId[ResponseCommandId["In_AntiFake"] = 12] = "In_AntiFake";
			ResponseCommandId[ResponseCommandId["In_HeartbeatAdvanced1"] = 221] = "In_HeartbeatAdvanced1";
			ResponseCommandId[ResponseCommandId["In_HeartbeatBasic"] = 222] = "In_HeartbeatBasic";
			ResponseCommandId[ResponseCommandId["In_HeartbeatPrinterInfo"] = 223] = "In_HeartbeatPrinterInfo";
			ResponseCommandId[ResponseCommandId["In_HeartbeatAdvanced2"] = 217] = "In_HeartbeatAdvanced2";
			ResponseCommandId[ResponseCommandId["In_LabelPositioningCalibration"] = 143] = "In_LabelPositioningCalibration";
			ResponseCommandId[ResponseCommandId["In_PageStart"] = 4] = "In_PageStart";
			ResponseCommandId[ResponseCommandId["In_PrintClear"] = 48] = "In_PrintClear";
			ResponseCommandId[ResponseCommandId["In_PrinterCheckLine"] = 211] = "In_PrinterCheckLine";
			ResponseCommandId[ResponseCommandId["In_PrintEnd"] = 244] = "In_PrintEnd";
			ResponseCommandId[ResponseCommandId["In_GetPrinterCapabilities"] = 191] = "In_GetPrinterCapabilities";
			ResponseCommandId[ResponseCommandId["In_PrinterLog"] = 6] = "In_PrinterLog";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoAutoShutDownTime"] = 71] = "In_PrinterInfoAutoShutDownTime";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoBluetoothAddress"] = 77] = "In_PrinterInfoBluetoothAddress";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoSpeed"] = 66] = "In_PrinterInfoSpeed";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoDensity"] = 65] = "In_PrinterInfoDensity";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoLanguage"] = 70] = "In_PrinterInfoLanguage";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoChargeLevel"] = 74] = "In_PrinterInfoChargeLevel";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoHardWareVersion"] = 76] = "In_PrinterInfoHardWareVersion";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoLabelType"] = 67] = "In_PrinterInfoLabelType";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoPrinterCode"] = 72] = "In_PrinterInfoPrinterCode";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoSerialNumber"] = 75] = "In_PrinterInfoSerialNumber";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoSoftWareVersion"] = 73] = "In_PrinterInfoSoftWareVersion";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoPrintMode"] = 78] = "In_PrinterInfoPrintMode";
			ResponseCommandId[ResponseCommandId["In_PrinterInfoArea"] = 79] = "In_PrinterInfoArea";
			ResponseCommandId[ResponseCommandId["In_PrinterStatusData"] = 181] = "In_PrinterStatusData";
			ResponseCommandId[ResponseCommandId["In_PrinterReset"] = 56] = "In_PrinterReset";
			ResponseCommandId[ResponseCommandId["In_PrintStatus"] = 179] = "In_PrintStatus";
			ResponseCommandId[ResponseCommandId["In_PrintError"] = 219] = "In_PrintError";
			ResponseCommandId[ResponseCommandId["In_PrintQuantity"] = 22] = "In_PrintQuantity";
			ResponseCommandId[ResponseCommandId["In_PrintStart"] = 2] = "In_PrintStart";
			ResponseCommandId[ResponseCommandId["In_RfidInfo"] = 27] = "In_RfidInfo";
			ResponseCommandId[ResponseCommandId["In_RfidInfo2"] = 29] = "In_RfidInfo2";
			ResponseCommandId[ResponseCommandId["In_RfidSuccessTimes"] = 100] = "In_RfidSuccessTimes";
			ResponseCommandId[ResponseCommandId["In_SetAutoShutdownTime"] = 55] = "In_SetAutoShutdownTime";
			ResponseCommandId[ResponseCommandId["In_SetDensity"] = 49] = "In_SetDensity";
			ResponseCommandId[ResponseCommandId["In_SetPrintSpeed"] = 50] = "In_SetPrintSpeed";
			ResponseCommandId[ResponseCommandId["In_SetLabelType"] = 51] = "In_SetLabelType";
			ResponseCommandId[ResponseCommandId["In_SetLanguageType"] = 54] = "In_SetLanguageType";
			ResponseCommandId[ResponseCommandId["In_SetVolumeLevel"] = 62] = "In_SetVolumeLevel";
			ResponseCommandId[ResponseCommandId["In_SetAntiSetter"] = 63] = "In_SetAntiSetter";
			ResponseCommandId[ResponseCommandId["In_SetPageSize"] = 20] = "In_SetPageSize";
			ResponseCommandId[ResponseCommandId["In_PrintMarginTop"] = 31] = "In_PrintMarginTop";
			ResponseCommandId[ResponseCommandId["In_SetReversePrinterFeed"] = 30] = "In_SetReversePrinterFeed";
			ResponseCommandId[ResponseCommandId["In_SoundSettings"] = 104] = "In_SoundSettings";
			ResponseCommandId[ResponseCommandId["In_PageEnd"] = 228] = "In_PageEnd";
			ResponseCommandId[ResponseCommandId["In_PrinterPageIndex"] = 224] = "In_PrinterPageIndex";
			ResponseCommandId[ResponseCommandId["In_PrintTestPage"] = 106] = "In_PrintTestPage";
			ResponseCommandId[ResponseCommandId["In_GetVolumeLevel"] = 113] = "In_GetVolumeLevel";
			ResponseCommandId[ResponseCommandId["In_StartFirmwareUpgrade"] = 246] = "In_StartFirmwareUpgrade";
			ResponseCommandId[ResponseCommandId["In_RequestFirmwareCrc"] = 144] = "In_RequestFirmwareCrc";
			ResponseCommandId[ResponseCommandId["In_RequestFirmwareChunk"] = 154] = "In_RequestFirmwareChunk";
			ResponseCommandId[ResponseCommandId["In_FirmwareCheckResult"] = 157] = "In_FirmwareCheckResult";
			ResponseCommandId[ResponseCommandId["In_FirmwareResult"] = 158] = "In_FirmwareResult";
			ResponseCommandId[ResponseCommandId["In_ResetTimeout"] = 198] = "In_ResetTimeout";
			ResponseCommandId[ResponseCommandId["In_SetCurrentTimeFormat"] = 17] = "In_SetCurrentTimeFormat";
			ResponseCommandId[ResponseCommandId["In_GetCurrentTimeFormatOrTemplateInfo"] = 18] = "In_GetCurrentTimeFormatOrTemplateInfo";
			ResponseCommandId[ResponseCommandId["In_PrinterConfig2"] = 8] = "In_PrinterConfig2";
			ResponseCommandId[ResponseCommandId["In_GetKeyFunction"] = 10] = "In_GetKeyFunction";
			ResponseCommandId[ResponseCommandId["In_GetPrintQuality"] = 13] = "In_GetPrintQuality";
			ResponseCommandId[ResponseCommandId["In_GetPrinterConfigurationWifi"] = 178] = "In_GetPrinterConfigurationWifi";
			ResponseCommandId[ResponseCommandId["In_TubeTypeAndWidth"] = 15] = "In_TubeTypeAndWidth";
			ResponseCommandId[ResponseCommandId["In_HalfCut"] = 108] = "In_HalfCut";
			ResponseCommandId[ResponseCommandId["In_GetPrinterUsage"] = 25] = "In_GetPrinterUsage";
			ResponseCommandId[ResponseCommandId["In_GetTemplateHistory"] = 23] = "In_GetTemplateHistory";
			ResponseCommandId[ResponseCommandId["In_GetCompress"] = 136] = "In_GetCompress";
			ResponseCommandId[ResponseCommandId["In_GetPrinterFree"] = 196] = "In_GetPrinterFree";
			ResponseCommandId[ResponseCommandId["In_SetLabelMaterial"] = 61] = "In_SetLabelMaterial";
			ResponseCommandId[ResponseCommandId["In_TubeSettings"] = 14] = "In_TubeSettings";
			ResponseCommandId[ResponseCommandId["In_Pause"] = 182] = "In_Pause";
		})(ResponseCommandId || (exports.ResponseCommandId = ResponseCommandId = {}));
		var TX = RequestCommandId;
		var RX = ResponseCommandId;
		exports.commandsMap = {
			[TX.Invalid]: null,
			[TX.PrintBitmapRow]: null,
			[TX.PrintBitmapRowIndexed]: null,
			[TX.PrintEmptyRow]: null,
			[TX.PrintBitmapRowDoubleColor]: null,
			[TX.PrintBitmapRowGray]: null,
			[TX.Connect]: [RX.In_Connect],
			[TX.CancelPrint]: [RX.In_CancelPrint],
			[TX.GetPaperInfo]: [RX.In_GetPaperInfo],
			[TX.Heartbeat]: [
				RX.In_HeartbeatBasic,
				RX.In_HeartbeatPrinterInfo,
				RX.In_HeartbeatAdvanced1,
				RX.In_HeartbeatAdvanced2
			],
			[TX.LabelPositioningCalibration]: [RX.In_LabelPositioningCalibration],
			[TX.PageEnd]: [RX.In_PageEnd],
			[TX.PrinterLog]: [RX.In_PrinterLog],
			[TX.PageStart]: [RX.In_PageStart],
			[TX.PrintClear]: [RX.In_PrintClear],
			[TX.PrintEnd]: [RX.In_PrintEnd],
			[TX.PrinterInfo]: [
				RX.In_PrinterInfoArea,
				RX.In_PrinterInfoAutoShutDownTime,
				RX.In_PrinterInfoBluetoothAddress,
				RX.In_PrinterInfoChargeLevel,
				RX.In_PrinterInfoDensity,
				RX.In_PrinterInfoHardWareVersion,
				RX.In_PrinterInfoLabelType,
				RX.In_PrinterInfoLanguage,
				RX.In_PrinterInfoPrinterCode,
				RX.In_PrinterInfoSerialNumber,
				RX.In_PrinterInfoSoftWareVersion,
				RX.In_PrinterInfoSpeed,
				RX.In_PrinterInfoPrintMode
			],
			[TX.GetPrinterCapabilities]: [RX.In_GetPrinterCapabilities],
			[TX.PrinterStatusData]: [RX.In_PrinterStatusData],
			[TX.PrinterReset]: [RX.In_PrinterReset],
			[TX.PrintQuantity]: [RX.In_PrintQuantity],
			[TX.PrintStart]: [RX.In_PrintStart],
			[TX.PrintStatus]: [RX.In_PrintStatus],
			[TX.RfidInfo]: [RX.In_RfidInfo],
			[TX.RfidInfo2]: [RX.In_RfidInfo2],
			[TX.RfidSuccessTimes]: [RX.In_RfidSuccessTimes],
			[TX.SetAutoShutdownTime]: [RX.In_SetAutoShutdownTime],
			[TX.SetDensity]: [RX.In_SetDensity],
			[TX.SetPrintSpeed]: [RX.In_SetPrintSpeed],
			[TX.SetLabelType]: [RX.In_SetLabelType],
			[TX.SetLanguageType]: [RX.In_SetLanguageType],
			[TX.SetVolumeLevel]: [RX.In_SetVolumeLevel],
			[TX.SetAntiSetter]: [RX.In_SetAntiSetter],
			[TX.SetPageSize]: [RX.In_SetPageSize],
			[TX.SetReversePrinterFeedOrMarginTop]: [RX.In_SetReversePrinterFeed, RX.In_PrintMarginTop],
			[TX.SoundSettings]: [RX.In_SoundSettings],
			[TX.AntiFake]: [RX.In_AntiFake],
			[TX.GetVolumeLevel]: [RX.In_GetVolumeLevel],
			[TX.PrintTestPage]: [RX.In_PrintTestPage],
			[TX.StartFirmwareUpgrade]: [RX.In_StartFirmwareUpgrade],
			[TX.FirmwareCrc]: null,
			[TX.FirmwareChunk]: null,
			[TX.FirmwareNoMoreChunks]: null,
			[TX.FirmwareCommit]: null,
			[TX.PrinterCheckLine]: [RX.In_PrinterCheckLine],
			[TX.SetCurrentTimeFormat]: [RX.In_SetCurrentTimeFormat],
			[TX.GetCurrentTimeFormatOrTemplateInfo]: [RX.In_GetCurrentTimeFormatOrTemplateInfo],
			[TX.PrinterConfig2]: [RX.In_PrinterConfig2],
			[TX.GetKeyFunction]: [RX.In_GetKeyFunction],
			[TX.GetPrintQuality]: [RX.In_GetPrintQuality],
			[TX.GetPrinterConfigurationWifi]: [RX.In_GetPrinterConfigurationWifi],
			[TX.TubeTypeAndWidth]: [RX.In_TubeTypeAndWidth],
			[TX.HalfCut]: [RX.In_HalfCut],
			[TX.GetPrinterUsage]: [RX.In_GetPrinterUsage],
			[TX.GetTemplateHistory]: [RX.In_GetTemplateHistory],
			[TX.GetCompress]: [RX.In_GetCompress],
			[TX.GetPrinterFree]: [RX.In_GetPrinterFree],
			[TX.SetLabelMaterial]: [RX.In_SetLabelMaterial],
			[TX.TubeSettings]: [RX.In_TubeSettings],
			[TX.Pause]: [RX.In_Pause]
		};
		exports.crc32Packets = {
			tx: [
				TX.FirmwareChunk,
				TX.FirmwareCrc,
				TX.FirmwareNoMoreChunks,
				TX.FirmwareCommit
			],
			rx: [
				RX.In_RequestFirmwareCrc,
				RX.In_RequestFirmwareChunk,
				RX.In_FirmwareCheckResult,
				RX.In_FirmwareResult
			]
		};
		exports.twoByteLengthPackets = {
			tx: [TX.PrintBitmapRowGray],
			rx: []
		};
	}));
	var require_enumerations = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.PrinterCapabilitiesField = exports.ResolutionClass = exports.BitmapColorMode = exports.PageColorType = exports.PrinterErrorCode = exports.ConnectResult = exports.AutoShutdownTime = exports.HeartbeatType = exports.LabelType = exports.GrayscaleRowType = exports.SoundSettingsItemType = exports.SoundSettingsType = exports.PrinterConfig2Action = exports.PrinterConfig2Type = exports.PrinterInfoType = void 0;
		var PrinterInfoType;
		(function(PrinterInfoType) {
			PrinterInfoType[PrinterInfoType["Density"] = 1] = "Density";
			PrinterInfoType[PrinterInfoType["Speed"] = 2] = "Speed";
			PrinterInfoType[PrinterInfoType["LabelType"] = 3] = "LabelType";
			PrinterInfoType[PrinterInfoType["Language"] = 6] = "Language";
			PrinterInfoType[PrinterInfoType["AutoShutdownTime"] = 7] = "AutoShutdownTime";
			PrinterInfoType[PrinterInfoType["PrinterModelId"] = 8] = "PrinterModelId";
			PrinterInfoType[PrinterInfoType["SoftWareVersion"] = 9] = "SoftWareVersion";
			PrinterInfoType[PrinterInfoType["BatteryChargeLevel"] = 10] = "BatteryChargeLevel";
			PrinterInfoType[PrinterInfoType["SerialNumber"] = 11] = "SerialNumber";
			PrinterInfoType[PrinterInfoType["HardWareVersion"] = 12] = "HardWareVersion";
			PrinterInfoType[PrinterInfoType["BluetoothAddress"] = 13] = "BluetoothAddress";
			PrinterInfoType[PrinterInfoType["PrintMode"] = 14] = "PrintMode";
			PrinterInfoType[PrinterInfoType["Area"] = 15] = "Area";
		})(PrinterInfoType || (exports.PrinterInfoType = PrinterInfoType = {}));
		var PrinterConfig2Type;
		(function(PrinterConfig2Type) {
			PrinterConfig2Type[PrinterConfig2Type["Time"] = 8] = "Time";
		})(PrinterConfig2Type || (exports.PrinterConfig2Type = PrinterConfig2Type = {}));
		var PrinterConfig2Action;
		(function(PrinterConfig2Action) {
			PrinterConfig2Action[PrinterConfig2Action["SetValue"] = 1] = "SetValue";
			PrinterConfig2Action[PrinterConfig2Action["GetValue"] = 2] = "GetValue";
		})(PrinterConfig2Action || (exports.PrinterConfig2Action = PrinterConfig2Action = {}));
		var SoundSettingsType;
		(function(SoundSettingsType) {
			SoundSettingsType[SoundSettingsType["SetSound"] = 1] = "SetSound";
			SoundSettingsType[SoundSettingsType["GetSoundState"] = 2] = "GetSoundState";
		})(SoundSettingsType || (exports.SoundSettingsType = SoundSettingsType = {}));
		var SoundSettingsItemType;
		(function(SoundSettingsItemType) {
			SoundSettingsItemType[SoundSettingsItemType["BluetoothConnectionSound"] = 1] = "BluetoothConnectionSound";
			SoundSettingsItemType[SoundSettingsItemType["PowerSound"] = 2] = "PowerSound";
		})(SoundSettingsItemType || (exports.SoundSettingsItemType = SoundSettingsItemType = {}));
		var GrayscaleRowType;
		(function(GrayscaleRowType) {
			GrayscaleRowType[GrayscaleRowType["Void"] = 132] = "Void";
			GrayscaleRowType[GrayscaleRowType["Data"] = 134] = "Data";
		})(GrayscaleRowType || (exports.GrayscaleRowType = GrayscaleRowType = {}));
		var LabelType;
		(function(LabelType) {
			LabelType[LabelType["Invalid"] = 0] = "Invalid";
			LabelType[LabelType["WithGaps"] = 1] = "WithGaps";
			LabelType[LabelType["Black"] = 2] = "Black";
			LabelType[LabelType["Continuous"] = 3] = "Continuous";
			LabelType[LabelType["Perforated"] = 4] = "Perforated";
			LabelType[LabelType["Transparent"] = 5] = "Transparent";
			LabelType[LabelType["PvcTag"] = 6] = "PvcTag";
			LabelType[LabelType["BlackMarkGap"] = 10] = "BlackMarkGap";
			LabelType[LabelType["HeatShrinkTube"] = 11] = "HeatShrinkTube";
		})(LabelType || (exports.LabelType = LabelType = {}));
		var HeartbeatType;
		(function(HeartbeatType) {
			HeartbeatType[HeartbeatType["Advanced1"] = 1] = "Advanced1";
			HeartbeatType[HeartbeatType["Basic"] = 2] = "Basic";
			HeartbeatType[HeartbeatType["PrinterInfo"] = 3] = "PrinterInfo";
			HeartbeatType[HeartbeatType["Advanced2"] = 4] = "Advanced2";
		})(HeartbeatType || (exports.HeartbeatType = HeartbeatType = {}));
		var AutoShutdownTime;
		(function(AutoShutdownTime) {
			AutoShutdownTime[AutoShutdownTime["ShutdownTime1"] = 1] = "ShutdownTime1";
			AutoShutdownTime[AutoShutdownTime["ShutdownTime2"] = 2] = "ShutdownTime2";
			AutoShutdownTime[AutoShutdownTime["ShutdownTime3"] = 3] = "ShutdownTime3";
			AutoShutdownTime[AutoShutdownTime["ShutdownTime4"] = 4] = "ShutdownTime4";
		})(AutoShutdownTime || (exports.AutoShutdownTime = AutoShutdownTime = {}));
		var ConnectResult;
		(function(ConnectResult) {
			ConnectResult[ConnectResult["Disconnect"] = 0] = "Disconnect";
			ConnectResult[ConnectResult["Connected"] = 1] = "Connected";
			ConnectResult[ConnectResult["ConnectedNew"] = 2] = "ConnectedNew";
			ConnectResult[ConnectResult["ConnectedV3"] = 3] = "ConnectedV3";
			ConnectResult[ConnectResult["FirmwareErrors"] = 90] = "FirmwareErrors";
		})(ConnectResult || (exports.ConnectResult = ConnectResult = {}));
		var PrinterErrorCode;
		(function(PrinterErrorCode) {
			PrinterErrorCode[PrinterErrorCode["CoverOpen"] = 1] = "CoverOpen";
			PrinterErrorCode[PrinterErrorCode["LackPaper"] = 2] = "LackPaper";
			PrinterErrorCode[PrinterErrorCode["LowBattery"] = 3] = "LowBattery";
			PrinterErrorCode[PrinterErrorCode["BatteryException"] = 4] = "BatteryException";
			PrinterErrorCode[PrinterErrorCode["UserCancel"] = 5] = "UserCancel";
			PrinterErrorCode[PrinterErrorCode["DataError"] = 6] = "DataError";
			PrinterErrorCode[PrinterErrorCode["Overheat"] = 7] = "Overheat";
			PrinterErrorCode[PrinterErrorCode["PaperOutException"] = 8] = "PaperOutException";
			PrinterErrorCode[PrinterErrorCode["PrinterBusy"] = 9] = "PrinterBusy";
			PrinterErrorCode[PrinterErrorCode["NoPrinterHead"] = 10] = "NoPrinterHead";
			PrinterErrorCode[PrinterErrorCode["TemperatureLow"] = 11] = "TemperatureLow";
			PrinterErrorCode[PrinterErrorCode["PrinterHeadLoose"] = 12] = "PrinterHeadLoose";
			PrinterErrorCode[PrinterErrorCode["NoRibbon"] = 13] = "NoRibbon";
			PrinterErrorCode[PrinterErrorCode["WrongRibbon"] = 14] = "WrongRibbon";
			PrinterErrorCode[PrinterErrorCode["UsedRibbon"] = 15] = "UsedRibbon";
			PrinterErrorCode[PrinterErrorCode["WrongPaper"] = 16] = "WrongPaper";
			PrinterErrorCode[PrinterErrorCode["SetPaperFail"] = 17] = "SetPaperFail";
			PrinterErrorCode[PrinterErrorCode["SetPrintModeFail"] = 18] = "SetPrintModeFail";
			PrinterErrorCode[PrinterErrorCode["SetPrintDensityFail"] = 19] = "SetPrintDensityFail";
			PrinterErrorCode[PrinterErrorCode["WriteRfidFail"] = 20] = "WriteRfidFail";
			PrinterErrorCode[PrinterErrorCode["SetMarginFail"] = 21] = "SetMarginFail";
			PrinterErrorCode[PrinterErrorCode["CommunicationException"] = 22] = "CommunicationException";
			PrinterErrorCode[PrinterErrorCode["Disconnect"] = 23] = "Disconnect";
			PrinterErrorCode[PrinterErrorCode["CanvasParameterError"] = 24] = "CanvasParameterError";
			PrinterErrorCode[PrinterErrorCode["RotationParameterException"] = 25] = "RotationParameterException";
			PrinterErrorCode[PrinterErrorCode["JsonParameterException"] = 26] = "JsonParameterException";
			PrinterErrorCode[PrinterErrorCode["B3sAbnormalPaperOutput"] = 27] = "B3sAbnormalPaperOutput";
			PrinterErrorCode[PrinterErrorCode["ECheckPaper"] = 28] = "ECheckPaper";
			PrinterErrorCode[PrinterErrorCode["RfidTagNotWritten"] = 29] = "RfidTagNotWritten";
			PrinterErrorCode[PrinterErrorCode["SetPrintDensityNoSupport"] = 30] = "SetPrintDensityNoSupport";
			PrinterErrorCode[PrinterErrorCode["SetPrintModeNoSupport"] = 31] = "SetPrintModeNoSupport";
			PrinterErrorCode[PrinterErrorCode["SetPrintLabelMaterialError"] = 32] = "SetPrintLabelMaterialError";
			PrinterErrorCode[PrinterErrorCode["SetPrintLabelMaterialNoSupport"] = 33] = "SetPrintLabelMaterialNoSupport";
			PrinterErrorCode[PrinterErrorCode["NotSupportWrittenRfid"] = 34] = "NotSupportWrittenRfid";
			PrinterErrorCode[PrinterErrorCode["IllegalPage"] = 50] = "IllegalPage";
			PrinterErrorCode[PrinterErrorCode["IllegalRibbonPage"] = 51] = "IllegalRibbonPage";
			PrinterErrorCode[PrinterErrorCode["ReceiveDataTimeout"] = 52] = "ReceiveDataTimeout";
			PrinterErrorCode[PrinterErrorCode["NonDedicatedRibbon"] = 53] = "NonDedicatedRibbon";
		})(PrinterErrorCode || (exports.PrinterErrorCode = PrinterErrorCode = {}));
		var PageColorType;
		(function(PageColorType) {
			PageColorType[PageColorType["SingleColor"] = 0] = "SingleColor";
			PageColorType[PageColorType["DoubleColor"] = 1] = "DoubleColor";
			PageColorType[PageColorType["SingleColorAlt"] = 2] = "SingleColorAlt";
			PageColorType[PageColorType["Grayscale"] = 3] = "Grayscale";
		})(PageColorType || (exports.PageColorType = PageColorType = {}));
		var BitmapColorMode;
		(function(BitmapColorMode) {
			BitmapColorMode[BitmapColorMode["Empty"] = 0] = "Empty";
			BitmapColorMode[BitmapColorMode["Red"] = 1] = "Red";
			BitmapColorMode[BitmapColorMode["Black"] = 2] = "Black";
			BitmapColorMode[BitmapColorMode["Mixed"] = 3] = "Mixed";
		})(BitmapColorMode || (exports.BitmapColorMode = BitmapColorMode = {}));
		var ResolutionClass;
		(function(ResolutionClass) {
			ResolutionClass[ResolutionClass["DPI203"] = 2] = "DPI203";
			ResolutionClass[ResolutionClass["DPI300"] = 3] = "DPI300";
		})(ResolutionClass || (exports.ResolutionClass = ResolutionClass = {}));
		var PrinterCapabilitiesField;
		(function(PrinterCapabilitiesField) {
			PrinterCapabilitiesField[PrinterCapabilitiesField["Language"] = 1] = "Language";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PrintMode"] = 2] = "PrintMode";
			PrinterCapabilitiesField[PrinterCapabilitiesField["UhfRfid"] = 3] = "UhfRfid";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PrintheadDpi"] = 4] = "PrintheadDpi";
			PrinterCapabilitiesField[PrinterCapabilitiesField["RfidSupport"] = 5] = "RfidSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["BatteryRange"] = 6] = "BatteryRange";
			PrinterCapabilitiesField[PrinterCapabilitiesField["DensityRange"] = 7] = "DensityRange";
			PrinterCapabilitiesField[PrinterCapabilitiesField["SpeedRange"] = 8] = "SpeedRange";
			PrinterCapabilitiesField[PrinterCapabilitiesField["SupportedLabelTypes"] = 9] = "SupportedLabelTypes";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PrintheadWidth"] = 10] = "PrintheadWidth";
			PrinterCapabilitiesField[PrinterCapabilitiesField["MaxPrintHeight"] = 11] = "MaxPrintHeight";
			PrinterCapabilitiesField[PrinterCapabilitiesField["LabelHeightAndGap"] = 12] = "LabelHeightAndGap";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PrintheadPosition"] = 13] = "PrintheadPosition";
			PrinterCapabilitiesField[PrinterCapabilitiesField["VolumeSupport"] = 14] = "VolumeSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["HostStyle"] = 15] = "HostStyle";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PrintProtocol"] = 16] = "PrintProtocol";
			PrinterCapabilitiesField[PrinterCapabilitiesField["AutoShutdownRange"] = 17] = "AutoShutdownRange";
			PrinterCapabilitiesField[PrinterCapabilitiesField["CutterSupport"] = 18] = "CutterSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["CutterDepthRange"] = 19] = "CutterDepthRange";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PrintControl"] = 20] = "PrintControl";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PauseTimeSupport"] = 21] = "PauseTimeSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PaperDetection"] = 22] = "PaperDetection";
			PrinterCapabilitiesField[PrinterCapabilitiesField["RealTimeClock"] = 23] = "RealTimeClock";
			PrinterCapabilitiesField[PrinterCapabilitiesField["KeyFunctions"] = 24] = "KeyFunctions";
			PrinterCapabilitiesField[PrinterCapabilitiesField["Unknown19"] = 25] = "Unknown19";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PrintColor"] = 26] = "PrintColor";
			PrinterCapabilitiesField[PrinterCapabilitiesField["SpeedQualityMode"] = 27] = "SpeedQualityMode";
			PrinterCapabilitiesField[PrinterCapabilitiesField["TubeCalibration"] = 28] = "TubeCalibration";
			PrinterCapabilitiesField[PrinterCapabilitiesField["PartialRetransmitSupport"] = 29] = "PartialRetransmitSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["MaxCompressLines"] = 30] = "MaxCompressLines";
			PrinterCapabilitiesField[PrinterCapabilitiesField["TubeSupport"] = 31] = "TubeSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["SixteenGrayMaxBuffer"] = 32] = "SixteenGrayMaxBuffer";
			PrinterCapabilitiesField[PrinterCapabilitiesField["LocalTemplateSupport"] = 33] = "LocalTemplateSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["ImageCompressSupport"] = 34] = "ImageCompressSupport";
			PrinterCapabilitiesField[PrinterCapabilitiesField["MaxImageCompressBytes"] = 35] = "MaxImageCompressBytes";
			PrinterCapabilitiesField[PrinterCapabilitiesField["LocalTemplateMaxTimeCount"] = 36] = "LocalTemplateMaxTimeCount";
		})(PrinterCapabilitiesField || (exports.PrinterCapabilitiesField = PrinterCapabilitiesField = {}));
	}));
	var require_packet_generator = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.PacketGenerator = void 0;
		var _1 = require_packets();
		var utils_1 = require_utils();
		var PacketGenerator = class {
			static mapped(sendCmd, data = [1]) {
				const respIds = _1.commandsMap[sendCmd];
				if (respIds === null) {
					const p = new _1.NiimbotPacket(sendCmd, data);
					p.oneWay = true;
					return p;
				}
				return new _1.NiimbotPacket(sendCmd, data, respIds);
			}
			static mapped16(sendCmd, data = [1]) {
				const respIds = _1.commandsMap[sendCmd];
				if (respIds === null) {
					const p = new _1.NiimbotPacket16(sendCmd, data);
					p.oneWay = true;
					return p;
				}
				return new _1.NiimbotPacket16(sendCmd, data, respIds);
			}
			static connect() {
				return this.mapped(_1.RequestCommandId.Connect);
			}
			static getPrinterStatusData() {
				return this.mapped(_1.RequestCommandId.PrinterStatusData);
			}
			static rfidInfo() {
				return this.mapped(_1.RequestCommandId.RfidInfo);
			}
			static rfidInfo2() {
				return this.mapped(_1.RequestCommandId.RfidInfo2);
			}
			static antiFake(queryType) {
				return this.mapped(_1.RequestCommandId.AntiFake, [queryType]);
			}
			static setAutoShutDownTime(time) {
				return this.mapped(_1.RequestCommandId.SetAutoShutdownTime, [time]);
			}
			static getPrinterInfo(type) {
				return this.mapped(_1.RequestCommandId.PrinterInfo, [type]);
			}
			static setSoundSettings(soundType, on) {
				return this.mapped(_1.RequestCommandId.SoundSettings, [
					_1.SoundSettingsType.SetSound,
					soundType,
					on ? 1 : 0
				]);
			}
			static getSoundSettings(soundType) {
				return this.mapped(_1.RequestCommandId.SoundSettings, [
					_1.SoundSettingsType.GetSoundState,
					soundType,
					1
				]);
			}
			static heartbeat(type) {
				return this.mapped(_1.RequestCommandId.Heartbeat, [type]);
			}
			static setDensity(value) {
				return this.mapped(_1.RequestCommandId.SetDensity, [value]);
			}
			static setLabelType(value) {
				return this.mapped(_1.RequestCommandId.SetLabelType, [value]);
			}
			static setPageSize2b(rows) {
				return this.mapped(_1.RequestCommandId.SetPageSize, [...utils_1.Utils.u16ToBytes(rows)]);
			}
			static setPageSize4b(rows, cols) {
				return this.mapped(_1.RequestCommandId.SetPageSize, [...utils_1.Utils.u16ToBytes(rows), ...utils_1.Utils.u16ToBytes(cols)]);
			}
			static setPageSize6b(rows, cols, copiesCount) {
				return this.mapped(_1.RequestCommandId.SetPageSize, [
					...utils_1.Utils.u16ToBytes(rows),
					...utils_1.Utils.u16ToBytes(cols),
					...utils_1.Utils.u16ToBytes(copiesCount)
				]);
			}
			static setPageSize9b(rows, cols, copiesCount, cutHeight = 0, cutType = 0) {
				return this.mapped(_1.RequestCommandId.SetPageSize, [
					...utils_1.Utils.u16ToBytes(rows),
					...utils_1.Utils.u16ToBytes(cols),
					...utils_1.Utils.u16ToBytes(copiesCount),
					...utils_1.Utils.u16ToBytes(cutHeight),
					cutType
				]);
			}
			static setPageSize13b(rows, cols, copiesCount, cutHeight = 0, cutType = 0, sendAll = 0, partHeight = 0, serial = []) {
				if (serial && serial.length !== 0) utils_1.Validators.arrayLengthEquals(serial, 32);
				return this.mapped(_1.RequestCommandId.SetPageSize, [
					...utils_1.Utils.u16ToBytes(rows),
					...utils_1.Utils.u16ToBytes(cols),
					...utils_1.Utils.u16ToBytes(copiesCount),
					...utils_1.Utils.u16ToBytes(cutHeight),
					cutType,
					0,
					sendAll,
					...utils_1.Utils.u16ToBytes(partHeight),
					...serial
				]);
			}
			static setPrintQuantity(quantity) {
				return this.mapped(_1.RequestCommandId.PrintQuantity, [...utils_1.Utils.u16ToBytes(quantity)]);
			}
			static printStatus() {
				return this.mapped(_1.RequestCommandId.PrintStatus);
			}
			static printerReset() {
				return this.mapped(_1.RequestCommandId.PrinterReset);
			}
			static printStart1b() {
				return this.mapped(_1.RequestCommandId.PrintStart);
			}
			static printStart2b(totalPages) {
				return this.mapped(_1.RequestCommandId.PrintStart, [...utils_1.Utils.u16ToBytes(totalPages)]);
			}
			static printStart7b(totalPages, pageColor = _1.PageColorType.SingleColor) {
				return this.mapped(_1.RequestCommandId.PrintStart, [
					...utils_1.Utils.u16ToBytes(totalPages),
					0,
					0,
					0,
					0,
					pageColor
				]);
			}
			static printStart9b(totalPages, pageColor = _1.PageColorType.SingleColor, speed = 0, someFlag = false) {
				return this.mapped(_1.RequestCommandId.PrintStart, [
					...utils_1.Utils.u16ToBytes(totalPages),
					0,
					0,
					0,
					0,
					pageColor,
					speed,
					someFlag ? 1 : 0
				]);
			}
			static printEnd() {
				return this.mapped(_1.RequestCommandId.PrintEnd);
			}
			static pageStart() {
				return this.mapped(_1.RequestCommandId.PageStart);
			}
			static pageEnd() {
				return this.mapped(_1.RequestCommandId.PageEnd);
			}
			static printEmptySpace(pos, repeats) {
				return this.mapped(_1.RequestCommandId.PrintEmptyRow, [...utils_1.Utils.u16ToBytes(pos), repeats]);
			}
			static printBitmapRow(pos, repeats, data, printheadPixels, countsMode = "auto") {
				const counts = utils_1.Utils.countPixelsForBitmapPacket(data, printheadPixels, countsMode);
				return this.mapped(_1.RequestCommandId.PrintBitmapRow, [
					...utils_1.Utils.u16ToBytes(pos),
					...counts.parts,
					repeats,
					...data
				]);
			}
			static printBitmapRowWithColor(pos, repeats, data, colorMode = _1.BitmapColorMode.Black) {
				return this.mapped(_1.RequestCommandId.PrintBitmapRowDoubleColor, [
					colorMode,
					_1.RequestCommandId.PrintBitmapRow,
					...utils_1.Utils.u16ToBytes(pos),
					repeats,
					...data
				]);
			}
			static printBitmapRowIndexed(pos, repeats, data, printheadPixels, countsMode = "auto") {
				const counts = utils_1.Utils.countPixelsForBitmapPacket(data, printheadPixels ?? 0, countsMode);
				const indexes = utils_1.ImageEncoder.indexPixels(data);
				if (counts.total > 6) throw new Error(`Black pixel count > 6 (${counts.total})`);
				return this.mapped(_1.RequestCommandId.PrintBitmapRowIndexed, [
					...utils_1.Utils.u16ToBytes(pos),
					...counts.parts,
					repeats,
					...indexes
				]);
			}
			static printBitmapRowDoubleColor(blackData, redData, pos, repeats, cols) {
				const maskBytes = [];
				const colorBytes = [];
				const bytesPerOctet = cols / 8;
				for (let i = 0; i < bytesPerOctet; i++) {
					const bByte = blackData ? blackData[i] : 0;
					const rByte = redData ? redData[i] : 0;
					const mask = bByte | rByte;
					maskBytes.push(mask);
					if (mask !== 0) {
						let colorByte = 0;
						for (let bit = 7; bit >= 0; bit--) {
							const isRed = (rByte & 1 << bit) !== 0;
							colorByte = colorByte << 1 | (isRed ? 1 : 0);
						}
						colorBytes.push(colorByte);
					}
				}
				return this.mapped(_1.RequestCommandId.PrintBitmapRowDoubleColor, [
					_1.BitmapColorMode.Mixed,
					...utils_1.Utils.u16ToBytes(pos),
					repeats,
					...maskBytes,
					...colorBytes
				]);
			}
			static printClear() {
				return this.mapped(_1.RequestCommandId.PrintClear);
			}
			static getVolumeLevel(data) {
				return this.mapped(_1.RequestCommandId.GetVolumeLevel, data);
			}
			static checkLine(line) {
				return this.mapped(_1.RequestCommandId.PrinterCheckLine, [...utils_1.Utils.u16ToBytes(line), 1]);
			}
			static printGrayEmptyRows(pos, repeats) {
				if (repeats < 1 || repeats > 255) throw new Error(`Gray empty row repeats must be in 1..255 range (got ${repeats})`);
				return this.mapped16(_1.RequestCommandId.PrintBitmapRowGray, [
					_1.GrayscaleRowType.Void,
					...utils_1.Utils.u16ToBytes(pos),
					repeats,
					0
				]);
			}
			static printGrayRow(pos, repeats, data) {
				if (repeats < 1 || repeats > 255) throw new Error(`Gray row repeats must be in 1..255 range (got ${repeats})`);
				const compressed = this.compressGrayRow(data);
				return this.mapped16(_1.RequestCommandId.PrintBitmapRowGray, [
					_1.GrayscaleRowType.Data,
					...utils_1.Utils.u16ToBytes(pos),
					repeats,
					compressed.runs.length,
					...compressed.runs,
					...compressed.data
				]);
			}
			static compressGrayRow(data) {
				const levels = new Uint8Array(data.length * 2);
				for (let i = 0; i < data.length; i++) {
					levels[i * 2] = data[i] >> 4 & 15;
					levels[i * 2 + 1] = data[i] & 15;
				}
				const runs = [];
				const packed = [];
				let x = 0;
				while (x < levels.length) {
					const a = levels[x];
					const b = levels[x + 1];
					packed.push(a << 4 | b);
					x += 2;
					if (a !== b || runs.length > 250) continue;
					let count = 0;
					while (x + count < levels.length && count < 252 && levels[x + count] === b) count++;
					count &= -2;
					if (count < 6) continue;
					const at = packed.length - 1;
					runs.push(count + 2 | at >> 8 & 1);
					runs.push(at & 255);
					x += count;
				}
				return {
					runs,
					data: packed
				};
			}
			static writeImageData(image, options) {
				if (image.pageColor === _1.PageColorType.SingleColor) return this.writeImageDataSingleColor(image, options);
				else if (image.pageColor === _1.PageColorType.DoubleColor) return this.writeImageDataDoubleColor(image);
				else if (image.pageColor === _1.PageColorType.Grayscale) return this.writeImageDataGray(image);
				throw new Error(`Page color ${image.pageColor} not implemented`);
			}
			static writeImageDataSingleColor(image, options) {
				const out = [];
				for (const d of image.rowsData) {
					if (d.dataType === "pixels") {
						if (d.blackPixelsCount <= 6 && !options?.noIndexPacket) out.push(this.printBitmapRowIndexed(d.rowNumber, d.repeat, d.rowDataBlack, options?.printheadPixels ?? 0, options?.countsMode ?? "auto"));
						else out.push(this.printBitmapRow(d.rowNumber, d.repeat, d.rowDataBlack, options?.printheadPixels ?? 0, options?.countsMode ?? "auto"));
						continue;
					}
					if (d.dataType === "check" && options?.enableCheckLine) {
						out.push(this.checkLine(d.rowNumber));
						continue;
					}
					if (d.dataType === "void") out.push(this.printEmptySpace(d.rowNumber, d.repeat));
				}
				return out;
			}
			static writeImageDataGray(image) {
				const out = [];
				if (image.pageColor !== _1.PageColorType.Grayscale) throw new Error("EncodedImage.pageColor must be PageColorType.Grayscale");
				if (image.cols % 2 !== 0) throw new Error(`Grayscale image width must be even (got ${image.cols})`);
				for (const d of image.rowsData) {
					if (d.dataType === "pixels") {
						let row = d.rowNumber;
						let repeats = d.repeat;
						while (repeats > 0) {
							const count = Math.min(255, repeats);
							out.push(this.printGrayRow(row, count, d.rowDataGray));
							row += count;
							repeats -= count;
						}
						continue;
					}
					if (d.dataType === "void") {
						let row = d.rowNumber;
						let repeats = d.repeat;
						while (repeats > 0) {
							const count = Math.min(255, repeats);
							out.push(this.printGrayEmptyRows(row, count));
							row += count;
							repeats -= count;
						}
					}
				}
				return out;
			}
			static writeImageDataDoubleColor(image) {
				const out = [];
				if (image.pageColor !== _1.PageColorType.DoubleColor) throw new Error("EncodedImage.pageColor must be PageColorType.DoubleColor");
				for (const d of image.rowsData) {
					if (d.dataType === "pixels") {
						const hasBlack = d.blackPixelsCount > 0;
						const hasRed = d.redPixelsCount > 0;
						if (hasBlack && hasRed) out.push(this.printBitmapRowDoubleColor(d.rowDataBlack, d.rowDataRed, d.rowNumber, d.repeat, image.cols));
						else if (hasBlack || hasRed) {
							const color = hasBlack ? _1.BitmapColorMode.Black : _1.BitmapColorMode.Red;
							const rowData = hasBlack ? d.rowDataBlack : d.rowDataRed;
							out.push(this.printBitmapRowWithColor(d.rowNumber, d.repeat, rowData, color));
						}
						continue;
					}
					if (d.dataType === "void") {
						const p = this.printEmptySpace(d.rowNumber, d.repeat);
						out.push(this.mapped(_1.RequestCommandId.PrintBitmapRowDoubleColor, [
							_1.BitmapColorMode.Empty,
							p.command,
							...p.data
						]));
					}
				}
				return out;
			}
			static printTestPage() {
				return this.mapped(_1.RequestCommandId.PrintTestPage);
			}
			static labelPositioningCalibration(value) {
				return this.mapped(_1.RequestCommandId.LabelPositioningCalibration, [value]);
			}
			static startFirmwareUpgrade(version) {
				if (!/^\d+\.\d+$/.test(version)) throw new Error("Invalid version format (x.x expected)");
				const [a, b] = version.split(".").map((p) => parseInt(p));
				return this.mapped(_1.RequestCommandId.StartFirmwareUpgrade, [a, b]);
			}
			static sendFirmwareChecksum(crc) {
				const p = new _1.NiimbotCrc32Packet(_1.RequestCommandId.FirmwareCrc, 0, [...utils_1.Utils.u32ToBytes(crc)]);
				p.oneWay = true;
				return p;
			}
			static sendFirmwareChunk(idx, data) {
				const p = new _1.NiimbotCrc32Packet(_1.RequestCommandId.FirmwareChunk, idx, data);
				p.oneWay = true;
				return p;
			}
			static firmwareNoMoreChunks() {
				const p = new _1.NiimbotCrc32Packet(_1.RequestCommandId.FirmwareNoMoreChunks, 0, [1]);
				p.oneWay = true;
				return p;
			}
			static firmwareCommit() {
				const p = new _1.NiimbotCrc32Packet(_1.RequestCommandId.FirmwareCommit, 0, [1]);
				p.oneWay = true;
				return p;
			}
			static setTubeTypeAndWidth(tubeType, mmWidth) {
				const widthFixed = Math.floor(mmWidth * 100);
				return this.mapped(_1.RequestCommandId.TubeTypeAndWidth, [
					1,
					1,
					tubeType,
					...utils_1.Utils.u16ToBytes(widthFixed)
				]);
			}
			static setHalfCut(value) {
				return this.mapped(_1.RequestCommandId.HalfCut, [1, value ? 1 : 0]);
			}
			static setPrinterTime(date = new Date()) {
				return this.mapped(_1.RequestCommandId.PrinterConfig2, [
					_1.PrinterConfig2Type.Time,
					_1.PrinterConfig2Action.SetValue,
					...utils_1.Utils.u16ToBytes(date.getFullYear()),
					date.getMonth() + 1,
					date.getDate(),
					date.getHours(),
					date.getMinutes(),
					date.getSeconds()
				]);
			}
			static getPaperInfo() {
				return this.mapped(_1.RequestCommandId.GetPaperInfo);
			}
			static getPrinterCapabilities() {
				return this.mapped(_1.RequestCommandId.GetPrinterCapabilities);
			}
		};
		exports.PacketGenerator = PacketGenerator;
	}));
	var require_packet_parser = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.PacketParser = void 0;
		var _1 = require_packets();
		var utils_1 = require_utils();
		var PacketParser = class {
			static parsePacketBundle(buf) {
				const chunks = [];
				const bufLength = buf.byteLength;
				while (buf.byteLength > 0) {
					if (!utils_1.Utils.hasSubarrayAtPos(buf, _1.NiimbotPacket.HEAD, 0)) break;
					if (buf.byteLength < 3) break;
					const cmd = buf[2];
					let cls = _1.NiimbotPacket;
					let sizeLength = 1;
					let sizePos = 3;
					let crcSize = 1;
					if (_1.crc32Packets.rx.includes(cmd) || _1.crc32Packets.tx.includes(cmd)) {
						cls = _1.NiimbotCrc32Packet;
						sizePos = 5;
						crcSize = 4;
					} else if (_1.twoByteLengthPackets.rx.includes(cmd) || _1.twoByteLengthPackets.tx.includes(cmd)) {
						cls = _1.NiimbotPacket16;
						sizeLength = 2;
					}
					if (buf.byteLength <= sizePos + sizeLength) break;
					let size = buf[sizePos];
					if (sizeLength == 2) size = (size << 8) + buf[sizePos + 1];
					if (buf.byteLength <= sizePos + (sizeLength - 1) + size + crcSize + _1.NiimbotPacket.TAIL.byteLength) break;
					const tailPos = sizePos + (sizeLength - 1) + size + crcSize + 1;
					if (!utils_1.Utils.hasSubarrayAtPos(buf, _1.NiimbotPacket.TAIL, tailPos)) {
						console.warn("Invalid tail");
						break;
					}
					const tailEnd = tailPos + _1.NiimbotPacket.TAIL.byteLength;
					chunks.push({
						cls,
						raw: buf.slice(0, tailEnd)
					});
					buf = buf.slice(tailEnd);
				}
				const chunksDataLen = chunks.reduce((acc, c) => acc + c.raw.length, 0);
				if (bufLength !== chunksDataLen) throw new Error(`Splitted chunks data length not equals buffer length (${bufLength} !== ${chunksDataLen})`);
				return chunks.map((c) => c.cls.fromBytes(c.raw));
			}
			static parsePrintStatusResponse(packet) {
				utils_1.Validators.arrayLengthAtLeast(packet.data, 4);
				const r = new _1.SequentialDataReader(packet.data);
				const page = r.readU16();
				const pagePrintProgress = r.readU8();
				const pageFeedProgress = r.readU8();
				let error = 0;
				if (packet.dataLength === 10) {
					r.skip(2);
					error = r.readU8();
				}
				return {
					page,
					pagePrintProgress,
					pageFeedProgress,
					error
				};
			}
			static parseConnectResponse(packet) {
				utils_1.Validators.arrayLengthAtLeast(packet.data, 1);
				return packet.data[0];
			}
			static parsePrinterStatusDataResponse(packet) {
				const result = {
					protocolVersion: 0,
					supportColor: false
				};
				if (packet.dataLength >= 13) {
					result.supportColor = packet.data[10] > 0;
					const n = packet.data[11] * 100 + packet.data[12];
					if (n >= 204 && n < 300) result.protocolVersion = 3;
					else if (n >= 300 && n < 302) result.protocolVersion = 4;
					else if (n >= 302) result.protocolVersion = 5;
				}
				return result;
			}
			static parsePrinterInfoModelIdResponse(packet) {
				utils_1.Validators.arrayLengthAtLeast(packet.data, 1);
				if (packet.data.length === 1) return packet.data[0] << 8;
				utils_1.Validators.arrayLengthEquals(packet.data, 2);
				return utils_1.Utils.bytesToU16(packet.data);
			}
			static parseRfidInfoResponse(packet) {
				const info = {
					tagPresent: false,
					uuid: "",
					barCode: "",
					serialNumber: "",
					allPaper: -1,
					usedPaper: -1,
					consumablesType: _1.LabelType.Invalid
				};
				if (packet.dataLength === 1) return info;
				const r = new _1.SequentialDataReader(packet.data);
				info.tagPresent = true;
				info.uuid = utils_1.Utils.bufToHex(r.readBytes(8), "");
				info.barCode = r.readVString();
				info.serialNumber = r.readVString();
				info.allPaper = r.readU16();
				info.usedPaper = r.readU16();
				info.consumablesType = r.readU8();
				if (r.canRead(2)) info.capacity = r.readU16();
				if (r.canRead(8)) info.uuid2 = utils_1.Utils.bufToHex(r.readBytes(8), "");
				r.end();
				return info;
			}
			static parseHeartbeatPrinterInfoResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 10);
				const r = new _1.SequentialDataReader(packet.data);
				const [hwH, hwL] = r.readBytes(2);
				const [fwH, fwL] = r.readBytes(2);
				const info = {
					softwareVersion: (fwL / 100 + fwH).toFixed(2),
					hardwareVersion: (hwL / 100 + hwH).toFixed(2),
					printheadWidth: r.readU16(),
					resolutionClass: r.readU8(),
					printheadAlignment: r.readU8(),
					supportsRFID: r.readBool(),
					supportsWriteRFID: r.readBool()
				};
				r.end();
				return info;
			}
			static parseHeartbeatAdvanced1Response(packet, modelId) {
				const len = packet.dataLength;
				const r = new _1.SequentialDataReader(packet.data);
				const info = {};
				if (len === 10) {
					r.skip(8);
					info.lidClosed = r.readU8() === 0;
					info.batteryPercents = r.readU8();
				} else if (len === 13) {
					r.skip(9);
					info.lidClosed = r.readU8() === 0;
					info.batteryPercents = r.readU8();
					info.paperInserted = r.readU8() === 0;
					info.paperRfidSuccess = r.readU8() !== 0;
				} else if (len === 19) {
					r.skip(15);
					info.lidClosed = r.readU8() === 0;
					info.batteryPercents = r.readU8();
					info.paperInserted = r.readU8() === 0;
					info.paperRfidSuccess = r.readU8() !== 0;
				} else if (len === 20) {
					r.skip(18);
					info.paperInserted = r.readU8() === 0;
					info.paperRfidSuccess = r.readU8() !== 0;
				} else throw new Error("Invalid heartbeat length");
				r.end();
				if (modelId !== void 0 && [
					512,
					514,
					513,
					2304,
					1792,
					3584,
					5120,
					2560,
					3840,
					4352,
					272,
					273,
					274
				].includes(modelId)) info.lidClosed = !info.lidClosed;
				if (info.batteryPercents !== void 0 && info.batteryPercents <= 4) info.batteryPercents *= 25;
				return info;
			}
			static parseHeartbeatAdvanced2Response(packet) {
				const r = new _1.SequentialDataReader(packet.data);
				const info = {};
				utils_1.Validators.arrayLengthAtLeast(packet.data, 9);
				r.skip(2);
				info.batteryPercents = r.readU8();
				info.temp = r.readU8();
				info.lidClosed = r.readU8() === 0;
				info.paperInserted = r.readU8() === 0;
				info.paperRfidSuccess = r.readU8() !== 0;
				info.ribbonRfidSuccess = r.readU8() !== 0;
				info.ribbonInserted = r.readU8() === 0;
				if (r.canRead(2)) info.wifiRssi = r.readU16();
				if (r.canRead(2)) {
					r.skip(1);
					info.lightingErrorCode = r.readU8();
				}
				if (r.canRead(1)) info.voltageState = r.readU8();
				r.end();
				if (info.batteryPercents <= 4) info.batteryPercents *= 25;
				return info;
			}
			static parsePrinterVersionResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 2);
				const v1 = packet.data[1] / 100 + packet.data[0];
				const v2 = (packet.data[0] * 256 + packet.data[1]) / 100;
				return `${v1.toFixed(2)}/${v2.toFixed(2)}`;
			}
			static parsePrinterSerialNumberResponse(packet) {
				utils_1.Validators.arrayLengthAtLeast(packet.data, 1);
				if (packet.data.length < 4) return "-1";
				if (packet.data.length >= 8) return utils_1.Utils.u8ArrayToString(packet.data);
				return utils_1.Utils.bufToHex(packet.data.slice(0, 4), "").toUpperCase();
			}
			static parsePrinterBluetoothMacAddressResponse(packet) {
				utils_1.Validators.arrayLengthAtLeast(packet.data, 1);
				return utils_1.Utils.bufToHex(packet.data.reverse(), ":");
			}
			static parseIsSoundEnabledResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 3);
				return !!packet.data[2];
			}
			static parseBatteryChargeLevelResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 1);
				const value = packet.data[0];
				return value <= 4 ? value * 25 : value;
			}
			static parseAutoShutdownTimeResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 1);
				return packet.data[0];
			}
			static parseLabelTypeResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 1);
				return packet.data[0];
			}
			static parseBooleanResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 1);
				return packet.data[0] === 1;
			}
			static parseFirmwareCheckResultResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 1);
				return packet.data[0] === 1;
			}
			static parseFirmwareResultResponse(packet) {
				utils_1.Validators.arrayLengthEquals(packet.data, 1);
				return packet.data[0] === 1;
			}
			static parsePaperInfoResponse(packet, totalHeightIncludesGap = false) {
				utils_1.Validators.arrayLengthAtLeast(packet.data, 4);
				const info = { valid: false };
				if (packet.dataLength === 18) {
					info.valid = true;
					const r = new _1.SequentialDataReader(packet.data);
					info.gapHeightPixel = r.readU16();
					info.totalHeightPixel = r.readU16();
					info.paperType = r.readU8();
					info.gapHeight = r.readU16() / 10;
					info.totalHeight = r.readU16() / 10;
					info.paperWidthPixel = r.readU16();
					info.paperWidth = r.readU16() / 10;
					info.direction = r.readU8();
					info.tailLengthPixel = r.readU16();
					info.tailLength = r.readU16() / 10;
					r.end();
					info.paperHeight = info.totalHeight;
					info.paperHeightPixel = info.totalHeightPixel;
					if (totalHeightIncludesGap) {
						info.paperHeight -= info.gapHeight;
						info.paperHeightPixel -= info.gapHeightPixel;
					}
				}
				return info;
			}
			static parsePrinterCapabilities(pkt) {
				const data = {};
				const reader = new _1.SequentialDataReader(pkt.data);
				while (reader.canRead(2)) {
					const type = reader.readU8();
					const length = reader.readU8();
					if (!reader.canRead(length)) break;
					const skipIfLengthIsNot = (expected) => {
						if (length === expected) return false;
						reader.skip(length);
						return true;
					};
					switch (type) {
						case _1.PrinterCapabilitiesField.Language:
							data.language = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.PrintMode:
							data.printMode = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.UhfRfid:
							data.uhfRfid = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.PrintheadDpi:
							if (skipIfLengthIsNot(2)) break;
							data.printheadDpi = reader.readU16();
							break;
						case _1.PrinterCapabilitiesField.RfidSupport:
							data.rfidSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.BatteryRange:
							if (skipIfLengthIsNot(2)) break;
							data.batteryRange = {
								max: reader.readU8(),
								min: reader.readU8()
							};
							break;
						case _1.PrinterCapabilitiesField.DensityRange:
							if (skipIfLengthIsNot(2)) break;
							data.densityRange = {
								max: reader.readU8(),
								min: reader.readU8()
							};
							break;
						case _1.PrinterCapabilitiesField.SpeedRange:
							if (skipIfLengthIsNot(2)) break;
							data.speedRange = {
								max: reader.readU8(),
								min: reader.readU8()
							};
							break;
						case _1.PrinterCapabilitiesField.SupportedLabelTypes:
							data.supportedLabelTypes = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.PrintheadWidth:
							if (skipIfLengthIsNot(2)) break;
							data.printheadWidth = reader.readU16();
							break;
						case _1.PrinterCapabilitiesField.MaxPrintHeight:
							if (skipIfLengthIsNot(2)) break;
							data.maxPrintHeight = reader.readU16();
							break;
						case _1.PrinterCapabilitiesField.LabelHeightAndGap:
							if (skipIfLengthIsNot(1)) break;
							data.labelHeightAndGap = reader.readU8();
							break;
						case _1.PrinterCapabilitiesField.PrintheadPosition:
							if (skipIfLengthIsNot(1)) break;
							data.printheadPosition = reader.readU8();
							break;
						case _1.PrinterCapabilitiesField.VolumeSupport:
							data.volumeSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.HostStyle:
							data.hostStyle = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.PrintProtocol:
							data.printProtocol = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.AutoShutdownRange:
							if (skipIfLengthIsNot(2)) break;
							data.autoShutdownRange = {
								max: reader.readU8(),
								min: reader.readU8()
							};
							break;
						case _1.PrinterCapabilitiesField.CutterSupport:
							data.cutterSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.CutterDepthRange:
							if (skipIfLengthIsNot(2)) break;
							data.cutterDepthRange = {
								max: reader.readU8(),
								min: reader.readU8()
							};
							break;
						case _1.PrinterCapabilitiesField.PrintControl:
							data.printControl = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.PauseTimeSupport:
							data.pauseTimeSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.PaperDetection:
							if (skipIfLengthIsNot(1)) break;
							data.paperDetection = reader.readU8();
							break;
						case _1.PrinterCapabilitiesField.RealTimeClock:
							data.realTimeClock = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.KeyFunctions:
							if (length % 5 !== 0) {
								reader.skip(length);
								break;
							}
							data.keyFunctions = [];
							for (let i = 0; i < length; i += 5) data.keyFunctions.push({
								key: reader.readU8(),
								functions: utils_1.Utils.bytesToBitPositions(reader.readBytes(4))
							});
							break;
						case _1.PrinterCapabilitiesField.Unknown19:
							if (skipIfLengthIsNot(1)) break;
							data.unknown19 = reader.readU8();
							break;
						case _1.PrinterCapabilitiesField.PrintColor:
							data.printColor = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.SpeedQualityMode:
							data.speedQualityMode = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.TubeCalibration:
							data.tubeCalibration = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.PartialRetransmitSupport:
							data.partialRetransmitSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.MaxCompressLines:
							if (skipIfLengthIsNot(2)) break;
							data.maxCompressLines = reader.readU16();
							break;
						case _1.PrinterCapabilitiesField.TubeSupport:
							data.tubeSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.SixteenGrayMaxBuffer:
							if (skipIfLengthIsNot(2)) break;
							data.sixteenGrayMaxBuffer = reader.readU16();
							break;
						case _1.PrinterCapabilitiesField.LocalTemplateSupport:
							data.localTemplateSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.ImageCompressSupport:
							data.imageCompressSupport = utils_1.Utils.bytesToBitPositions(reader.readBytes(length));
							break;
						case _1.PrinterCapabilitiesField.MaxImageCompressBytes:
							if (skipIfLengthIsNot(4)) break;
							data.maxImageCompressBytes = reader.readU32();
							break;
						case _1.PrinterCapabilitiesField.LocalTemplateMaxTimeCount:
							if (skipIfLengthIsNot(1)) break;
							data.localTemplateMaxTimeCount = reader.readU8();
							break;
						default: reader.skip(length);
					}
				}
				return data;
			}
		};
		exports.PacketParser = PacketParser;
	}));
	var require_events = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.FirmwareProgressEvent = exports.PrintPacketProgressEvent = exports.PrintProgressEvent = exports.RfidInfoFetchedEvent = exports.PrintEndEvent = exports.PrinterInfoFetchedEvent = exports.HeartbeatFailedEvent = exports.HeartbeatEvent = exports.RawPacketReceivedEvent = exports.RawPacketSentEvent = exports.PacketSentEvent = exports.PacketReceivedEvent = exports.DisconnectEvent = exports.ConnectEvent = exports.NiimbotEvent = void 0;
		var NiimbotEvent = class {
			constructor(type) {
				this.type = type;
			}
		};
		exports.NiimbotEvent = NiimbotEvent;
		var ConnectEvent = class extends NiimbotEvent {
			constructor(info) {
				super("connect");
				this.info = info;
			}
		};
		exports.ConnectEvent = ConnectEvent;
		var DisconnectEvent = class extends NiimbotEvent {
			constructor() {
				super("disconnect");
			}
		};
		exports.DisconnectEvent = DisconnectEvent;
		var PacketReceivedEvent = class extends NiimbotEvent {
			constructor(packet) {
				super("packetreceived");
				this.packet = packet;
			}
		};
		exports.PacketReceivedEvent = PacketReceivedEvent;
		var PacketSentEvent = class extends NiimbotEvent {
			constructor(packet) {
				super("packetsent");
				this.packet = packet;
			}
		};
		exports.PacketSentEvent = PacketSentEvent;
		var RawPacketSentEvent = class extends NiimbotEvent {
			constructor(data) {
				super("rawpacketsent");
				this.data = data;
			}
		};
		exports.RawPacketSentEvent = RawPacketSentEvent;
		var RawPacketReceivedEvent = class extends NiimbotEvent {
			constructor(data) {
				super("rawpacketreceived");
				this.data = data;
			}
		};
		exports.RawPacketReceivedEvent = RawPacketReceivedEvent;
		var HeartbeatEvent = class extends NiimbotEvent {
			constructor(data) {
				super("heartbeat");
				this.data = data;
			}
		};
		exports.HeartbeatEvent = HeartbeatEvent;
		var HeartbeatFailedEvent = class extends NiimbotEvent {
			constructor(failedAttempts) {
				super("heartbeatfailed");
				this.failedAttempts = failedAttempts;
			}
		};
		exports.HeartbeatFailedEvent = HeartbeatFailedEvent;
		var PrinterInfoFetchedEvent = class extends NiimbotEvent {
			constructor(info) {
				super("printerinfofetched");
				this.info = info;
			}
		};
		exports.PrinterInfoFetchedEvent = PrinterInfoFetchedEvent;
		var PrintEndEvent = class extends NiimbotEvent {
			constructor(pagesPrinted) {
				super("printend");
				this.pagesPrinted = pagesPrinted;
			}
		};
		exports.PrintEndEvent = PrintEndEvent;
		var RfidInfoFetchedEvent = class extends NiimbotEvent {
			constructor(info) {
				super("rfidinfofetched");
				this.info = info;
			}
		};
		exports.RfidInfoFetchedEvent = RfidInfoFetchedEvent;
		var PrintProgressEvent = class extends NiimbotEvent {
			constructor(page, pagesTotal, pagePrintProgress, pageFeedProgress) {
				super("printprogress");
				this.page = page;
				this.pagesTotal = pagesTotal;
				this.pagePrintProgress = pagePrintProgress;
				this.pageFeedProgress = pageFeedProgress;
			}
		};
		exports.PrintProgressEvent = PrintProgressEvent;
		var PrintPacketProgressEvent = class extends NiimbotEvent {
			constructor(progress) {
				super("printpacketprogress");
				this.progress = progress;
			}
		};
		exports.PrintPacketProgressEvent = PrintPacketProgressEvent;
		var FirmwareProgressEvent = class extends NiimbotEvent {
			constructor(currentChunk, totalChunks) {
				super("firmwareprogress");
				this.currentChunk = currentChunk;
				this.totalChunks = totalChunks;
			}
		};
		exports.FirmwareProgressEvent = FirmwareProgressEvent;
	}));
	var require_printer_models = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.getPrinterMetaByModel = exports.getPrinterMetaById = exports.modelsLibrary = exports.PrinterModel = void 0;
		var packets_1 = require_packets();
		var PrinterModel;
		(function(PrinterModel) {
			PrinterModel["UNKNOWN"] = "UNKNOWN";
			PrinterModel["A1"] = "A1";
			PrinterModel["A1_PRO"] = "A1_PRO";
			PrinterModel["A20"] = "A20";
			PrinterModel["A203"] = "A203";
			PrinterModel["A63"] = "A63";
			PrinterModel["A8"] = "A8";
			PrinterModel["A8_P"] = "A8_P";
			PrinterModel["B1"] = "B1";
			PrinterModel["B1_PRO"] = "B1_PRO";
			PrinterModel["B1_SE"] = "B1_SE";
			PrinterModel["B11"] = "B11";
			PrinterModel["B16"] = "B16";
			PrinterModel["B18"] = "B18";
			PrinterModel["B18S"] = "B18S";
			PrinterModel["B2"] = "B2";
			PrinterModel["B2_PRO"] = "B2_PRO";
			PrinterModel["B203"] = "B203";
			PrinterModel["B21"] = "B21";
			PrinterModel["B21_PRO"] = "B21_PRO";
			PrinterModel["B21_C2B"] = "B21_C2B";
			PrinterModel["B21_L2B"] = "B21_L2B";
			PrinterModel["B21S"] = "B21S";
			PrinterModel["B21S_C2B"] = "B21S_C2B";
			PrinterModel["B3"] = "B3";
			PrinterModel["B31"] = "B31";
			PrinterModel["B32"] = "B32";
			PrinterModel["B32R"] = "B32R";
			PrinterModel["B3S"] = "B3S";
			PrinterModel["B3S_A"] = "B3S_A";
			PrinterModel["B3S_P"] = "B3S_P";
			PrinterModel["B4"] = "B4";
			PrinterModel["B4_PRO"] = "B4_PRO";
			PrinterModel["B50"] = "B50";
			PrinterModel["B50W"] = "B50W";
			PrinterModel["BETTY"] = "BETTY";
			PrinterModel["C1"] = "C1";
			PrinterModel["D101"] = "D101";
			PrinterModel["D11"] = "D11";
			PrinterModel["D11_H"] = "D11_H";
			PrinterModel["D11_PRO"] = "D11_PRO";
			PrinterModel["D110"] = "D110";
			PrinterModel["D110_M"] = "D110_M";
			PrinterModel["D11S"] = "D11S";
			PrinterModel["D41"] = "D41";
			PrinterModel["D61"] = "D61";
			PrinterModel["DXX"] = "DXX";
			PrinterModel["EP1C"] = "EP1C";
			PrinterModel["EP2M_H"] = "EP2M_H";
			PrinterModel["EP3M"] = "EP3M";
			PrinterModel["ET10"] = "ET10";
			PrinterModel["FUST"] = "FUST";
			PrinterModel["H1"] = "H1";
			PrinterModel["H1S"] = "H1S";
			PrinterModel["HI_D110"] = "HI_D110";
			PrinterModel["HI_NB_D11"] = "HI_NB_D11";
			PrinterModel["JC_M90"] = "JC_M90";
			PrinterModel["JCB3S"] = "JCB3S";
			PrinterModel["K2"] = "K2";
			PrinterModel["K3"] = "K3";
			PrinterModel["K3_ITD"] = "K3_ITD";
			PrinterModel["K3_W"] = "K3_W";
			PrinterModel["K4"] = "K4";
			PrinterModel["M2_H"] = "M2_H";
			PrinterModel["M3"] = "M3";
			PrinterModel["MP3K"] = "MP3K";
			PrinterModel["MP3K_W"] = "MP3K_W";
			PrinterModel["N1"] = "N1";
			PrinterModel["P1"] = "P1";
			PrinterModel["P18"] = "P18";
			PrinterModel["P1S"] = "P1S";
			PrinterModel["S1"] = "S1";
			PrinterModel["S3"] = "S3";
			PrinterModel["S6"] = "S6";
			PrinterModel["S6_P"] = "S6_P";
			PrinterModel["T2S"] = "T2S";
			PrinterModel["T6"] = "T6";
			PrinterModel["T7"] = "T7";
			PrinterModel["T8"] = "T8";
			PrinterModel["T8S"] = "T8S";
			PrinterModel["TP2M_H"] = "TP2M_H";
			PrinterModel["Z401"] = "Z401";
		})(PrinterModel || (exports.PrinterModel = PrinterModel = {}));
		exports.modelsLibrary = [
			{
				model: PrinterModel.A1,
				id: [7424],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.Continuous, packets_1.LabelType.Perforated],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.A1_PRO,
				id: [7424],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.Perforated, packets_1.LabelType.Continuous],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.A20,
				id: [2817],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.A203,
				id: [2818],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.A63,
				id: [2054],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.Black
				],
				densityMin: 1,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.A8,
				id: [256],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.Black,
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Continuous
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.A8_P,
				id: [273],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B1,
				id: [4096],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B1_PRO,
				id: [4097],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B1_SE,
				id: [4098],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B11,
				id: [51457],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated,
					packets_1.LabelType.Transparent
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.B16,
				id: [1792],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.B18,
				id: [3584],
				dpi: 203,
				printDirection: "left",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.BlackMarkGap,
					packets_1.LabelType.HeatShrinkTube,
					packets_1.LabelType.Continuous
				],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.B18S,
				id: [3585],
				dpi: 203,
				printDirection: "left",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.BlackMarkGap,
					packets_1.LabelType.HeatShrinkTube,
					packets_1.LabelType.Continuous
				],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.B2,
				id: [6913],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B2_PRO,
				id: [6912],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B203,
				id: [2816],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B21,
				id: [768],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B21_PRO,
				id: [785],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B21_C2B,
				id: [771, 775],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.Black
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B21_L2B,
				id: [769],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B21S,
				id: [777],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B21S_C2B,
				id: [776],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B3,
				id: [52993],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B31,
				id: [5632],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B32,
				id: [2049],
				dpi: 300,
				printDirection: "top",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.B32R,
				id: [2050],
				dpi: 300,
				printDirection: "top",
				paperTypes: [packets_1.LabelType.WithGaps],
				densityMin: 1,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.B3S,
				id: [
					256,
					260,
					262
				],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B3S_A,
				id: [275],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B3S_P,
				id: [272],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B4,
				id: [6656],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B4_PRO,
				id: [6657],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.B50,
				id: [51713],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.B50W,
				id: [51714],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.BETTY,
				id: [2561],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.C1,
				id: [5120],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.Continuous],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.D101,
				id: [2560],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.D11,
				id: [512],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.D11_H,
				id: [528],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.D11_PRO,
				id: [531],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.Transparent, packets_1.LabelType.WithGaps],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.D110,
				id: [2304, 2305],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.D110_M,
				id: [2320],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.D11S,
				id: [514],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.EP1C,
				id: [5121],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.Continuous],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.EP2M_H,
				id: [4610],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.Black,
					packets_1.LabelType.BlackMarkGap
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.EP3M,
				id: [6402],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.Black,
					packets_1.LabelType.BlackMarkGap
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.ET10,
				id: [5376],
				dpi: 203,
				printDirection: "top",
				paperTypes: [packets_1.LabelType.Continuous],
				densityMin: 3,
				densityMax: 3,
				densityDefault: 3
			},
			{
				model: PrinterModel.FUST,
				id: [513],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.H1,
				id: [3840],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.H1S,
				id: [4352],
				dpi: 203,
				printDirection: "left",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.HI_D110,
				id: [2305],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 3
			},
			{
				model: PrinterModel.HI_NB_D11,
				id: [512],
				dpi: 203,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.JC_M90,
				id: [51461],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.JCB3S,
				id: [256],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 2
			},
			{
				model: PrinterModel.K2,
				id: [6144],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.K3,
				id: [4864],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.K3_ITD,
				id: [4868],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.K3_W,
				id: [4865],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.K4,
				id: [7168],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 15,
				densityDefault: 7
			},
			{
				model: PrinterModel.M2_H,
				id: [4608],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.Black,
					packets_1.LabelType.BlackMarkGap
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.M3,
				id: [6400],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.Black,
					packets_1.LabelType.BlackMarkGap
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.MP3K,
				id: [4866],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.MP3K_W,
				id: [4867],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.N1,
				id: [3586],
				dpi: 203,
				printDirection: "left",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.HeatShrinkTube,
					packets_1.LabelType.Transparent,
					packets_1.LabelType.BlackMarkGap,
					packets_1.LabelType.Continuous
				],
				densityMin: 1,
				densityMax: 3,
				densityDefault: 2
			},
			{
				model: PrinterModel.P1,
				id: [1024],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.PvcTag],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.P18,
				id: [1026],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.PvcTag],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.P1S,
				id: [1025],
				dpi: 300,
				printDirection: "left",
				paperTypes: [packets_1.LabelType.PvcTag],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.S1,
				id: [51458],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.S3,
				id: [51460],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.S6,
				id: [
					261,
					259,
					258,
					257
				],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.S6_P,
				id: [274],
				dpi: 203,
				printDirection: "top",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.T2S,
				id: [53250],
				dpi: 203,
				printDirection: "top",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Black],
				densityMin: 1,
				densityMax: 20,
				densityDefault: 15
			},
			{
				model: PrinterModel.T6,
				id: [51715],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.T7,
				id: [51717],
				dpi: 203,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.T8,
				id: [51718],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Continuous,
					packets_1.LabelType.Perforated
				],
				densityMin: 6,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.T8S,
				id: [2053],
				dpi: 300,
				printDirection: "top",
				paperTypes: [packets_1.LabelType.WithGaps],
				densityMin: 1,
				densityMax: 15,
				densityDefault: 10
			},
			{
				model: PrinterModel.TP2M_H,
				id: [4609],
				dpi: 300,
				printDirection: "top",
				paperTypes: [
					packets_1.LabelType.WithGaps,
					packets_1.LabelType.Black,
					packets_1.LabelType.Transparent
				],
				densityMin: 1,
				densityMax: 5,
				densityDefault: 3
			},
			{
				model: PrinterModel.Z401,
				id: [2051],
				dpi: 300,
				printDirection: "top",
				paperTypes: [packets_1.LabelType.WithGaps, packets_1.LabelType.Transparent],
				densityMin: 1,
				densityMax: 15,
				densityDefault: 10
			}
		];
		var getPrinterMetaById = (id) => {
			return exports.modelsLibrary.find((o) => o.id.includes(id));
		};
		exports.getPrinterMetaById = getPrinterMetaById;
		var getPrinterMetaByModel = (model) => {
			return exports.modelsLibrary.find((o) => o.model === model);
		};
		exports.getPrinterMetaByModel = getPrinterMetaByModel;
	}));
	var require_AbstractPrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.AbstractPrintTask = void 0;
		var __1 = require_cjs();
		var packets_1 = require_packets();
		var printOptionsDefaults = {
			labelType: packets_1.LabelType.WithGaps,
			density: 2,
			totalPages: 1,
			statusPollIntervalMs: 300,
			statusTimeoutMs: 5e3,
			pageTimeoutMs: 1e4,
			speed: 1,
			pageColor: packets_1.PageColorType.SingleColor,
			cutType: 0,
			cutHeight: 0
		};
		var AbstractPrintTask = class {
			constructor(protocol, printOptions) {
				this.protocol = protocol;
				this.pagesPrinted = 0;
				this.printOptions = {
					...printOptionsDefaults,
					...printOptions
				};
			}
			setPrintOptions(printOptions) {
				this.printOptions = {
					...this.printOptions,
					...printOptions
				};
			}
			reset() {
				this.pagesPrinted = 0;
			}
			validatePage(image, quantity) {
				if (this.pagesPrinted + quantity > (this.printOptions.totalPages ?? 1)) throw new Error("Trying to print too many pages (task totalPages may not be set correctly)");
				if (!this.isSupportColor(image.pageColor)) throw new Error(`Page color ${image.pageColor} is not supported by this print task`);
				if (this.printOptions.pageColor !== image.pageColor) throw new Error(`Page color ${image.pageColor} does not match print task color ${this.printOptions.pageColor}`);
				this.pagesPrinted += quantity;
			}
			waitForPageFinished() {
				return Promise.resolve();
			}
			printheadPixels() {
				return this.protocol.getClient().getPrinterInfo().printheadWidth;
			}
			async printEnd() {
				const result = await this.protocol.printEnd();
				this.emitPrintEndEvent();
				return result;
			}
			isSupportColor(pageColor) {
				return pageColor === packets_1.PageColorType.SingleColor;
			}
			makePacketProgressCallback(stepPercent = 5) {
				let lastReportedStep = -1;
				return (current, total) => {
					const percent = Math.floor(current / total * 100);
					const step = Math.floor(percent / stepPercent);
					if (step > lastReportedStep || current === total) {
						lastReportedStep = step;
						this.protocol.getClient().emit("printpacketprogress", new __1.PrintPacketProgressEvent(percent));
					}
				};
			}
			emitProgressEvent(pagePrintProgress = 100, pageFeedProgress = 100) {
				this.protocol.getClient().emit("printprogress", new __1.PrintProgressEvent(this.pagesPrinted, this.printOptions.totalPages, pagePrintProgress, pageFeedProgress));
			}
			emitPrintEndEvent() {
				this.protocol.getClient().emit("printend", new __1.PrintEndEvent(this.pagesPrinted));
			}
		};
		exports.AbstractPrintTask = AbstractPrintTask;
	}));
	var require_B1PrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.B1PrintTask = void 0;
		var packets_1 = require_packets();
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		var B1PrintTask = class extends AbstractPrintTask_1.AbstractPrintTask {
			printInit() {
				return this.protocol.sendAll([
					packets_1.PacketGenerator.setDensity(this.printOptions.density),
					packets_1.PacketGenerator.setLabelType(this.printOptions.labelType),
					packets_1.PacketGenerator.printStart7b(this.printOptions.totalPages, this.printOptions.pageColor)
				]);
			}
			printPage(image, quantity) {
				this.validatePage(image, quantity ?? 1);
				return this.protocol.sendAll([
					packets_1.PacketGenerator.pageStart(),
					packets_1.PacketGenerator.setPageSize6b(image.rows, image.cols, quantity ?? 1),
					...packets_1.PacketGenerator.writeImageData(image, { printheadPixels: this.printheadPixels() }),
					packets_1.PacketGenerator.pageEnd()
				], this.printOptions.pageTimeoutMs, this.makePacketProgressCallback());
			}
			waitForFinished() {
				this.protocol.setPacketTimeout(this.printOptions.statusTimeoutMs);
				return this.protocol.waitUntilPrintFinishedByStatusPoll(this.printOptions.totalPages, this.printOptions.statusPollIntervalMs).finally(() => this.protocol.setDefaultPacketTimeout());
			}
			isSupportColor(pageColor) {
				return pageColor === packets_1.PageColorType.SingleColor || pageColor === packets_1.PageColorType.DoubleColor;
			}
		};
		exports.B1PrintTask = B1PrintTask;
	}));
	var require_B21V1PrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.B21V1PrintTask = void 0;
		var packets_1 = require_packets();
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		var B21V1PrintTask = class extends AbstractPrintTask_1.AbstractPrintTask {
			printInit() {
				return this.protocol.sendAll([
					packets_1.PacketGenerator.setDensity(this.printOptions.density),
					packets_1.PacketGenerator.setLabelType(this.printOptions.labelType),
					packets_1.PacketGenerator.printStart1b()
				]);
			}
			async printPage(image, quantity) {
				this.validatePage(image, quantity ?? 1);
				for (let i = 0; i < (quantity ?? 1); i++) await this.protocol.sendAll([
					packets_1.PacketGenerator.pageStart(),
					packets_1.PacketGenerator.setPageSize4b(image.rows, image.cols),
					...packets_1.PacketGenerator.writeImageData(image, {
						countsMode: "total",
						enableCheckLine: true,
						printheadPixels: this.printheadPixels()
					}),
					packets_1.PacketGenerator.pageEnd()
				], this.printOptions.pageTimeoutMs, this.makePacketProgressCallback());
			}
			waitForFinished() {
				this.protocol.setPacketTimeout(this.printOptions.statusTimeoutMs);
				return this.protocol.waitUntilPrintFinishedByPrintEndPoll(this.printOptions.totalPages, this.printOptions.statusPollIntervalMs).finally(() => this.protocol.setDefaultPacketTimeout());
			}
		};
		exports.B21V1PrintTask = B21V1PrintTask;
	}));
	var require_B21L2BPrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.B21L2BPrintTask = void 0;
		var packets_1 = require_packets();
		var utils_1 = require_utils();
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		var B21L2BPrintTask = class extends AbstractPrintTask_1.AbstractPrintTask {
			printInit() {
				return this.protocol.sendAll([
					packets_1.PacketGenerator.setDensity(this.printOptions.density),
					packets_1.PacketGenerator.setLabelType(this.printOptions.labelType),
					packets_1.PacketGenerator.printStart1b()
				]);
			}
			async printPage(image, quantity) {
				this.validatePage(image, quantity ?? 1);
				for (let i = 0; i < (quantity ?? 1); i++) {
					await utils_1.Utils.doUntilTrue(() => this.protocol.pageStart(), 5, 500);
					await this.protocol.sendAll([
						packets_1.PacketGenerator.setPageSize4b(image.rows, image.cols),
						...packets_1.PacketGenerator.writeImageData(image, {
							countsMode: "total",
							enableCheckLine: true,
							printheadPixels: this.printheadPixels()
						}),
						packets_1.PacketGenerator.pageEnd()
					], this.printOptions.pageTimeoutMs, this.makePacketProgressCallback());
				}
			}
			async waitForPageFinished() {
				await utils_1.Utils.doUntilTrue(() => this.protocol.pageEnd(), 20, 500);
				this.emitProgressEvent();
			}
			waitForFinished() {
				return Promise.resolve();
			}
		};
		exports.B21L2BPrintTask = B21L2BPrintTask;
	}));
	var require_D110PrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.D110PrintTask = void 0;
		var packets_1 = require_packets();
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		var D110PrintTask = class extends AbstractPrintTask_1.AbstractPrintTask {
			printInit() {
				return this.protocol.sendAll([
					packets_1.PacketGenerator.setDensity(this.printOptions.density),
					packets_1.PacketGenerator.setLabelType(this.printOptions.labelType),
					packets_1.PacketGenerator.printStart1b()
				]);
			}
			printPage(image, quantity) {
				this.validatePage(image, quantity ?? 1);
				return this.protocol.sendAll([
					packets_1.PacketGenerator.printClear(),
					packets_1.PacketGenerator.pageStart(),
					packets_1.PacketGenerator.setPageSize4b(image.rows, image.cols),
					packets_1.PacketGenerator.setPrintQuantity(quantity ?? 1),
					...packets_1.PacketGenerator.writeImageData(image, { printheadPixels: this.printheadPixels() }),
					packets_1.PacketGenerator.pageEnd()
				], this.printOptions.pageTimeoutMs, this.makePacketProgressCallback());
			}
			waitForPageFinished() {
				this.protocol.setPacketTimeout(this.printOptions.statusTimeoutMs);
				return this.protocol.waitUntilPrintFinishedByStatusPoll(this.pagesPrinted, this.printOptions.statusPollIntervalMs).finally(() => this.protocol.setDefaultPacketTimeout());
			}
			waitForFinished() {
				return this.waitForPageFinished();
			}
		};
		exports.D110PrintTask = D110PrintTask;
	}));
	var require_OldD11PrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.OldD11PrintTask = void 0;
		var packets_1 = require_packets();
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		var OldD11PrintTask = class extends AbstractPrintTask_1.AbstractPrintTask {
			printInit() {
				return this.protocol.sendAll([
					packets_1.PacketGenerator.setDensity(this.printOptions.density),
					packets_1.PacketGenerator.setLabelType(this.printOptions.labelType),
					packets_1.PacketGenerator.printStart1b()
				]);
			}
			printPage(image, quantity) {
				this.validatePage(image, quantity ?? 1);
				return this.protocol.sendAll([
					packets_1.PacketGenerator.printClear(),
					packets_1.PacketGenerator.pageStart(),
					packets_1.PacketGenerator.setPageSize2b(image.rows),
					packets_1.PacketGenerator.setPrintQuantity(quantity ?? 1),
					...packets_1.PacketGenerator.writeImageData(image, { printheadPixels: this.printheadPixels() }),
					packets_1.PacketGenerator.pageEnd()
				], this.printOptions.pageTimeoutMs, this.makePacketProgressCallback());
			}
			waitForFinished() {
				return this.protocol.waitUntilPrintFinishedByPageIndex(this.printOptions.totalPages ?? 1, this.printOptions.statusTimeoutMs);
			}
		};
		exports.OldD11PrintTask = OldD11PrintTask;
	}));
	var require_D110MV4PrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.D110MV4PrintTask = void 0;
		var packets_1 = require_packets();
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		var D110MV4PrintTask = class extends AbstractPrintTask_1.AbstractPrintTask {
			printInit() {
				const pkts = [];
				if ((this.printOptions.tubeWidthMm !== void 0 || this.printOptions.tubeType !== void 0) && this.printOptions.labelType !== packets_1.LabelType.Continuous) throw new Error("When using tube parameters, labelType must set to Continuous");
				pkts.push(packets_1.PacketGenerator.setLabelType(this.printOptions.labelType), packets_1.PacketGenerator.setDensity(this.printOptions.density));
				if (this.printOptions.tubeType !== void 0 && this.printOptions.tubeWidthMm !== void 0) pkts.push(packets_1.PacketGenerator.setTubeTypeAndWidth(this.printOptions.tubeType, this.printOptions.tubeWidthMm));
				if (this.printOptions.halfCut !== void 0) pkts.push(packets_1.PacketGenerator.setHalfCut(this.printOptions.halfCut));
				pkts.push(packets_1.PacketGenerator.printStart9b(this.printOptions.totalPages, this.printOptions.pageColor, this.printOptions.speed));
				return this.protocol.sendAll(pkts);
			}
			async printPage(image, quantity) {
				this.validatePage(image, quantity ?? 1);
				const statusPacket = packets_1.PacketGenerator.printStatus();
				statusPacket.oneWay = true;
				await this.protocol.send(statusPacket);
				return this.protocol.sendAll([
					packets_1.PacketGenerator.setPageSize13b(image.rows, image.cols, quantity ?? 1, this.printOptions.cutHeight, this.printOptions.cutType),
					...packets_1.PacketGenerator.writeImageData(image, { printheadPixels: this.printheadPixels() }),
					packets_1.PacketGenerator.pageEnd()
				], this.printOptions.pageTimeoutMs, this.makePacketProgressCallback());
			}
			waitForFinished() {
				this.protocol.setPacketTimeout(this.printOptions.statusTimeoutMs);
				return this.protocol.waitUntilPrintFinishedByStatusPoll(this.printOptions.totalPages ?? 1, this.printOptions.statusPollIntervalMs).finally(() => this.protocol.setDefaultPacketTimeout());
			}
			async printEnd() {
				const pkt = packets_1.PacketGenerator.heartbeat(packets_1.HeartbeatType.Advanced1);
				pkt.oneWay = true;
				const result = await this.protocol.printEnd();
				await this.protocol.send(pkt);
				this.emitPrintEndEvent();
				return result;
			}
			isSupportColor(pageColor) {
				return pageColor === packets_1.PageColorType.SingleColor || pageColor === packets_1.PageColorType.DoubleColor || pageColor === packets_1.PageColorType.Grayscale;
			}
		};
		exports.D110MV4PrintTask = D110MV4PrintTask;
	}));
	var require_H1SPrintTask = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.H1SPrintTask = void 0;
		var packets_1 = require_packets();
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		var H1SPrintTask = class extends AbstractPrintTask_1.AbstractPrintTask {
			printInit() {
				return this.protocol.sendAll([
					packets_1.PacketGenerator.setDensity(this.printOptions.density),
					packets_1.PacketGenerator.setLabelType(this.printOptions.labelType),
					packets_1.PacketGenerator.printStart2b(this.printOptions.totalPages)
				]);
			}
			printPage(image, quantity) {
				this.validatePage(image, quantity ?? 1);
				return this.protocol.sendAll([
					packets_1.PacketGenerator.pageStart(),
					packets_1.PacketGenerator.setPageSize9b(image.rows, image.cols, quantity ?? 1),
					...packets_1.PacketGenerator.writeImageData(image, { printheadPixels: this.printheadPixels() }),
					packets_1.PacketGenerator.pageEnd()
				], this.printOptions.pageTimeoutMs, this.makePacketProgressCallback());
			}
			waitForFinished() {
				this.protocol.setPacketTimeout(this.printOptions.statusTimeoutMs);
				return this.protocol.waitUntilPrintFinishedByStatusPoll(this.printOptions.totalPages, this.printOptions.statusPollIntervalMs).finally(() => this.protocol.setDefaultPacketTimeout());
			}
		};
		exports.H1SPrintTask = H1SPrintTask;
	}));
	var require_print_tasks = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.H1SPrintTask = exports.B21L2BPrintTask = exports.D110MV4PrintTask = exports.OldD11PrintTask = exports.D110PrintTask = exports.B21V1PrintTask = exports.B1PrintTask = exports.AbstractPrintTask = exports.findPrintTask = exports.modelPrintTasks = exports.printTasksCapabilities = exports.printTaskNames = exports.printTasks = exports.PrintTaskCapability = void 0;
		var printer_models_1 = require_printer_models();
		var B1PrintTask_1 = require_B1PrintTask();
		Object.defineProperty(exports, "B1PrintTask", {
			enumerable: true,
			get: function() {
				return B1PrintTask_1.B1PrintTask;
			}
		});
		var B21V1PrintTask_1 = require_B21V1PrintTask();
		Object.defineProperty(exports, "B21V1PrintTask", {
			enumerable: true,
			get: function() {
				return B21V1PrintTask_1.B21V1PrintTask;
			}
		});
		var B21L2BPrintTask_1 = require_B21L2BPrintTask();
		Object.defineProperty(exports, "B21L2BPrintTask", {
			enumerable: true,
			get: function() {
				return B21L2BPrintTask_1.B21L2BPrintTask;
			}
		});
		var D110PrintTask_1 = require_D110PrintTask();
		Object.defineProperty(exports, "D110PrintTask", {
			enumerable: true,
			get: function() {
				return D110PrintTask_1.D110PrintTask;
			}
		});
		var OldD11PrintTask_1 = require_OldD11PrintTask();
		Object.defineProperty(exports, "OldD11PrintTask", {
			enumerable: true,
			get: function() {
				return OldD11PrintTask_1.OldD11PrintTask;
			}
		});
		var D110MV4PrintTask_1 = require_D110MV4PrintTask();
		Object.defineProperty(exports, "D110MV4PrintTask", {
			enumerable: true,
			get: function() {
				return D110MV4PrintTask_1.D110MV4PrintTask;
			}
		});
		var H1SPrintTask_1 = require_H1SPrintTask();
		Object.defineProperty(exports, "H1SPrintTask", {
			enumerable: true,
			get: function() {
				return H1SPrintTask_1.H1SPrintTask;
			}
		});
		var PrintTaskCapability;
		(function(PrintTaskCapability) {
			PrintTaskCapability[PrintTaskCapability["SupportDoubleColor"] = 0] = "SupportDoubleColor";
			PrintTaskCapability[PrintTaskCapability["SupportTubePrinting"] = 1] = "SupportTubePrinting";
			PrintTaskCapability[PrintTaskCapability["SupportGrayscale"] = 2] = "SupportGrayscale";
		})(PrintTaskCapability || (exports.PrintTaskCapability = PrintTaskCapability = {}));
		exports.printTasks = {
			D11_V1: OldD11PrintTask_1.OldD11PrintTask,
			D110: D110PrintTask_1.D110PrintTask,
			B1: B1PrintTask_1.B1PrintTask,
			B21_V1: B21V1PrintTask_1.B21V1PrintTask,
			B21_L2B: B21L2BPrintTask_1.B21L2BPrintTask,
			D110M_V4: D110MV4PrintTask_1.D110MV4PrintTask,
			H1S: H1SPrintTask_1.H1SPrintTask
		};
		exports.printTaskNames = Object.keys(exports.printTasks);
		exports.printTasksCapabilities = {
			D11_V1: [],
			D110: [],
			B1: [PrintTaskCapability.SupportDoubleColor],
			B21_V1: [],
			B21_L2B: [],
			D110M_V4: [
				PrintTaskCapability.SupportDoubleColor,
				PrintTaskCapability.SupportTubePrinting,
				PrintTaskCapability.SupportGrayscale
			],
			H1S: []
		};
		exports.modelPrintTasks = {
			D11_V1: [printer_models_1.PrinterModel.D11, printer_models_1.PrinterModel.D11S],
			B21_V1: [printer_models_1.PrinterModel.B21],
			B21_L2B: [printer_models_1.PrinterModel.B21_L2B],
			D110: [
				printer_models_1.PrinterModel.B21S,
				printer_models_1.PrinterModel.B21S_C2B,
				printer_models_1.PrinterModel.D110,
				{
					m: printer_models_1.PrinterModel.D11,
					v: 1
				},
				{
					m: printer_models_1.PrinterModel.D11,
					v: 2
				}
			],
			B1: [
				printer_models_1.PrinterModel.D110_M,
				printer_models_1.PrinterModel.B1,
				printer_models_1.PrinterModel.B21_C2B,
				printer_models_1.PrinterModel.M2_H,
				printer_models_1.PrinterModel.N1,
				printer_models_1.PrinterModel.D101
			],
			D110M_V4: [
				{
					m: printer_models_1.PrinterModel.D110_M,
					v: 4
				},
				printer_models_1.PrinterModel.D11_H,
				printer_models_1.PrinterModel.B21_PRO,
				printer_models_1.PrinterModel.B1_PRO,
				printer_models_1.PrinterModel.C1,
				printer_models_1.PrinterModel.EP1C
			],
			H1S: [printer_models_1.PrinterModel.H1S]
		};
		var findPrintTask = (model, protocolVersion) => {
			const tasks = Object.keys(exports.modelPrintTasks);
			const task = tasks.find((key) => exports.modelPrintTasks[key]?.find((o) => typeof o === "object" && o.v === protocolVersion && o.m === model)) ?? tasks.find((key) => exports.modelPrintTasks[key]?.includes(model));
			if (!task && protocolVersion && protocolVersion >= 4) return "D110M_V4";
			return task;
		};
		exports.findPrintTask = findPrintTask;
		var AbstractPrintTask_1 = require_AbstractPrintTask();
		Object.defineProperty(exports, "AbstractPrintTask", {
			enumerable: true,
			get: function() {
				return AbstractPrintTask_1.AbstractPrintTask;
			}
		});
	}));
	var require_dto = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.PrintError = exports.ConnectionClosedError = void 0;
		var ConnectionClosedError = class extends Error {
			constructor(message = "Connection is closed") {
				super(message);
				this.name = "ConnectionClosedError";
			}
		};
		exports.ConnectionClosedError = ConnectionClosedError;
		var PrintError = class extends Error {
			constructor(message, reasonId) {
				super(message);
				this.reasonId = reasonId;
			}
		};
		exports.PrintError = PrintError;
	}));
	var require_protocol = __commonJSMin(((exports, module, this$4) => {
		var __importDefault = this$4 && this$4.__importDefault || function(mod) {
			return mod && mod.__esModule ? mod : { "default": mod };
		};
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.NiimbotProtocol = void 0;
		var _1 = require_packets();
		var events_1 = require_events();
		var print_tasks_1 = require_print_tasks();
		var utils_1 = require_utils();
		var dto_1 = require_dto();
		var packet_1 = require_packet();
		var packet_generator_1 = require_packet_generator();
		var crc_32_1 = __importDefault(require_crc32());
		var NiimbotProtocol = class {
			constructor(client) {
				this.DEFAULT_PACKET_TIMEOUT = 1e3;
				this.packetTimeout = this.DEFAULT_PACKET_TIMEOUT;
				this.client = client;
			}
			getClient() {
				return this.client;
			}
			getPacketTimeout() {
				return this.packetTimeout;
			}
			setPacketTimeout(value) {
				this.packetTimeout = value;
			}
			setDefaultPacketTimeout() {
				this.packetTimeout = this.DEFAULT_PACKET_TIMEOUT;
			}
			newPrintTask(name, options) {
				return new print_tasks_1.printTasks[name](this, options);
			}
			async send(packet, forceTimeout) {
				return this.client.sendPacketWaitResponse(packet, forceTimeout ?? this.packetTimeout);
			}
			async sendRepeatUntilSuccess(packet, attempts, forceTimeout) {
				let lastError = new Error("Unknown error");
				for (let attempt = 0; attempt < attempts; attempt++) try {
					return await this.client.sendPacketWaitResponse(packet, forceTimeout ?? this.packetTimeout);
				} catch (e) {
					console.warn(`Attempt ${attempt + 1} failed:`, e);
					lastError = e;
				}
				throw lastError;
			}
			async sendAll(packets, forceTimeout, onProgress) {
				const total = packets.length;
				for (let i = 0; i < total; i++) {
					onProgress?.(i + 1, total);
					await this.send(packets[i], forceTimeout);
				}
			}
			cancelStatusPoll() {
				if (this.statusPollTimer) {
					clearInterval(this.statusPollTimer);
					this.statusPollTimer = void 0;
				}
			}
			async waitUntilPrintFinishedByPageIndex(pagesToPrint, timeoutMs = 5e3) {
				return new Promise((resolve, reject) => {
					const listener = (evt) => {
						if (evt.packet.command === _1.ResponseCommandId.In_PrinterPageIndex) {
							utils_1.Validators.arrayLengthEquals(evt.packet.data, 2);
							const page = utils_1.Utils.bytesToU16(evt.packet.data);
							this.client.emit("printprogress", new events_1.PrintProgressEvent(page, pagesToPrint, 100, 100));
							clearTimeout(this.statusTimeoutTimer);
							this.statusTimeoutTimer = setTimeout(() => {
								this.client.off("packetreceived", listener);
								reject(new Error("Timeout waiting print status"));
							}, timeoutMs ?? 5e3);
							if (page === pagesToPrint) {
								clearTimeout(this.statusTimeoutTimer);
								this.client.off("packetreceived", listener);
								resolve();
							}
						}
					};
					clearTimeout(this.statusTimeoutTimer);
					this.statusTimeoutTimer = setTimeout(() => {
						this.client.off("packetreceived", listener);
						reject(new Error("Timeout waiting print status"));
					}, timeoutMs);
					this.client.emit("printprogress", new events_1.PrintProgressEvent(1, pagesToPrint, 0, 0));
					this.client.on("packetreceived", listener);
				});
			}
			async waitUntilPrintFinishedByStatusPoll(pagesToPrint, pollIntervalMs = 300) {
				return new Promise((resolve, reject) => {
					this.client.emit("printprogress", new events_1.PrintProgressEvent(1, pagesToPrint, 0, 0));
					this.statusPollTimer = setInterval(() => {
						this.getPrintStatus(2).then((status) => {
							this.client.emit("printprogress", new events_1.PrintProgressEvent(status.page, pagesToPrint, status.pagePrintProgress, status.pageFeedProgress));
							if (status.page === pagesToPrint) {
								this.cancelStatusPoll();
								resolve();
							}
						}).catch((e) => {
							this.cancelStatusPoll();
							reject(e);
						});
					}, pollIntervalMs ?? 300);
				});
			}
			async waitUntilPrintFinishedByPrintEndPoll(pagesToPrint, pollIntervalMs = 500) {
				return new Promise((resolve, reject) => {
					this.client.emit("printprogress", new events_1.PrintProgressEvent(1, pagesToPrint, 0, 0));
					this.statusPollTimer = setInterval(() => {
						this.printEnd().then((printEndDone) => {
							if (!printEndDone) this.client.emit("printprogress", new events_1.PrintProgressEvent(1, pagesToPrint, 0, 0));
							else {
								this.client.emit("printprogress", new events_1.PrintProgressEvent(pagesToPrint, pagesToPrint, 100, 100));
								this.cancelStatusPoll();
								resolve();
							}
						}).catch((e) => {
							this.cancelStatusPoll();
							reject(e);
						});
					}, pollIntervalMs ?? 500);
				});
			}
			async firmwareUpgrade(data, version) {
				const chunkSize = 200;
				const totalChunks = Math.ceil(data.byteLength / chunkSize);
				const crc = crc_32_1.default.buf(data);
				await this.send(packet_generator_1.PacketGenerator.startFirmwareUpgrade(version));
				await this.client.waitForPacket([_1.ResponseCommandId.In_RequestFirmwareCrc], true, 5e3);
				await this.send(packet_generator_1.PacketGenerator.sendFirmwareChecksum(crc));
				let rejectFirmwareError;
				const firmwareError = new Promise((_, reject) => {
					rejectFirmwareError = reject;
				});
				const packetListener = (e) => {
					const packet = e.packet;
					if (packet.command === _1.ResponseCommandId.In_FirmwareResult && packet instanceof packet_1.NiimbotCrc32Packet && packet.dataLength === 1 && packet.data[0] === 0) rejectFirmwareError(new Error("Firmware rejected: invalid file or downgrade protection."));
				};
				this.client.on("packetreceived", packetListener);
				try {
					while (true) {
						const packet = await Promise.race([this.client.waitForPacket([_1.ResponseCommandId.In_RequestFirmwareChunk, _1.ResponseCommandId.In_FirmwareResult], true, 5e3), firmwareError]);
						if (!(packet instanceof packet_1.NiimbotCrc32Packet)) throw new Error("Not a firmware packet");
						if (packet.command === _1.ResponseCommandId.In_FirmwareResult) throw new Error("Firmware error");
						const offset = packet.chunkNumber * chunkSize;
						if (offset >= data.byteLength) break;
						const chunk = data.subarray(offset, offset + chunkSize);
						await Promise.race([this.send(packet_generator_1.PacketGenerator.sendFirmwareChunk(packet.chunkNumber, chunk)), firmwareError]);
						this.client.emit("firmwareprogress", new events_1.FirmwareProgressEvent(packet.chunkNumber + 1, totalChunks));
					}
				} finally {
					this.client.off("packetreceived", packetListener);
				}
				await this.send(packet_generator_1.PacketGenerator.firmwareNoMoreChunks());
				const checkResult = await this.client.waitForPacket([_1.ResponseCommandId.In_FirmwareCheckResult], true, 5e3);
				if (!_1.PacketParser.parseFirmwareCheckResultResponse(checkResult)) throw new Error("Firmware check error (maybe CRC does not match)");
				await this.send(packet_generator_1.PacketGenerator.firmwareCommit());
				const firmwareResult = await this.client.waitForPacket([_1.ResponseCommandId.In_FirmwareResult], true, 5e3);
				if (!_1.PacketParser.parseFirmwareResultResponse(firmwareResult)) throw new Error("Firmware error");
			}
			async getPrintStatus(tries = 1) {
				const packet = await this.sendRepeatUntilSuccess(packet_generator_1.PacketGenerator.printStatus(), tries ?? 1);
				const status = _1.PacketParser.parsePrintStatusResponse(packet);
				if (status.error !== 0) throw new dto_1.PrintError(`Print error ${status.error} (${_1.ResponseCommandId[packet.command]} packet flag)`, status.error);
				return status;
			}
			async sendConnect() {
				const packet = await this.send(packet_generator_1.PacketGenerator.connect());
				return _1.PacketParser.parseConnectResponse(packet);
			}
			async getPrinterStatusData() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterStatusData());
				return _1.PacketParser.parsePrinterStatusDataResponse(packet);
			}
			async connectNegotiate() {
				const result = {
					protocolVersion: 0,
					supportColor: false,
					connectResult: _1.ConnectResult.Disconnect
				};
				result.connectResult = await this.sendConnect();
				if (result.connectResult === _1.ConnectResult.ConnectedNew) result.protocolVersion = 1;
				else if (result.connectResult === _1.ConnectResult.ConnectedV3) {
					const statusData = await this.getPrinterStatusData();
					result.protocolVersion = statusData.protocolVersion;
					result.supportColor = statusData.supportColor;
				}
				return result;
			}
			async getPrinterModel() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.PrinterModelId));
				return _1.PacketParser.parsePrinterInfoModelIdResponse(packet);
			}
			async rfidInfo() {
				const packet = await this.send(packet_generator_1.PacketGenerator.rfidInfo(), 5500);
				return _1.PacketParser.parseRfidInfoResponse(packet);
			}
			async rfidInfo2() {
				const packet = await this.send(packet_generator_1.PacketGenerator.rfidInfo2(), 5500);
				return _1.PacketParser.parseRfidInfoResponse(packet);
			}
			async heartbeatPrinterInfo() {
				const packet = await this.send(packet_generator_1.PacketGenerator.heartbeat(_1.HeartbeatType.PrinterInfo));
				return _1.PacketParser.parseHeartbeatPrinterInfoResponse(packet);
			}
			async heartbeat() {
				const printerInfo = this.client.getPrinterInfo();
				let heartbeatType = _1.HeartbeatType.Advanced1;
				if (printerInfo.protocolVersion !== void 0 && printerInfo.protocolVersion >= 3) heartbeatType = _1.HeartbeatType.Advanced2;
				const packet = await this.send(packet_generator_1.PacketGenerator.heartbeat(heartbeatType), 500);
				if (packet.command === _1.ResponseCommandId.In_HeartbeatAdvanced1) {
					const printerInfo = this.client.getPrinterInfo();
					return _1.PacketParser.parseHeartbeatAdvanced1Response(packet, printerInfo.modelId);
				}
				if (packet.command === _1.ResponseCommandId.In_HeartbeatAdvanced2) return _1.PacketParser.parseHeartbeatAdvanced2Response(packet);
				throw new Error("Unsupported heartbeat response");
			}
			async getBatteryChargeLevel() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.BatteryChargeLevel));
				return _1.PacketParser.parseBatteryChargeLevelResponse(packet);
			}
			async getAutoShutDownTime() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.AutoShutdownTime));
				return _1.PacketParser.parseAutoShutdownTimeResponse(packet);
			}
			async getSoftwareVersion() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.SoftWareVersion));
				return _1.PacketParser.parsePrinterVersionResponse(packet);
			}
			async getHardwareVersion() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.HardWareVersion));
				return _1.PacketParser.parsePrinterVersionResponse(packet);
			}
			async setAutoShutDownTime(time) {
				await this.send(packet_generator_1.PacketGenerator.setAutoShutDownTime(time));
			}
			async getLabelType() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.LabelType));
				return _1.PacketParser.parseLabelTypeResponse(packet);
			}
			async getPrinterSerialNumber() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.SerialNumber));
				return _1.PacketParser.parsePrinterSerialNumberResponse(packet);
			}
			async getPrinterBluetoothMacAddress() {
				const packet = await this.send(packet_generator_1.PacketGenerator.getPrinterInfo(_1.PrinterInfoType.BluetoothAddress));
				return _1.PacketParser.parsePrinterBluetoothMacAddressResponse(packet);
			}
			async isSoundEnabled(soundType) {
				const packet = await this.send(packet_generator_1.PacketGenerator.getSoundSettings(soundType));
				return _1.PacketParser.parseIsSoundEnabledResponse(packet);
			}
			async setSoundEnabled(soundType, value) {
				await this.send(packet_generator_1.PacketGenerator.setSoundSettings(soundType, value));
			}
			async printerReset() {
				await this.send(packet_generator_1.PacketGenerator.printerReset());
			}
			async pageStart() {
				const response = await this.send(packet_generator_1.PacketGenerator.pageStart());
				return _1.PacketParser.parseBooleanResponse(response);
			}
			async pageEnd() {
				const response = await this.send(packet_generator_1.PacketGenerator.pageEnd());
				return _1.PacketParser.parseBooleanResponse(response);
			}
			async printEnd() {
				this.cancelStatusPoll();
				const response = await this.send(packet_generator_1.PacketGenerator.printEnd());
				return _1.PacketParser.parseBooleanResponse(response);
			}
			async labelPositioningCalibration(value) {
				const response = await this.send(packet_generator_1.PacketGenerator.labelPositioningCalibration(value));
				return _1.PacketParser.parseBooleanResponse(response);
			}
			async setPrinterTime(value = new Date()) {
				await this.send(packet_generator_1.PacketGenerator.setPrinterTime(value));
			}
			async getPaperInfo() {
				const response = await this.send(packet_generator_1.PacketGenerator.getPaperInfo());
				let totalHeightIncludesGap = false;
				const modelId = this.client.getPrinterInfo().modelId;
				if (modelId !== void 0 && [785].includes(modelId)) totalHeightIncludesGap = true;
				return _1.PacketParser.parsePaperInfoResponse(response, totalHeightIncludesGap);
			}
			async gePrinterCapabilities() {
				const response = await this.send(packet_generator_1.PacketGenerator.getPrinterCapabilities());
				return _1.PacketParser.parsePrinterCapabilities(response);
			}
		};
		exports.NiimbotProtocol = NiimbotProtocol;
	}));
	var require_data_reader = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.SequentialDataReader = void 0;
		var utils_1 = require_utils();
		var SequentialDataReader = class {
			constructor(bytes) {
				this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
				this.offset = 0;
			}
			canRead(count) {
				return this.offset + count <= this.view.byteLength;
			}
			willRead(count) {
				if (!this.canRead(count)) throw new Error("Tried to read too much data");
			}
			skip(len) {
				this.willRead(len);
				this.offset += len;
			}
			readBytes(len) {
				this.willRead(len);
				const part = new Uint8Array(this.view.buffer, this.view.byteOffset + this.offset, len).slice();
				this.offset += len;
				return part;
			}
			readVBytes() {
				return this.readBytes(this.readI8());
			}
			readVString() {
				return utils_1.Utils.u8ArrayToString(this.readVBytes());
			}
			readI8() {
				this.willRead(1);
				return this.view.getInt8(this.offset++);
			}
			readU8() {
				this.willRead(1);
				return this.view.getUint8(this.offset++);
			}
			readI16() {
				this.willRead(2);
				const result = this.view.getInt16(this.offset, false);
				this.offset += 2;
				return result;
			}
			readU16() {
				this.willRead(2);
				const result = this.view.getUint16(this.offset, false);
				this.offset += 2;
				return result;
			}
			readI32() {
				this.willRead(4);
				const result = this.view.getInt32(this.offset, false);
				this.offset += 4;
				return result;
			}
			readU32() {
				this.willRead(4);
				const result = this.view.getUint32(this.offset, false);
				this.offset += 4;
				return result;
			}
			readBool() {
				return this.readU8() !== 0;
			}
			end() {
				if (this.offset !== this.view.byteLength) throw new Error("Extra data left");
			}
		};
		exports.SequentialDataReader = SequentialDataReader;
	}));
	var require_packets = __commonJSMin(((exports, module, this$3) => {
		var __createBinding = this$3 && this$3.__createBinding || (Object.create ? (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			var desc = Object.getOwnPropertyDescriptor(m, k);
			if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
				enumerable: true,
				get: function() {
					return m[k];
				}
			};
			Object.defineProperty(o, k2, desc);
		}) : (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			o[k2] = m[k];
		}));
		var __exportStar = this$3 && this$3.__exportStar || function(m, exports) {
			for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
		};
		Object.defineProperty(exports, "__esModule", { value: true });
		__exportStar(require_packet(), exports);
		__exportStar(require_commands(), exports);
		__exportStar(require_enumerations(), exports);
		__exportStar(require_packet_generator(), exports);
		__exportStar(require_packet_parser(), exports);
		__exportStar(require_protocol(), exports);
		__exportStar(require_data_reader(), exports);
		__exportStar(require_dto(), exports);
	}));
	var require_abstract_client = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.NiimbotAbstractClient = exports.createPrinterInfo = exports.NIIMBOT_CLIENT_DEFAULTS = void 0;
		var eventemitter3_1 = require_eventemitter3();
		var async_mutex_1 = require_lib();
		var packets_1 = require_packets();
		var printer_models_1 = require_printer_models();
		var events_1 = require_events();
		var print_tasks_1 = require_print_tasks();
		var utils_1 = require_utils();
		var dto_1 = require_dto();
		exports.NIIMBOT_CLIENT_DEFAULTS = {
			packetIntervalMs: 10,
			heartbeatIntervalMs: 2e3
		};
		var createPrinterInfo = () => {
			return { settings: {
				connectionSound: false,
				powerSound: false,
				autoShutdownTime: packets_1.AutoShutdownTime.ShutdownTime1
			} };
		};
		exports.createPrinterInfo = createPrinterInfo;
		var NiimbotAbstractClient = class NiimbotAbstractClient extends eventemitter3_1.EventEmitter {
			constructor() {
				super();
				this.printerInfo = (0, exports.createPrinterInfo)();
				this.rfidInfo = {};
				this.heartbeatData = {};
				this.heartbeatFails = 0;
				this.heartbeatIntervalMs = exports.NIIMBOT_CLIENT_DEFAULTS.heartbeatIntervalMs;
				this.heartbeatAutoStart = true;
				this.heartbeatMaxFails = 5;
				this.skipNextHeartbeatRfidCheck = false;
				this.mutex = new async_mutex_1.Mutex();
				this.debug = false;
				this.packetBuf = new Uint8Array();
				this.fetchRfidOnPrintEnd = true;
				this.pendingPackets = [];
				this.packetWaitListeners = [];
				this.packetIntervalMs = exports.NIIMBOT_CLIENT_DEFAULTS.packetIntervalMs;
				this.protocol = new packets_1.NiimbotProtocol(this);
				this.on("connect", () => {
					if (this.heartbeatAutoStart) this.startHeartbeat();
				});
				this.on("disconnect", () => {
					this.stopHeartbeat();
					this.packetBuf = new Uint8Array();
					this.pendingPackets = [];
					this.interruptPacketWaitListeners();
					this.printerInfo = (0, exports.createPrinterInfo)();
					this.rfidInfo = {};
					this.heartbeatData = {};
				});
				this.on("printend", () => {
					if (this.fetchRfidOnPrintEnd) this.fetchRfidInfo();
				});
			}
			setHeartbeatAutoStart(value) {
				this.heartbeatAutoStart = value;
			}
			getHeartbeatAutoStart() {
				return this.heartbeatAutoStart;
			}
			pushPendingPacket(packet) {
				this.pendingPackets.push(packet);
				if (this.pendingPackets.length > NiimbotAbstractClient.pendingPacketsCapacity) this.pendingPackets.shift();
			}
			takePendingPacket(ids) {
				for (let i = this.pendingPackets.length - 1; i >= 0; i--) {
					const packet = this.pendingPackets[i];
					if (ids.length === 0 || ids.includes(packet.command)) {
						this.pendingPackets.splice(i, 1);
						return packet;
					}
				}
			}
			removePendingPacket(packet) {
				const index = this.pendingPackets.indexOf(packet);
				if (index >= 0) this.pendingPackets.splice(index, 1);
			}
			interruptPacketWaitListeners() {
				const listeners = this.packetWaitListeners;
				this.packetWaitListeners = [];
				listeners.forEach((listener) => listener(new dto_1.ConnectionClosedError()));
			}
			async sendPacketWaitResponse(packet, timeoutMs = 1e3) {
				return this.mutex.runExclusive(async () => {
					const waitPromise = packet.oneWay ? void 0 : this.waitForPacket(packet.validResponseIds, true, timeoutMs);
					waitPromise?.catch(() => {});
					await this.sendPacket(packet, true);
					return await waitPromise ?? new packets_1.NiimbotPacket(packets_1.ResponseCommandId.In_Invalid, []);
				});
			}
			async waitForPacket(ids = [], catchErrorPackets = true, timeoutMs = 1e3) {
				const errorIds = new Set([packets_1.ResponseCommandId.In_PrintError, packets_1.ResponseCommandId.In_NotSupported]);
				const accept = (pkt, resolve, reject) => {
					const cmd = pkt.command;
					if (cmd === packets_1.ResponseCommandId.In_PrintError) {
						utils_1.Validators.arrayLengthEquals(pkt.data, 1);
						const errorName = packets_1.PrinterErrorCode[pkt.data[0]] ?? "unknown";
						reject(new dto_1.PrintError(`Print error ${pkt.data[0]}: ${errorName}`, pkt.data[0]));
					} else if (cmd === packets_1.ResponseCommandId.In_NotSupported) reject(new dto_1.PrintError("Feature not supported", 0));
					else resolve(pkt);
				};
				const matches = (pkt) => {
					const cmd = pkt.command;
					return ids.length === 0 || ids.includes(cmd) || catchErrorPackets && errorIds.has(cmd);
				};
				if (ids.length > 0) {
					const buffered = this.takePendingPacket(ids);
					if (buffered !== void 0) return new Promise((resolve, reject) => accept(buffered, resolve, reject));
				}
				return new Promise((resolve, reject) => {
					let timeout = void 0;
					let closeListener = void 0;
					const finish = (handler) => {
						clearTimeout(timeout);
						this.off("packetreceived", listener);
						this.packetWaitListeners = this.packetWaitListeners.filter((l) => l !== closeListener);
						handler();
					};
					const listener = (evt) => {
						if (!matches(evt.packet)) return;
						finish(() => {
							this.removePendingPacket(evt.packet);
							accept(evt.packet, resolve, reject);
						});
					};
					timeout = setTimeout(() => {
						finish(() => reject(new Error(`Timeout waiting response (waited for ${utils_1.Utils.bufToHex(ids, ", ")})`)));
					}, timeoutMs ?? 1e3);
					closeListener = (error) => {
						finish(() => reject(error));
					};
					this.on("packetreceived", listener);
					this.packetWaitListeners.push(closeListener);
				});
			}
			processRawPacket(data) {
				if (data.byteLength === 0) return;
				if (data instanceof DataView) data = new Uint8Array(data.buffer);
				this.packetBuf = utils_1.Utils.u8ArrayAppend(this.packetBuf, data);
				if (this.packetBuf.length > 1 && !utils_1.Utils.hasSubarrayAtPos(this.packetBuf, packets_1.NiimbotPacket.HEAD, 0)) {
					console.warn("Dropping invalid buffer", utils_1.Utils.bufToHex(this.packetBuf));
					this.packetBuf = new Uint8Array();
				}
				try {
					const packets = packets_1.PacketParser.parsePacketBundle(this.packetBuf);
					if (packets.length > 0) {
						this.emit("rawpacketreceived", new events_1.RawPacketReceivedEvent(this.packetBuf));
						packets.forEach((p) => {
							this.pushPendingPacket(p);
							this.emit("packetreceived", new events_1.PacketReceivedEvent(p));
						});
						this.packetBuf = new Uint8Array();
					}
				} catch (_e) {
					if (this.debug) console.info(`Incomplete packet, ignoring:${utils_1.Utils.bufToHex(this.packetBuf)}`, _e);
				}
			}
			async sendPacket(packet, force) {
				await this.sendRaw(packet.toBytes(), force);
				this.emit("packetsent", new events_1.PacketSentEvent(packet));
			}
			async connectNegotiate() {
				const result = await this.protocol.connectNegotiate();
				this.printerInfo.connectResult = result.connectResult;
				this.printerInfo.protocolVersion = result.protocolVersion;
				this.printerInfo.supportColor = result.supportColor;
			}
			async fetchPrinterInfo() {
				const safeGet = (promise, msg) => promise.catch((e) => {
					console.warn(`Unable to get ${msg} (${e})`);
				});
				this.printerInfo.modelId = await this.protocol.getPrinterModel();
				this.printerInfo.serial = await safeGet(this.protocol.getPrinterSerialNumber(), "serial number");
				this.printerInfo.mac = await safeGet(this.protocol.getPrinterBluetoothMacAddress(), "bluetooth address");
				this.printerInfo.batteryPercents = await safeGet(this.protocol.getBatteryChargeLevel(), "charge level");
				this.printerInfo.settings.autoShutdownTime = await safeGet(this.protocol.getAutoShutDownTime(), "auto shutdown time") ?? packets_1.AutoShutdownTime.ShutdownTime1;
				this.printerInfo.settings.connectionSound = await safeGet(this.protocol.isSoundEnabled(packets_1.SoundSettingsItemType.BluetoothConnectionSound), "sound value") ?? false;
				this.printerInfo.settings.powerSound = await safeGet(this.protocol.isSoundEnabled(packets_1.SoundSettingsItemType.PowerSound), "sound value") ?? false;
				try {
					const i = await this.protocol.heartbeatPrinterInfo();
					this.printerInfo.printheadWidth = i.printheadWidth;
					this.printerInfo.hardwareVersion = i.hardwareVersion;
					this.printerInfo.softwareVersion = i.softwareVersion;
					this.printerInfo.resolutionClass = i.resolutionClass;
				} catch (e) {
					console.warn(`Unable to get printhead width and some other info (${e})`);
					this.printerInfo.hardwareVersion = await safeGet(this.protocol.getHardwareVersion(), "hardware version");
					this.printerInfo.softwareVersion = await safeGet(this.protocol.getSoftwareVersion(), "software version");
				}
				if (this.printerInfo.protocolVersion !== void 0 && this.printerInfo.protocolVersion >= 4) this.printerInfo.capabilities = await safeGet(this.protocol.gePrinterCapabilities(), "printer capabilities");
				this.emit("printerinfofetched", new events_1.PrinterInfoFetchedEvent(this.printerInfo));
				return this.printerInfo;
			}
			async fetchRfidInfo() {
				const info = {};
				try {
					info.labelRfidInfo = await this.protocol.rfidInfo();
				} catch (e) {
					console.warn("Unable to fetch RFID info", e);
				}
				try {
					info.paperInfo = await this.protocol.getPaperInfo();
				} catch (e) {}
				try {
					info.ribbonRfidInfo = await this.protocol.rfidInfo2();
				} catch (e) {}
				this.rfidInfo = info;
				this.emit("rfidinfofetched", new events_1.RfidInfoFetchedEvent(info));
				return info;
			}
			async negotiateAndGetPrinterInfo(cleanup) {
				try {
					await this.connectNegotiate();
				} catch (e) {
					if (cleanup) cleanup();
					throw new Error(`Unable to perform initial negotiate: ${e}`);
				}
				try {
					await this.fetchPrinterInfo();
				} catch (e) {
					if (cleanup) cleanup();
					throw new Error(`Unable to fetch printer info: ${e}`);
				}
				await this.fetchRfidInfo();
				this.skipNextHeartbeatRfidCheck = true;
			}
			async fetchHeartbeatData() {
				try {
					const data = await this.protocol.heartbeat();
					this.heartbeatFails = 0;
					this.heartbeatReceived(data);
					this.emit("heartbeat", new events_1.HeartbeatEvent(data));
					this.heartbeatData = data;
					return data;
				} catch (e) {
					if (e instanceof dto_1.ConnectionClosedError) return;
					console.error(e);
					this.heartbeatFails++;
					this.emit("heartbeatfailed", new events_1.HeartbeatFailedEvent(this.heartbeatFails));
					if (this.heartbeatFails > 0 && this.heartbeatFails >= this.heartbeatMaxFails) await this.disconnect();
				}
			}
			async setSoundEnabled(soundType, value) {
				await this.protocol.setSoundEnabled(soundType, value);
				if (soundType === packets_1.SoundSettingsItemType.BluetoothConnectionSound) this.printerInfo.settings.connectionSound = value;
				if (soundType === packets_1.SoundSettingsItemType.PowerSound) this.printerInfo.settings.powerSound = value;
				this.emit("printerinfofetched", new events_1.PrinterInfoFetchedEvent(this.printerInfo));
			}
			async setAutoShutdownTime(value) {
				await this.protocol.setAutoShutDownTime(value);
				this.printerInfo.settings.autoShutdownTime = value;
				this.emit("printerinfofetched", new events_1.PrinterInfoFetchedEvent(this.printerInfo));
			}
			getPrinterInfo() {
				return this.printerInfo;
			}
			getRfidInfo() {
				return this.rfidInfo;
			}
			getHeartbeatData() {
				return this.heartbeatData;
			}
			setHeartbeatInterval(intervalMs) {
				this.heartbeatIntervalMs = intervalMs;
			}
			getHeartbeatInterval() {
				return this.heartbeatIntervalMs;
			}
			startHeartbeat() {
				this.heartbeatFails = 0;
				this.stopHeartbeat();
				this.heartbeatTimer = setInterval(() => void this.fetchHeartbeatData(), this.heartbeatIntervalMs);
			}
			heartbeatReceived(data) {
				if (data.batteryPercents) this.printerInfo.batteryPercents = data.batteryPercents;
				if (this.skipNextHeartbeatRfidCheck) this.skipNextHeartbeatRfidCheck = false;
				else {
					const paperRfidChanged = this.heartbeatData?.paperRfidSuccess !== data?.paperRfidSuccess;
					const ribbonRfidChanged = this.heartbeatData?.ribbonRfidSuccess !== data?.ribbonRfidSuccess;
					if (this.heartbeatData?.lidClosed !== data?.lidClosed || paperRfidChanged || ribbonRfidChanged) this.fetchRfidInfo();
				}
			}
			stopHeartbeat() {
				clearInterval(this.heartbeatTimer);
				this.heartbeatTimer = void 0;
			}
			async waitPacketExchangesFinish(timeoutMs = 1e3) {
				const start = Date.now();
				while (this.mutex.isLocked() && Date.now() - start < timeoutMs) await utils_1.Utils.sleep(1);
			}
			isHeartbeatStarted() {
				return this.heartbeatTimer === void 0;
			}
			getModelMetadata() {
				if (this.printerInfo.modelId === void 0) return;
				return (0, printer_models_1.getPrinterMetaById)(this.printerInfo.modelId);
			}
			getPrintTaskType() {
				const meta = this.getModelMetadata();
				if (meta === void 0) return;
				return (0, print_tasks_1.findPrintTask)(meta.model, this.getPrinterInfo().protocolVersion);
			}
			setPacketInterval(milliseconds) {
				this.packetIntervalMs = milliseconds;
			}
			getPacketInterval() {
				return this.packetIntervalMs;
			}
			setDebug(value) {
				this.debug = value;
			}
			getDebug() {
				return this.debug;
			}
			setHeartbeatMaxFails(value) {
				this.heartbeatMaxFails = value;
			}
			getHeartbeatMaxFails() {
				return this.heartbeatMaxFails;
			}
			isFetchRfidOnPrintEnd() {
				return this.fetchRfidOnPrintEnd;
			}
			setFetchRfidOnPrintEnd(value) {
				this.fetchRfidOnPrintEnd = value;
			}
			static isAvailable() {
				return false;
			}
		};
		exports.NiimbotAbstractClient = NiimbotAbstractClient;
		NiimbotAbstractClient.pendingPacketsCapacity = 32;
	}));
	var require_bluetooth_impl = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.NiimbotBluetoothClient = exports.BleDefaultConfiguration = void 0;
		var events_1 = require_events();
		var _1 = require_client();
		var packets_1 = require_packets();
		var utils_1 = require_utils();
		var printer_models_1 = require_printer_models();
		var getAllModelFirstLetters = () => [...new Set(printer_models_1.modelsLibrary.map((m) => m.model[0]))];
		var BleDefaultConfiguration = class {};
		exports.BleDefaultConfiguration = BleDefaultConfiguration;
		BleDefaultConfiguration.SERVICES = ["e7810a71-73ae-499d-8c15-faa9aef0c3f2"];
		BleDefaultConfiguration.NAME_FILTERS = [...getAllModelFirstLetters().map((l) => ({ namePrefix: l }))];
		var NiimbotBluetoothClient = class extends _1.NiimbotAbstractClient {
			constructor() {
				super(...arguments);
				this.gattServer = void 0;
				this.channel = void 0;
				this.serviceUuidFilter = BleDefaultConfiguration.SERVICES;
			}
			getServiceUuidFilter() {
				return this.serviceUuidFilter;
			}
			setServiceUuidFilter(ids) {
				this.serviceUuidFilter = ids;
			}
			async connect(options) {
				await this.disconnect();
				let device;
				if (options?.authorizedDevice !== void 0) device = options?.authorizedDevice;
				else {
					const options = { filters: [...BleDefaultConfiguration.NAME_FILTERS, { services: this.serviceUuidFilter ?? BleDefaultConfiguration.SERVICES }] };
					device = await navigator.bluetooth.requestDevice(options);
				}
				if (device.gatt === void 0) throw new Error("Device has no Bluetooth Generic Attribute Profile");
				const { gattServer, channel } = await this.connectGatt(device.gatt);
				const disconnectListener = () => {
					this.gattServer = void 0;
					this.channel = void 0;
					this.emit("disconnect", new events_1.DisconnectEvent());
					device.removeEventListener("gattserverdisconnected", disconnectListener);
				};
				device.addEventListener("gattserverdisconnected", disconnectListener);
				if (channel === void 0) {
					gattServer.disconnect();
					throw new Error("Suitable device characteristic not found");
				}
				console.log(`Found suitable characteristic ${channel.uuid}`);
				channel.addEventListener("characteristicvaluechanged", (event) => {
					const target = event.target;
					this.processRawPacket(target.value);
				});
				await channel.startNotifications();
				this.gattServer = gattServer;
				this.channel = channel;
				await this.negotiateAndGetPrinterInfo(() => this.disconnect());
				const result = {
					deviceName: device.name,
					result: this.printerInfo.connectResult ?? packets_1.ConnectResult.FirmwareErrors
				};
				this.emit("connect", new events_1.ConnectEvent(result));
				return result;
			}
			async connectGatt(gatt, attempts = 3, retryDelayMs = 500) {
				for (let attempt = 1;; attempt++) try {
					const gattServer = await gatt.connect();
					return {
						gattServer,
						channel: await this.findSuitableBluetoothCharacteristic(gattServer)
					};
				} catch (e) {
					if (attempt >= attempts || !(e instanceof DOMException && e.name === "NetworkError")) throw e;
					console.warn(`GATT connection failed (attempt ${attempt}/${attempts}), retrying`, e);
					gatt.disconnect();
					await utils_1.Utils.sleep(retryDelayMs);
				}
			}
			async findSuitableBluetoothCharacteristic(gattServer) {
				const services = await gattServer.getPrimaryServices();
				for (const service of services) {
					if (service.uuid.length < 5) continue;
					const characteristics = await service.getCharacteristics();
					for (const c of characteristics) if (c.properties.notify && c.properties.writeWithoutResponse) return c;
				}
			}
			isConnected() {
				return this.gattServer !== void 0 && this.channel !== void 0;
			}
			async disconnect() {
				this.stopHeartbeat();
				await this.waitPacketExchangesFinish();
				this.gattServer?.disconnect();
				this.gattServer = void 0;
				this.channel = void 0;
			}
			async sendRaw(data, force) {
				const send = async () => {
					if (this.channel === void 0) throw new Error("Channel is closed");
					await utils_1.Utils.sleep(this.packetIntervalMs);
					await this.channel.writeValueWithoutResponse(data.buffer);
					this.emit("rawpacketsent", new events_1.RawPacketSentEvent(data));
				};
				if (force) await send();
				else await this.mutex.runExclusive(send);
			}
			getType() {
				return "bluetooth";
			}
			static isAvailable() {
				return typeof navigator.bluetooth?.requestDevice !== "undefined";
			}
		};
		exports.NiimbotBluetoothClient = NiimbotBluetoothClient;
	}));
	var require_serial_impl = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.NiimbotSerialClient = void 0;
		var events_1 = require_events();
		var _1 = require_client();
		var packets_1 = require_packets();
		var utils_1 = require_utils();
		var NiimbotSerialClient = class extends _1.NiimbotAbstractClient {
			constructor() {
				super(...arguments);
				this.port = void 0;
				this.writer = void 0;
				this.reader = void 0;
			}
			async connect(options) {
				await this.disconnect();
				let _port;
				if (options?.authorizedPort !== void 0) _port = options?.authorizedPort;
				else _port = await navigator.serial.requestPort();
				_port.addEventListener("disconnect", () => {
					this.port = void 0;
					this.emit("disconnect", new events_1.DisconnectEvent());
				});
				await _port.open({ baudRate: 115200 });
				if (_port.readable === null) throw new Error("Port is not readable");
				if (_port.writable === null) throw new Error("Port is not writable");
				this.port = _port;
				const info = _port.getInfo();
				this.writer = _port.writable.getWriter();
				this.reader = _port.readable.getReader();
				setTimeout(() => {
					(async () => {
						await this.waitSerialData();
					})();
				}, 1);
				await this.negotiateAndGetPrinterInfo(() => this.disconnect());
				const result = {
					deviceName: `Serial (VID:${info.usbVendorId?.toString(16)} PID:${info.usbProductId?.toString(16)})`,
					result: this.printerInfo.connectResult ?? packets_1.ConnectResult.FirmwareErrors
				};
				this.emit("connect", new events_1.ConnectEvent(result));
				return result;
			}
			async waitSerialData() {
				while (true) try {
					const result = await this.reader.read();
					if (result.value) {
						if (this.debug) console.info(`<< serial chunk ${utils_1.Utils.bufToHex(result.value)}`);
						this.processRawPacket(result.value);
					}
					if (result.done) {
						console.log("done");
						break;
					}
				} catch (_e) {
					break;
				}
			}
			async disconnect() {
				this.stopHeartbeat();
				await this.waitPacketExchangesFinish();
				if (this.writer !== void 0) this.writer.releaseLock();
				if (this.reader !== void 0) this.reader.releaseLock();
				if (this.port !== void 0) {
					await this.port.close();
					this.emit("disconnect", new events_1.DisconnectEvent());
				}
				this.port = void 0;
				this.writer = void 0;
			}
			isConnected() {
				return this.port !== void 0 && this.writer !== void 0 && this.reader !== void 0;
			}
			async sendRaw(data, force) {
				const send = async () => {
					if (!this.isConnected()) throw new Error("Port is not readable/writable");
					await utils_1.Utils.sleep(this.packetIntervalMs);
					await this.writer.write(data);
					this.emit("rawpacketsent", new events_1.RawPacketSentEvent(data));
				};
				if (force) await send();
				else await this.mutex.runExclusive(send);
			}
			getType() {
				return "serial";
			}
			static isAvailable() {
				return typeof navigator.serial?.requestPort !== "undefined";
			}
		};
		exports.NiimbotSerialClient = NiimbotSerialClient;
	}));
	var require_virtual_impl = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.NiimbotVirtualClient = void 0;
		var events_1 = require_events();
		var _1 = require_client();
		var packets_1 = require_packets();
		var utils_1 = require_utils();
		var NiimbotVirtualClient = class extends _1.NiimbotAbstractClient {
			constructor() {
				super();
				this.connected = false;
				this.notSupportedPacket = utils_1.Utils.hexToBuf("55 55 00 01 01 00 aa aa");
				this.virtualDump = [];
				this.setHeartbeatAutoStart(false);
			}
			loadHexDump(hex) {
				this.virtualDump = [];
				let request;
				const lineRegexp = /^\s*(>>|<<)\s*(.+?)\s*$/;
				const parenthesesRegexp = /\(.*?\)/g;
				for (const line of hex.split(/\r?\n/)) {
					const match = lineRegexp.exec(line);
					if (!match) continue;
					const [, direction, value] = match;
					const cleanValue = value.replace(parenthesesRegexp, "").replace(/\s+/g, "");
					if (direction === ">>") {
						if (request) throw new Error("Missing response for request");
						const isPrefix = cleanValue.endsWith("*");
						const hexStr = isPrefix ? cleanValue.slice(0, -1) : cleanValue;
						request = {
							packet: utils_1.Utils.hexToBuf(hexStr),
							isPrefix
						};
					} else {
						if (!request) throw new Error("Unexpected response without request");
						const response = cleanValue.toUpperCase() === "NA" ? void 0 : utils_1.Utils.hexToBuf(cleanValue);
						this.virtualDump.push({
							request: request.packet,
							response,
							isPrefix: request.isPrefix
						});
						request = void 0;
					}
				}
				if (request) throw new Error("Missing response for request");
			}
			virtualSend(data) {
				const requestHex = utils_1.Utils.bufToHex(data, "").toLowerCase();
				const entry = this.virtualDump.find(({ request, isPrefix }) => {
					const entryHex = utils_1.Utils.bufToHex(request, "").toLowerCase();
					return isPrefix ? requestHex.startsWith(entryHex) : requestHex === entryHex;
				});
				if (!entry) {
					setTimeout(() => this.processRawPacket(this.notSupportedPacket), 1);
					return;
				}
				if (entry.response) setTimeout(() => this.processRawPacket(entry.response), 1);
			}
			async connect() {
				this.connected = true;
				await this.negotiateAndGetPrinterInfo(() => this.connected = false);
				const result = {
					deviceName: "Virtual",
					result: this.printerInfo.connectResult ?? packets_1.ConnectResult.FirmwareErrors
				};
				this.emit("connect", new events_1.ConnectEvent(result));
				return result;
			}
			async disconnect() {
				this.stopHeartbeat();
				await this.waitPacketExchangesFinish();
				if (this.connected) {
					this.connected = false;
					this.emit("disconnect", new events_1.DisconnectEvent());
				}
			}
			isConnected() {
				return this.connected;
			}
			async sendRaw(data, force) {
				const send = async () => {
					if (!this.isConnected()) throw new Error("Port is not readable/writable");
					await utils_1.Utils.sleep(this.packetIntervalMs);
					this.virtualSend(data);
					this.emit("rawpacketsent", new events_1.RawPacketSentEvent(data));
				};
				if (force) await send();
				else await this.mutex.runExclusive(send);
			}
			getType() {
				return "virtual";
			}
			static isAvailable() {
				return true;
			}
		};
		exports.NiimbotVirtualClient = NiimbotVirtualClient;
	}));
	var require_client = __commonJSMin(((exports) => {
		Object.defineProperty(exports, "__esModule", { value: true });
		exports.NiimbotVirtualClient = exports.NiimbotSerialClient = exports.NiimbotBluetoothClient = exports.createPrinterInfo = exports.NIIMBOT_CLIENT_DEFAULTS = exports.NiimbotAbstractClient = void 0;
		var abstract_client_1 = require_abstract_client();
		Object.defineProperty(exports, "NiimbotAbstractClient", {
			enumerable: true,
			get: function() {
				return abstract_client_1.NiimbotAbstractClient;
			}
		});
		Object.defineProperty(exports, "NIIMBOT_CLIENT_DEFAULTS", {
			enumerable: true,
			get: function() {
				return abstract_client_1.NIIMBOT_CLIENT_DEFAULTS;
			}
		});
		Object.defineProperty(exports, "createPrinterInfo", {
			enumerable: true,
			get: function() {
				return abstract_client_1.createPrinterInfo;
			}
		});
		var bluetooth_impl_1 = require_bluetooth_impl();
		Object.defineProperty(exports, "NiimbotBluetoothClient", {
			enumerable: true,
			get: function() {
				return bluetooth_impl_1.NiimbotBluetoothClient;
			}
		});
		var serial_impl_1 = require_serial_impl();
		Object.defineProperty(exports, "NiimbotSerialClient", {
			enumerable: true,
			get: function() {
				return serial_impl_1.NiimbotSerialClient;
			}
		});
		var virtual_impl_1 = require_virtual_impl();
		Object.defineProperty(exports, "NiimbotVirtualClient", {
			enumerable: true,
			get: function() {
				return virtual_impl_1.NiimbotVirtualClient;
			}
		});
	}));
	var require_cjs = __commonJSMin(((exports, module, this$2) => {
		var __createBinding = this$2 && this$2.__createBinding || (Object.create ? (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			var desc = Object.getOwnPropertyDescriptor(m, k);
			if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
				enumerable: true,
				get: function() {
					return m[k];
				}
			};
			Object.defineProperty(o, k2, desc);
		}) : (function(o, m, k, k2) {
			if (k2 === void 0) k2 = k;
			o[k2] = m[k];
		}));
		var __exportStar = this$2 && this$2.__exportStar || function(m, exports) {
			for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
		};
		Object.defineProperty(exports, "__esModule", { value: true });
		__exportStar(require_client(), exports);
		__exportStar(require_packets(), exports);
		__exportStar(require_events(), exports);
		__exportStar(require_utils(), exports);
		__exportStar(require_printer_models(), exports);
		__exportStar(require_print_tasks(), exports);
	}));
	var import_cjs = require_cjs();
	var FONT_SIZE_PRESETS_PX = Object.freeze([
		20,
		24,
		28,
		32,
		36,
		40,
		44,
		48,
		56,
		64,
		72
	]);
	var CONFIG_STORAGE_KEY = "gdg_niimbot_b1_config_v1";
	var DEFAULT_CONFIG = Object.freeze({
		transport: "serial",
		labelWidthMm: 50,
		labelHeightMm: 30,
		printDirection: "top",
		density: 3,
		labelType: import_cjs.LabelType.WithGaps,
		threshold: 160,
		defaultFontSize: "auto",
		autoPrint: true,
		dryRun: false,
		cooldownMs: 4e3
	});
	var VALID_LABEL_TYPES = new Set([
		import_cjs.LabelType.WithGaps,
		import_cjs.LabelType.Black,
		import_cjs.LabelType.Continuous,
		import_cjs.LabelType.Transparent
	]);
	function clampNumber(value, min, max, fallback) {
		const num = typeof value === "number" ? value : Number(value);
		if (!Number.isFinite(num)) return fallback;
		return Math.min(max, Math.max(min, num));
	}
	function clampInt(value, min, max, fallback) {
		return Math.round(clampNumber(value, min, max, fallback));
	}
	function sanitizeFontSizeOption(value, fallback = DEFAULT_CONFIG.defaultFontSize) {
		if (value === "auto") return "auto";
		if (value === void 0 || value === null || value === "") return fallback;
		const num = typeof value === "number" ? value : Number(value);
		if (!Number.isFinite(num)) return fallback;
		return Math.round(Math.min(96, Math.max(14, num)));
	}
	function sanitizeConfig(raw) {
		const src = raw ?? {};
		const transport = src.transport === "bluetooth" ? "bluetooth" : "serial";
		const printDirection = src.printDirection === "left" ? "left" : "top";
		const candidateLabelType = Number(src.labelType);
		const labelType = VALID_LABEL_TYPES.has(candidateLabelType) ? candidateLabelType : DEFAULT_CONFIG.labelType;
		return {
			transport,
			labelWidthMm: clampInt(src.labelWidthMm, 15, 100, DEFAULT_CONFIG.labelWidthMm),
			labelHeightMm: clampInt(src.labelHeightMm, 15, 100, DEFAULT_CONFIG.labelHeightMm),
			printDirection,
			density: clampInt(src.density, 1, 5, DEFAULT_CONFIG.density),
			labelType,
			threshold: clampInt(src.threshold, 32, 240, DEFAULT_CONFIG.threshold),
			defaultFontSize: sanitizeFontSizeOption(src.defaultFontSize, DEFAULT_CONFIG.defaultFontSize),
			autoPrint: typeof src.autoPrint === "boolean" ? src.autoPrint : DEFAULT_CONFIG.autoPrint,
			dryRun: typeof src.dryRun === "boolean" ? src.dryRun : DEFAULT_CONFIG.dryRun,
			cooldownMs: clampInt(src.cooldownMs, 500, 3e4, DEFAULT_CONFIG.cooldownMs)
		};
	}
	function createDefaultStorage() {
		const memoryFallback = new Map();
		return {
			getValue(key, defaultValue) {
				if (typeof GM_getValue === "function") try {
					return GM_getValue(key, defaultValue);
				} catch {}
				try {
					if (typeof localStorage !== "undefined") {
						const raw = localStorage.getItem(key);
						if (raw !== null) return JSON.parse(raw);
					}
				} catch {}
				return memoryFallback.has(key) ? memoryFallback.get(key) : defaultValue;
			},
			setValue(key, value) {
				memoryFallback.set(key, value);
				if (typeof GM_setValue === "function") try {
					GM_setValue(key, value);
					return;
				} catch {}
				try {
					if (typeof localStorage !== "undefined") localStorage.setItem(key, JSON.stringify(value));
				} catch {}
			}
		};
	}
	var ConfigManager = class {
		current;
		fontSizeOverride = null;
		storage;
		listeners = new Set();
		constructor(storage = createDefaultStorage()) {
			this.storage = storage;
			const saved = this.storage.getValue(CONFIG_STORAGE_KEY, null);
			this.current = sanitizeConfig(saved);
		}
		get() {
			return { ...this.current };
		}
		getEffectiveConfig() {
			if (this.fontSizeOverride === null) return { ...this.current };
			return {
				...this.current,
				defaultFontSize: this.fontSizeOverride
			};
		}
		getFontSizeOverride() {
			return this.fontSizeOverride;
		}
		hasFontSizeOverride() {
			return this.fontSizeOverride !== null && this.fontSizeOverride !== this.current.defaultFontSize;
		}
		setFontSizeOverride(override) {
			const normalized = override === null ? null : sanitizeFontSizeOption(override, this.current.defaultFontSize);
			const nextOverride = normalized === this.current.defaultFontSize ? null : normalized;
			if (this.fontSizeOverride === nextOverride) return;
			this.fontSizeOverride = nextOverride;
			this.notifyListeners();
		}
		resetFontSizeOverride() {
			this.setFontSizeOverride(null);
		}
		update(patch) {
			const defaultFontChanged = patch.defaultFontSize !== void 0 && sanitizeFontSizeOption(patch.defaultFontSize, this.current.defaultFontSize) !== this.current.defaultFontSize;
			this.current = sanitizeConfig({
				...this.current,
				...patch
			});
			this.storage.setValue(CONFIG_STORAGE_KEY, this.current);
			if (defaultFontChanged || this.fontSizeOverride === this.current.defaultFontSize) this.fontSizeOverride = null;
			this.notifyListeners();
			return this.get();
		}
		notifyListeners() {
			const snapshot = this.get();
			for (const listener of this.listeners) listener(snapshot);
		}
		subscribe(listener) {
			this.listeners.add(listener);
			return () => {
				this.listeners.delete(listener);
			};
		}
	};
	var MM_PER_INCH = 25.4;
	var SINGLE_LINE_KEEP_MIN_PX = 22;
	var LINE_HEIGHT_RATIO = 1.22;
	var MAX_AUTO_LINES = 4;
	var DEFAULT_FONT_FAMILY = "'Inter', 'Segoe UI', 'Roboto', 'Noto Sans', Arial, sans-serif";
	var SHARED_GRAPHEME_SEGMENTER = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
	function mmToPx(mm, dpi = 203) {
		return Math.max(8, Math.round(mm * dpi / MM_PER_INCH));
	}
	function computeLabelDimensionsPx(config, dpi = 203, maxPrintheadPx = 384) {
		const rawWidthPx = mmToPx(config.labelWidthMm, dpi);
		const rawHeightPx = mmToPx(config.labelHeightMm, dpi);
		if (config.printDirection === "left") {
			const heightPx = Math.min(maxPrintheadPx, rawHeightPx);
			const widthPx = rawWidthPx;
			return {
				widthPx,
				heightPx,
				printheadColsPx: heightPx,
				feedRowsPx: widthPx,
				widthMm: config.labelWidthMm,
				heightMm: config.labelHeightMm,
				printDirection: config.printDirection
			};
		}
		const widthPx = Math.min(maxPrintheadPx, rawWidthPx);
		const heightPx = rawHeightPx;
		return {
			widthPx,
			heightPx,
			printheadColsPx: widthPx,
			feedRowsPx: heightPx,
			widthMm: config.labelWidthMm,
			heightMm: config.labelHeightMm,
			printDirection: config.printDirection
		};
	}
	function normalizeBadgeText(text) {
		if (!text) return "";
		return text.normalize("NFC").replace(/\s+/g, " ").trim();
	}
	function resolveAttendeeNameSegments(attendee) {
		const first = normalizeBadgeText(attendee.firstName);
		const last = normalizeBadgeText(attendee.lastName);
		if (first && last) return [first, last];
		if (first) return [first];
		if (last) return [last];
		const email = normalizeBadgeText(attendee.email);
		if (email) return [email];
		return [`#${attendee.id}`];
	}
	function splitGraphemes(text) {
		if (SHARED_GRAPHEME_SEGMENTER) return Array.from(SHARED_GRAPHEME_SEGMENTER.segment(text), (s) => s.segment);
		return Array.from(text);
	}
	function tokenizeForWrap(segment) {
		const words = segment.split(" ").filter(Boolean);
		const tokens = [];
		for (let wIdx = 0; wIdx < words.length; wIdx++) {
			const parts = words[wIdx].split(/(?<=-)/).filter(Boolean);
			for (let pIdx = 0; pIdx < parts.length; pIdx++) tokens.push({
				text: parts[pIdx],
				joinWithSpace: pIdx === 0 && wIdx > 0
			});
		}
		return tokens;
	}
	function breakLongTokenByGraphemes(token, maxWidthPx, measureWidth) {
		const graphemes = splitGraphemes(token);
		const chunks = [];
		let current = "";
		for (const g of graphemes) {
			const next = current + g;
			if (current.length > 0 && measureWidth(next) > maxWidthPx) {
				chunks.push(current);
				current = g;
			} else current = next;
		}
		if (current) chunks.push(current);
		return chunks;
	}
	function wrapSegment(segment, maxWidthPx, measureWidth, allowHardGraphemeBreak) {
		if (measureWidth(segment) <= maxWidthPx) return [segment];
		const tokens = tokenizeForWrap(segment);
		const lines = [];
		let currentLine = "";
		for (const token of tokens) {
			if (measureWidth(token.text) > maxWidthPx) {
				if (!allowHardGraphemeBreak) return null;
				if (currentLine) {
					lines.push(currentLine);
					currentLine = "";
				}
				const broken = breakLongTokenByGraphemes(token.text, maxWidthPx, measureWidth);
				for (let i = 0; i < broken.length - 1; i++) lines.push(broken[i]);
				currentLine = broken[broken.length - 1] ?? "";
				continue;
			}
			if (!currentLine) {
				currentLine = token.text;
				continue;
			}
			const candidate = `${currentLine}${token.joinWithSpace ? " " : ""}${token.text}`;
			if (measureWidth(candidate) <= maxWidthPx) currentLine = candidate;
			else {
				lines.push(currentLine);
				currentLine = token.text;
			}
		}
		if (currentLine) lines.push(currentLine);
		return lines;
	}
	function truncateLineWithEllipsis(line, maxWidthPx, measureWidth) {
		const ellipsis = "…";
		if (measureWidth(line) <= maxWidthPx) return line;
		const graphemes = splitGraphemes(line);
		while (graphemes.length > 1) {
			graphemes.pop();
			const candidate = `${graphemes.join("").trimEnd()}${ellipsis}`;
			if (measureWidth(candidate) <= maxWidthPx) return candidate;
		}
		return ellipsis;
	}
	function capLinesWithEllipsis(rawLines, maxLinesCount, maxTextWidthPx, measureWidth) {
		const clamped = rawLines.slice(0, maxLinesCount);
		if (rawLines.length > maxLinesCount) {
			const overflowTail = rawLines.slice(maxLinesCount - 1).join(" ");
			clamped[maxLinesCount - 1] = truncateLineWithEllipsis(overflowTail, maxTextWidthPx, measureWidth);
		}
		return clamped;
	}
	function computeLengthBasedFontCeilingPx(segments, maxTextWidthPx, safeHeightPx) {
		const longestChars = Math.max(1, ...segments.map((s) => splitGraphemes(s).length));
		const lineCount = Math.max(1, segments.length);
		const verticalMaxPx = Math.min(68, Math.floor(safeHeightPx / (lineCount * LINE_HEIGHT_RATIO)));
		const horizontalMaxPx = Math.ceil(maxTextWidthPx / Math.max(1, longestChars * .32));
		return Math.max(14, Math.min(verticalMaxPx, horizontalMaxPx));
	}
	function layoutBadgeText(segments, widthPx, heightPx, measureAtFontSize, fontSizeSetting = "auto") {
		const paddingX = Math.max(10, Math.round(widthPx * .055));
		const paddingY = Math.max(10, Math.round(heightPx * .09));
		const maxTextWidthPx = Math.max(40, widthPx - paddingX * 2);
		const safeHeightPx = Math.max(32, heightPx - paddingY * 2);
		const normalizedOption = sanitizeFontSizeOption(fontSizeSetting, "auto");
		if (normalizedOption !== "auto") {
			const manualFontPx = normalizedOption;
			const measure = (text) => measureAtFontSize(text, manualFontPx);
			const rawLines = [];
			for (const seg of segments) {
				const wrapped = wrapSegment(seg, maxTextWidthPx, measure, true) ?? [seg];
				rawLines.push(...wrapped);
			}
			const lineHeightPx = Math.round(manualFontPx * LINE_HEIGHT_RATIO);
			return {
				lines: capLinesWithEllipsis(rawLines, Math.max(1, Math.floor(heightPx / lineHeightPx)), maxTextWidthPx, measure),
				fontSizePx: manualFontPx,
				fontSizeMode: "manual",
				lineHeightPx,
				maxTextWidthPx,
				safeHeightPx
			};
		}
		const singleLineCeilingPx = computeLengthBasedFontCeilingPx(segments, maxTextWidthPx, safeHeightPx);
		const singleLineFloorPx = Math.max(14, SINGLE_LINE_KEEP_MIN_PX);
		if (segments.length <= MAX_AUTO_LINES) for (let fontSizePx = singleLineCeilingPx; fontSizePx >= singleLineFloorPx; fontSizePx -= 1) {
			const lineHeightPx = Math.round(fontSizePx * LINE_HEIGHT_RATIO);
			if (segments.length * lineHeightPx > safeHeightPx) continue;
			if (segments.every((seg) => measureAtFontSize(seg, fontSizePx) <= maxTextWidthPx)) return {
				lines: [...segments],
				fontSizePx,
				fontSizeMode: "auto",
				lineHeightPx,
				maxTextWidthPx,
				safeHeightPx
			};
		}
		const multiLineCeilingPx = Math.max(14, Math.min(68, Math.floor(safeHeightPx * .44)));
		for (let fontSizePx = multiLineCeilingPx; fontSizePx >= 14; fontSizePx -= 1) {
			const isMinSize = fontSizePx === 14;
			const measure = (text) => measureAtFontSize(text, fontSizePx);
			const allLines = [];
			let fitsAllSegments = true;
			for (const seg of segments) {
				const wrapped = wrapSegment(seg, maxTextWidthPx, measure, isMinSize);
				if (!wrapped) {
					fitsAllSegments = false;
					break;
				}
				allLines.push(...wrapped);
			}
			if (!fitsAllSegments) continue;
			const lineHeightPx = Math.round(fontSizePx * LINE_HEIGHT_RATIO);
			const totalHeightPx = allLines.length * lineHeightPx;
			if (allLines.length <= MAX_AUTO_LINES && totalHeightPx <= safeHeightPx) return {
				lines: allLines,
				fontSizePx,
				fontSizeMode: "auto",
				lineHeightPx,
				maxTextWidthPx,
				safeHeightPx
			};
		}
		const fallbackFontPx = 14;
		const fallbackMeasure = (text) => measureAtFontSize(text, fallbackFontPx);
		const rawLines = [];
		for (const seg of segments) {
			const wrapped = wrapSegment(seg, maxTextWidthPx, fallbackMeasure, true) ?? [seg];
			rawLines.push(...wrapped);
		}
		const lineHeightPx = Math.round(fallbackFontPx * LINE_HEIGHT_RATIO);
		return {
			lines: capLinesWithEllipsis(rawLines, Math.max(1, Math.min(MAX_AUTO_LINES, Math.floor(safeHeightPx / lineHeightPx))), maxTextWidthPx, fallbackMeasure),
			fontSizePx: fallbackFontPx,
			fontSizeMode: "auto",
			lineHeightPx,
			maxTextWidthPx,
			safeHeightPx
		};
	}
	function applyMonochromeThreshold(rgba, threshold = DEFAULT_CONFIG.threshold) {
		for (let i = 0; i < rgba.length; i += 4) {
			const alpha = rgba[i + 3] / 255;
			const r = rgba[i] * alpha + 255 * (1 - alpha);
			const g = rgba[i + 1] * alpha + 255 * (1 - alpha);
			const b = rgba[i + 2] * alpha + 255 * (1 - alpha);
			const mono = .299 * r + .587 * g + .114 * b < threshold ? 0 : 255;
			rgba[i] = mono;
			rgba[i + 1] = mono;
			rgba[i + 2] = mono;
			rgba[i + 3] = 255;
		}
	}
	function buildFontSpec(fontSizePx, fontFamily) {
		return `700 ${fontSizePx}px ${fontFamily}`;
	}
	function renderBadgeLabel(attendee, config = DEFAULT_CONFIG, options = {}) {
		const dpi = options.dpi ?? 203;
		const maxPrintheadPx = options.maxPrintheadPx ?? 384;
		const fontFamily = options.fontFamily ?? DEFAULT_FONT_FAMILY;
		const dimensions = computeLabelDimensionsPx(config, dpi, maxPrintheadPx);
		const canvas = options.createCanvas ? options.createCanvas(dimensions.widthPx, dimensions.heightPx) : document.createElement("canvas");
		canvas.width = dimensions.widthPx;
		canvas.height = dimensions.heightPx;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) throw new Error("Failed to acquire 2D canvas context for badge rendering");
		const layout = layoutBadgeText(resolveAttendeeNameSegments(attendee), dimensions.widthPx, dimensions.heightPx, (text, fontSizePx) => {
			ctx.font = buildFontSpec(fontSizePx, fontFamily);
			return ctx.measureText(text).width;
		}, config.defaultFontSize ?? "auto");
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, dimensions.widthPx, dimensions.heightPx);
		ctx.fillStyle = "#000000";
		ctx.font = buildFontSpec(layout.fontSizePx, fontFamily);
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		const totalBlockHeight = layout.lines.length * layout.lineHeightPx;
		const startCenterY = (dimensions.heightPx - totalBlockHeight) / 2 + layout.lineHeightPx / 2;
		const centerX = Math.round(dimensions.widthPx / 2);
		for (let i = 0; i < layout.lines.length; i++) {
			const lineY = Math.round(startCenterY + i * layout.lineHeightPx);
			ctx.fillText(layout.lines[i], centerX, lineY);
		}
		const imageData = ctx.getImageData(0, 0, dimensions.widthPx, dimensions.heightPx);
		applyMonochromeThreshold(imageData.data, config.threshold);
		ctx.putImageData(imageData, 0, 0);
		return {
			canvas,
			dimensions,
			lines: layout.lines,
			fontSizePx: layout.fontSizePx,
			fontSizeMode: layout.fontSizeMode,
			lineHeightPx: layout.lineHeightPx
		};
	}
	var PrinterNotConnectedError = class extends Error {
		constructor(message = "Drukarka Niimbot B1 nie jest połączona.") {
			super(message);
			this.name = "PrinterNotConnectedError";
		}
	};
	function getHardwareNavigator() {
		const pageNav = typeof unsafeWindow !== "undefined" && unsafeWindow?.navigator ? unsafeWindow.navigator : void 0;
		const localNav = typeof navigator !== "undefined" ? navigator : void 0;
		return {
			serial: localNav?.serial ?? pageNav?.serial,
			bluetooth: localNav?.bluetooth ?? pageNav?.bluetooth
		};
	}
	function isUserCancelledPrompt(err) {
		if (!err || typeof err !== "object") return false;
		const name = err.name;
		const msg = String(err.message ?? "");
		return name === "NotFoundError" || msg.includes("No port selected") || msg.includes("User cancelled");
	}
	async function defaultCreateClient(transport) {
		const hwNav = getHardwareNavigator();
		if (transport === "bluetooth") {
			if (!hwNav.bluetooth?.requestDevice) throw new Error("Web Bluetooth jest niedostępny w tej przeglądarce. Użyj Chrome / Edge / Brave przez HTTPS.");
			const client = new import_cjs.NiimbotBluetoothClient();
			return {
				client,
				connect: async () => {
					if (typeof navigator !== "undefined" && navigator.bluetooth?.requestDevice) return client.connect();
					const authorizedDevice = await hwNav.bluetooth.requestDevice({ filters: [{ namePrefix: "B" }, { services: ["e7810a71-73ae-499d-8c15-faa9aef0c3f2"] }] });
					return client.connect({ authorizedDevice });
				}
			};
		}
		if (!hwNav.serial?.requestPort) throw new Error("Web Serial (USB) jest niedostępny w tej przeglądarce. Użyj Chrome / Edge / Brave przez HTTPS.");
		const client = new import_cjs.NiimbotSerialClient();
		return {
			client,
			connect: async () => {
				const authorizedPort = await hwNav.serial.requestPort();
				return client.connect({ authorizedPort });
			}
		};
	}
	var NiimbotPrinterController = class {
		client = null;
		status = "disconnected";
		activeTransport = null;
		deviceName = null;
		batteryPercent = null;
		printProgressPercent = null;
		lastError = null;
		lastAttendee = null;
		lastRendered = null;
		printChain = Promise.resolve();
		createClient;
		encodeCanvas;
		renderOptions;
		listeners = new Set();
		constructor(deps = {}) {
			this.createClient = deps.createClient ?? defaultCreateClient;
			this.encodeCanvas = deps.encodeCanvas ?? ((canvas, pageColor, direction) => import_cjs.ImageEncoder.encodeCanvas(canvas, pageColor, direction));
			this.renderOptions = deps.renderOptions ?? {};
		}
		getSnapshot() {
			return {
				status: this.status,
				transport: this.activeTransport,
				deviceName: this.deviceName,
				batteryPercent: this.batteryPercent,
				printProgressPercent: this.printProgressPercent,
				lastError: this.lastError,
				lastAttendee: this.lastAttendee ? { ...this.lastAttendee } : null,
				lastRendered: this.lastRendered
			};
		}
		isConnected() {
			return Boolean(this.client?.isConnected()) && (this.status === "connected" || this.status === "printing");
		}
		subscribe(listener) {
			this.listeners.add(listener);
			listener(this.getSnapshot());
			return () => {
				this.listeners.delete(listener);
			};
		}
		emitChange() {
			const snap = this.getSnapshot();
			for (const listener of this.listeners) listener(snap);
		}
		async connect(transport = "serial") {
			if (this.status === "connecting" || this.status === "printing") return this.isConnected();
			if (this.client) await this.disconnect();
			this.status = "connecting";
			this.activeTransport = transport;
			this.lastError = null;
			this.emitChange();
			let candidateClient = null;
			try {
				const { client, connect } = await this.createClient(transport);
				candidateClient = client;
				this.attachClientListeners(client);
				const info = await connect();
				this.client = client;
				const modelMeta = client.getModelMetadata();
				const printerInfo = client.getPrinterInfo();
				this.deviceName = modelMeta?.model ? `Niimbot ${modelMeta.model}${info.deviceName ? ` (${info.deviceName})` : ""}` : info.deviceName || "Niimbot B1";
				this.batteryPercent = printerInfo.batteryPercents ?? null;
				client.setHeartbeatInterval(3e3);
				client.setHeartbeatMaxFails(4);
				client.startHeartbeat();
				this.status = "connected";
				this.lastError = null;
				this.emitChange();
				return true;
			} catch (err) {
				if (candidateClient) {
					this.teardownClient(candidateClient);
					await candidateClient.disconnect().catch(() => void 0);
				}
				this.client = null;
				this.deviceName = null;
				this.batteryPercent = null;
				if (isUserCancelledPrompt(err)) {
					this.status = "disconnected";
					this.activeTransport = null;
					this.lastError = null;
					this.emitChange();
					return false;
				}
				const message = err instanceof Error ? err.message : String(err);
				this.status = "error";
				this.lastError = message;
				this.emitChange();
				throw err;
			}
		}
		teardownClient(client) {
			try {
				client.stopHeartbeat();
			} catch {}
			const maybeRemovable = client;
			if (typeof maybeRemovable.removeAllListeners === "function") maybeRemovable.removeAllListeners();
		}
		async disconnect() {
			const active = this.client;
			this.client = null;
			if (active) {
				this.teardownClient(active);
				try {
					await active.disconnect();
				} catch {}
			}
			this.status = "disconnected";
			this.activeTransport = null;
			this.deviceName = null;
			this.batteryPercent = null;
			this.printProgressPercent = null;
			this.lastError = null;
			this.emitChange();
		}
		attachClientListeners(client) {
			client.on("disconnect", () => {
				if (this.client !== client) return;
				this.client = null;
				this.teardownClient(client);
				this.status = "disconnected";
				this.deviceName = null;
				this.batteryPercent = null;
				this.printProgressPercent = null;
				this.lastError = "Drukarka została rozłączona. Podłącz ją ponownie.";
				this.emitChange();
			});
			client.on("heartbeat", (evt) => {
				if (this.client !== client) return;
				if (typeof evt.data?.batteryPercents === "number") {
					this.batteryPercent = evt.data.batteryPercents;
					this.emitChange();
				}
			});
			client.on("printpacketprogress", (evt) => {
				if (this.client !== client) return;
				this.printProgressPercent = evt.progress;
				this.emitChange();
			});
		}
		renderPreview(attendee, config) {
			const modelMeta = this.client?.getModelMetadata();
			const printerInfo = this.client?.getPrinterInfo();
			const rendered = renderBadgeLabel(attendee, config, {
				...this.renderOptions,
				dpi: modelMeta?.dpi ?? this.renderOptions.dpi ?? 203,
				maxPrintheadPx: printerInfo?.printheadWidth ?? this.renderOptions.maxPrintheadPx ?? 384
			});
			this.lastAttendee = { ...attendee };
			this.lastRendered = rendered;
			this.emitChange();
			return rendered;
		}
		async printAttendeeBadge(attendee, config) {
			const rendered = this.renderPreview(attendee, config);
			if (config.dryRun) return {
				mode: "dry-run",
				attendee,
				rendered
			};
			if (!this.client || !this.client.isConnected()) throw new PrinterNotConnectedError();
			const runJob = async () => {
				const client = this.client;
				if (!client || !client.isConnected()) throw new PrinterNotConnectedError();
				this.status = "printing";
				this.printProgressPercent = 0;
				this.lastError = null;
				this.emitChange();
				client.stopHeartbeat();
				const encoded = this.encodeCanvas(rendered.canvas, import_cjs.PageColorType.SingleColor, config.printDirection);
				const taskName = client.getPrintTaskType() ?? "B1";
				const printTask = client.protocol.newPrintTask(taskName, {
					totalPages: 1,
					density: config.density,
					labelType: config.labelType,
					pageColor: import_cjs.PageColorType.SingleColor,
					statusPollIntervalMs: 300,
					statusTimeoutMs: 8e3,
					pageTimeoutMs: 1e4
				});
				try {
					await printTask.printInit();
					await printTask.printPage(encoded, 1);
					await printTask.waitForPageFinished();
					await printTask.waitForFinished();
					return {
						mode: "printed",
						attendee,
						rendered
					};
				} catch (err) {
					const message = err instanceof Error ? err.message : String(err);
					this.lastError = message;
					throw err;
				} finally {
					await printTask.printEnd().catch(() => false);
					this.printProgressPercent = null;
					if (this.client === client && client.isConnected()) {
						this.status = "connected";
						client.startHeartbeat();
					} else if (this.client === null) this.status = "disconnected";
					this.emitChange();
				}
			};
			const jobPromise = this.printChain.then(runJob, runJob);
			this.printChain = jobPromise.then(() => void 0, () => void 0);
			return jobPromise;
		}
		async reprintLast(config) {
			if (!this.lastAttendee) throw new Error("Brak ostatniego uczestnika do ponownego wydruku.");
			return this.printAttendeeBadge(this.lastAttendee, config);
		}
	};
	function extractEventIdFromPath(pathname) {
		const match = pathname.match(/\/events\/(\d+)/);
		return match ? Number(match[1]) : null;
	}
	function extractCsrfToken(cookieString) {
		return cookieString.match(/(?:^|;\s*)csrftoken=([^;]+)/)?.[1] ?? "";
	}
	function toBadgeAttendee(record) {
		return {
			id: record.id,
			firstName: (record.first_name ?? "").trim(),
			lastName: (record.last_name ?? "").trim(),
			email: (record.email ?? "").trim() || void 0,
			ticketTitle: (record.ticket_title ?? "").trim() || void 0
		};
	}
	function formatAttendeeDisplayName(attendee) {
		return `${attendee.firstName} ${attendee.lastName}`.trim() || attendee.email || `#${attendee.id}`;
	}
	function matchAttendeeCode(code, eventId, attendees) {
		const colonFmt = code.match(/^(\d+):(\d+)$/);
		if (colonFmt) {
			if (Number(colonFmt[1]) !== eventId) return {
				kind: "wrong-event",
				wrongEventId: colonFmt[1]
			};
			const found = attendees.get(Number(colonFmt[2]));
			return found ? {
				kind: "matched",
				attendee: found
			} : { kind: "not-found" };
		}
		const digits = code.replace(/\D/g, "");
		if (!digits) return { kind: "not-found" };
		let best = null;
		for (const candidate of attendees.values()) {
			const idStr = String(candidate.id);
			if (digits.endsWith(idStr) && (!best || idStr.length > String(best.id).length)) best = candidate;
		}
		return best ? {
			kind: "matched",
			attendee: best
		} : { kind: "not-found" };
	}
	var BevyApiClient = class {
		fetchImpl;
		getCookieString;
		getOrigin;
		constructor(deps = {}) {
			this.fetchImpl = deps.fetchImpl ?? ((input, init) => fetch(input, init));
			this.getCookieString = deps.getCookieString ?? (() => document.cookie);
			this.getOrigin = deps.getOrigin ?? (() => location.origin);
		}
		async request(path, opts = {}) {
			const normalizedPath = path.startsWith("http") ? path.replace(this.getOrigin(), "") : path;
			const res = await this.fetchImpl(normalizedPath, {
				credentials: "include",
				...opts,
				headers: {
					Accept: "application/json",
					"Content-Type": "application/json; version=bevy.1.0",
					"X-Requested-With": "XMLHttpRequest",
					"X-CSRFToken": extractCsrfToken(this.getCookieString()),
					...opts.headers ?? {}
				}
			});
			if (!res.ok) throw new Error(`${opts.method || "GET"} ${normalizedPath} → ${res.status}`);
			if (res.status === 204) return null;
			return await res.json();
		}
		async fetchChapterId(eventId) {
			const chapter = (await this.request(`/api/event/${eventId}/`))?.chapter;
			if (chapter && typeof chapter === "object") return chapter.id ?? "";
			return chapter ?? "";
		}
		async fetchAllAttendees(eventId, chapterId) {
			const all = [];
			let url = `/api/attendee_search/?event=${eventId}&chapter=${chapterId}&page=1&page_size=500&search=&order_by=`;
			while (url) {
				const page = await this.request(url);
				if (Array.isArray(page?.results)) all.push(...page.results);
				url = page?.links?.next ?? null;
			}
			return all;
		}
		async markCheckedIn(eventId, attendeeId) {
			await this.request("/api/attendee/checkin/", {
				method: "PUT",
				body: JSON.stringify({
					event: eventId,
					attendees: [{
						id: attendeeId,
						is_checked_in: true
					}]
				})
			});
		}
	};
	var CheckInCoordinator = class {
		eventId;
		apiClient;
		configManager;
		printer;
		now;
		chapterId = null;
		attendees = new Map();
		confirmedCheckedInIds = new Set();
		inFlightAttendeeIds = new Set();
		lastSeenCodeAt = new Map();
		loadAttendeesPromise = null;
		constructor(options) {
			this.eventId = options.eventId;
			this.apiClient = options.apiClient;
			this.configManager = options.configManager;
			this.printer = options.printer;
			this.now = options.now ?? (() => Date.now());
		}
		async loadAttendees() {
			if (this.loadAttendeesPromise) return this.loadAttendeesPromise;
			const task = (async () => {
				if (this.chapterId === null) this.chapterId = await this.apiClient.fetchChapterId(this.eventId);
				const records = await this.apiClient.fetchAllAttendees(this.eventId, this.chapterId);
				const nextMap = new Map();
				for (const record of records) {
					const isCheckedIn = Boolean(record.is_checked_in) || this.confirmedCheckedInIds.has(record.id);
					if (isCheckedIn) this.confirmedCheckedInIds.add(record.id);
					nextMap.set(record.id, {
						...record,
						is_checked_in: isCheckedIn
					});
				}
				this.attendees = nextMap;
				return nextMap.size;
			})();
			this.loadAttendeesPromise = task;
			try {
				return await task;
			} finally {
				if (this.loadAttendeesPromise === task) this.loadAttendeesPromise = null;
			}
		}
		pruneExpiredCooldowns(now, cooldownMs) {
			if (this.lastSeenCodeAt.size <= 64) return;
			for (const [seenCode, seenAt] of this.lastSeenCodeAt) if (now - seenAt >= cooldownMs) this.lastSeenCodeAt.delete(seenCode);
		}
		async handleScannedCode(rawCode) {
			const code = rawCode.trim();
			if (!code) return { status: "ignored-empty" };
			const config = this.configManager.getEffectiveConfig();
			const timestamp = this.now();
			const previousSeen = this.lastSeenCodeAt.get(code);
			if (previousSeen !== void 0 && timestamp - previousSeen < config.cooldownMs) return {
				status: "cooldown",
				code
			};
			this.pruneExpiredCooldowns(timestamp, config.cooldownMs);
			this.lastSeenCodeAt.set(code, timestamp);
			let match = matchAttendeeCode(code, this.eventId, this.attendees);
			if (match.kind === "not-found") {
				await this.loadAttendees().catch(() => void 0);
				match = matchAttendeeCode(code, this.eventId, this.attendees);
			}
			if (match.kind === "not-found") return {
				status: "not-found",
				code
			};
			if (match.kind === "wrong-event") return {
				status: "wrong-event",
				code,
				wrongEventId: match.wrongEventId
			};
			const record = match.attendee;
			if (this.inFlightAttendeeIds.has(record.id)) return {
				status: "cooldown",
				code
			};
			const badgeAttendee = toBadgeAttendee(record);
			const displayName = formatAttendeeDisplayName(badgeAttendee);
			if (record.is_checked_in || this.confirmedCheckedInIds.has(record.id)) {
				record.is_checked_in = true;
				this.confirmedCheckedInIds.add(record.id);
				this.printer.renderPreview(badgeAttendee, config);
				return {
					status: "already-checked-in",
					code,
					attendee: badgeAttendee,
					displayName
				};
			}
			this.inFlightAttendeeIds.add(record.id);
			try {
				try {
					await this.apiClient.markCheckedIn(this.eventId, record.id);
				} catch (err) {
					this.lastSeenCodeAt.delete(code);
					return {
						status: "checkin-error",
						code,
						attendee: badgeAttendee,
						displayName,
						errorMessage: err instanceof Error ? err.message : String(err)
					};
				}
				record.is_checked_in = true;
				this.confirmedCheckedInIds.add(record.id);
				if (!config.autoPrint) {
					this.printer.renderPreview(badgeAttendee, config);
					return {
						status: "checked-in-print-skipped",
						code,
						attendee: badgeAttendee,
						displayName
					};
				}
				try {
					const printResult = await this.printer.printAttendeeBadge(badgeAttendee, config);
					if (printResult.mode === "dry-run") return {
						status: "checked-in-dry-run",
						code,
						attendee: badgeAttendee,
						displayName,
						rendered: printResult.rendered
					};
					return {
						status: "checked-in-printed",
						code,
						attendee: badgeAttendee,
						displayName,
						rendered: printResult.rendered
					};
				} catch (err) {
					const errorMessage = err instanceof Error ? err.message : String(err);
					return {
						status: "checked-in-print-error",
						code,
						attendee: badgeAttendee,
						displayName,
						isNotConnected: err instanceof PrinterNotConnectedError,
						errorMessage
					};
				}
			} finally {
				this.inFlightAttendeeIds.delete(record.id);
			}
		}
	};
	var import_jsQR = __toESM(__commonJSMin(((exports, module, this$1) => {
		var define;
		(function webpackUniversalModuleDefinition(root, factory) {
			if (typeof exports === "object" && typeof module === "object") module.exports = factory();
			else if (typeof define === "function" && define.amd) define([], factory);
			else if (typeof exports === "object") exports["jsQR"] = factory();
			else root["jsQR"] = factory();
		})(typeof self !== "undefined" ? self : this$1, function() {
			return (function(modules) {
				var installedModules = {};
				function __webpack_require__(moduleId) {
					if (installedModules[moduleId]) return installedModules[moduleId].exports;
					var module = installedModules[moduleId] = {
						i: moduleId,
						l: false,
						exports: {}
					};
					modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
					module.l = true;
					return module.exports;
				}
				__webpack_require__.m = modules;
				__webpack_require__.c = installedModules;
				__webpack_require__.d = function(exports, name, getter) {
					if (!__webpack_require__.o(exports, name)) Object.defineProperty(exports, name, {
						configurable: false,
						enumerable: true,
						get: getter
					});
				};
				__webpack_require__.n = function(module) {
					var getter = module && module.__esModule ? function getDefault() {
						return module["default"];
					} : function getModuleExports() {
						return module;
					};
					__webpack_require__.d(getter, "a", getter);
					return getter;
				};
				__webpack_require__.o = function(object, property) {
					return Object.prototype.hasOwnProperty.call(object, property);
				};
				__webpack_require__.p = "";
				return __webpack_require__(__webpack_require__.s = 3);
			})([
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					exports.BitMatrix = function() {
						function BitMatrix(data, width) {
							this.width = width;
							this.height = data.length / width;
							this.data = data;
						}
						BitMatrix.createEmpty = function(width, height) {
							return new BitMatrix(new Uint8ClampedArray(width * height), width);
						};
						BitMatrix.prototype.get = function(x, y) {
							if (x < 0 || x >= this.width || y < 0 || y >= this.height) return false;
							return !!this.data[y * this.width + x];
						};
						BitMatrix.prototype.set = function(x, y, v) {
							this.data[y * this.width + x] = v ? 1 : 0;
						};
						BitMatrix.prototype.setRegion = function(left, top, width, height, v) {
							for (var y = top; y < top + height; y++) for (var x = left; x < left + width; x++) this.set(x, y, !!v);
						};
						return BitMatrix;
					}();
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var GenericGFPoly_1 = __webpack_require__(2);
					function addOrSubtractGF(a, b) {
						return a ^ b;
					}
					exports.addOrSubtractGF = addOrSubtractGF;
					exports.default = function() {
						function GenericGF(primitive, size, genBase) {
							this.primitive = primitive;
							this.size = size;
							this.generatorBase = genBase;
							this.expTable = new Array(this.size);
							this.logTable = new Array(this.size);
							var x = 1;
							for (var i = 0; i < this.size; i++) {
								this.expTable[i] = x;
								x = x * 2;
								if (x >= this.size) x = (x ^ this.primitive) & this.size - 1;
							}
							for (var i = 0; i < this.size - 1; i++) this.logTable[this.expTable[i]] = i;
							this.zero = new GenericGFPoly_1.default(this, Uint8ClampedArray.from([0]));
							this.one = new GenericGFPoly_1.default(this, Uint8ClampedArray.from([1]));
						}
						GenericGF.prototype.multiply = function(a, b) {
							if (a === 0 || b === 0) return 0;
							return this.expTable[(this.logTable[a] + this.logTable[b]) % (this.size - 1)];
						};
						GenericGF.prototype.inverse = function(a) {
							if (a === 0) throw new Error("Can't invert 0");
							return this.expTable[this.size - this.logTable[a] - 1];
						};
						GenericGF.prototype.buildMonomial = function(degree, coefficient) {
							if (degree < 0) throw new Error("Invalid monomial degree less than 0");
							if (coefficient === 0) return this.zero;
							var coefficients = new Uint8ClampedArray(degree + 1);
							coefficients[0] = coefficient;
							return new GenericGFPoly_1.default(this, coefficients);
						};
						GenericGF.prototype.log = function(a) {
							if (a === 0) throw new Error("Can't take log(0)");
							return this.logTable[a];
						};
						GenericGF.prototype.exp = function(a) {
							return this.expTable[a];
						};
						return GenericGF;
					}();
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var GenericGF_1 = __webpack_require__(1);
					exports.default = function() {
						function GenericGFPoly(field, coefficients) {
							if (coefficients.length === 0) throw new Error("No coefficients.");
							this.field = field;
							var coefficientsLength = coefficients.length;
							if (coefficientsLength > 1 && coefficients[0] === 0) {
								var firstNonZero = 1;
								while (firstNonZero < coefficientsLength && coefficients[firstNonZero] === 0) firstNonZero++;
								if (firstNonZero === coefficientsLength) this.coefficients = field.zero.coefficients;
								else {
									this.coefficients = new Uint8ClampedArray(coefficientsLength - firstNonZero);
									for (var i = 0; i < this.coefficients.length; i++) this.coefficients[i] = coefficients[firstNonZero + i];
								}
							} else this.coefficients = coefficients;
						}
						GenericGFPoly.prototype.degree = function() {
							return this.coefficients.length - 1;
						};
						GenericGFPoly.prototype.isZero = function() {
							return this.coefficients[0] === 0;
						};
						GenericGFPoly.prototype.getCoefficient = function(degree) {
							return this.coefficients[this.coefficients.length - 1 - degree];
						};
						GenericGFPoly.prototype.addOrSubtract = function(other) {
							var _a;
							if (this.isZero()) return other;
							if (other.isZero()) return this;
							var smallerCoefficients = this.coefficients;
							var largerCoefficients = other.coefficients;
							if (smallerCoefficients.length > largerCoefficients.length) _a = [largerCoefficients, smallerCoefficients], smallerCoefficients = _a[0], largerCoefficients = _a[1];
							var sumDiff = new Uint8ClampedArray(largerCoefficients.length);
							var lengthDiff = largerCoefficients.length - smallerCoefficients.length;
							for (var i = 0; i < lengthDiff; i++) sumDiff[i] = largerCoefficients[i];
							for (var i = lengthDiff; i < largerCoefficients.length; i++) sumDiff[i] = GenericGF_1.addOrSubtractGF(smallerCoefficients[i - lengthDiff], largerCoefficients[i]);
							return new GenericGFPoly(this.field, sumDiff);
						};
						GenericGFPoly.prototype.multiply = function(scalar) {
							if (scalar === 0) return this.field.zero;
							if (scalar === 1) return this;
							var size = this.coefficients.length;
							var product = new Uint8ClampedArray(size);
							for (var i = 0; i < size; i++) product[i] = this.field.multiply(this.coefficients[i], scalar);
							return new GenericGFPoly(this.field, product);
						};
						GenericGFPoly.prototype.multiplyPoly = function(other) {
							if (this.isZero() || other.isZero()) return this.field.zero;
							var aCoefficients = this.coefficients;
							var aLength = aCoefficients.length;
							var bCoefficients = other.coefficients;
							var bLength = bCoefficients.length;
							var product = new Uint8ClampedArray(aLength + bLength - 1);
							for (var i = 0; i < aLength; i++) {
								var aCoeff = aCoefficients[i];
								for (var j = 0; j < bLength; j++) product[i + j] = GenericGF_1.addOrSubtractGF(product[i + j], this.field.multiply(aCoeff, bCoefficients[j]));
							}
							return new GenericGFPoly(this.field, product);
						};
						GenericGFPoly.prototype.multiplyByMonomial = function(degree, coefficient) {
							if (degree < 0) throw new Error("Invalid degree less than 0");
							if (coefficient === 0) return this.field.zero;
							var size = this.coefficients.length;
							var product = new Uint8ClampedArray(size + degree);
							for (var i = 0; i < size; i++) product[i] = this.field.multiply(this.coefficients[i], coefficient);
							return new GenericGFPoly(this.field, product);
						};
						GenericGFPoly.prototype.evaluateAt = function(a) {
							var result = 0;
							if (a === 0) return this.getCoefficient(0);
							var size = this.coefficients.length;
							if (a === 1) {
								this.coefficients.forEach(function(coefficient) {
									result = GenericGF_1.addOrSubtractGF(result, coefficient);
								});
								return result;
							}
							result = this.coefficients[0];
							for (var i = 1; i < size; i++) result = GenericGF_1.addOrSubtractGF(this.field.multiply(a, result), this.coefficients[i]);
							return result;
						};
						return GenericGFPoly;
					}();
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var binarizer_1 = __webpack_require__(4);
					var decoder_1 = __webpack_require__(5);
					var extractor_1 = __webpack_require__(11);
					var locator_1 = __webpack_require__(12);
					function scan(matrix) {
						var locations = locator_1.locate(matrix);
						if (!locations) return null;
						for (var _i = 0, locations_1 = locations; _i < locations_1.length; _i++) {
							var location_1 = locations_1[_i];
							var extracted = extractor_1.extract(matrix, location_1);
							var decoded = decoder_1.decode(extracted.matrix);
							if (decoded) return {
								binaryData: decoded.bytes,
								data: decoded.text,
								chunks: decoded.chunks,
								version: decoded.version,
								location: {
									topRightCorner: extracted.mappingFunction(location_1.dimension, 0),
									topLeftCorner: extracted.mappingFunction(0, 0),
									bottomRightCorner: extracted.mappingFunction(location_1.dimension, location_1.dimension),
									bottomLeftCorner: extracted.mappingFunction(0, location_1.dimension),
									topRightFinderPattern: location_1.topRight,
									topLeftFinderPattern: location_1.topLeft,
									bottomLeftFinderPattern: location_1.bottomLeft,
									bottomRightAlignmentPattern: location_1.alignmentPattern
								}
							};
						}
						return null;
					}
					var defaultOptions = { inversionAttempts: "attemptBoth" };
					function jsQR(data, width, height, providedOptions) {
						if (providedOptions === void 0) providedOptions = {};
						var options = defaultOptions;
						Object.keys(options || {}).forEach(function(opt) {
							options[opt] = providedOptions[opt] || options[opt];
						});
						var shouldInvert = options.inversionAttempts === "attemptBoth" || options.inversionAttempts === "invertFirst";
						var tryInvertedFirst = options.inversionAttempts === "onlyInvert" || options.inversionAttempts === "invertFirst";
						var _a = binarizer_1.binarize(data, width, height, shouldInvert), binarized = _a.binarized, inverted = _a.inverted;
						var result = scan(tryInvertedFirst ? inverted : binarized);
						if (!result && (options.inversionAttempts === "attemptBoth" || options.inversionAttempts === "invertFirst")) result = scan(tryInvertedFirst ? binarized : inverted);
						return result;
					}
					jsQR.default = jsQR;
					exports.default = jsQR;
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var BitMatrix_1 = __webpack_require__(0);
					var REGION_SIZE = 8;
					var MIN_DYNAMIC_RANGE = 24;
					function numBetween(value, min, max) {
						return value < min ? min : value > max ? max : value;
					}
					var Matrix = function() {
						function Matrix(width, height) {
							this.width = width;
							this.data = new Uint8ClampedArray(width * height);
						}
						Matrix.prototype.get = function(x, y) {
							return this.data[y * this.width + x];
						};
						Matrix.prototype.set = function(x, y, value) {
							this.data[y * this.width + x] = value;
						};
						return Matrix;
					}();
					function binarize(data, width, height, returnInverted) {
						if (data.length !== width * height * 4) throw new Error("Malformed data passed to binarizer.");
						var greyscalePixels = new Matrix(width, height);
						for (var x = 0; x < width; x++) for (var y = 0; y < height; y++) {
							var r = data[(y * width + x) * 4 + 0];
							var g = data[(y * width + x) * 4 + 1];
							var b = data[(y * width + x) * 4 + 2];
							greyscalePixels.set(x, y, .2126 * r + .7152 * g + .0722 * b);
						}
						var horizontalRegionCount = Math.ceil(width / REGION_SIZE);
						var verticalRegionCount = Math.ceil(height / REGION_SIZE);
						var blackPoints = new Matrix(horizontalRegionCount, verticalRegionCount);
						for (var verticalRegion = 0; verticalRegion < verticalRegionCount; verticalRegion++) for (var hortizontalRegion = 0; hortizontalRegion < horizontalRegionCount; hortizontalRegion++) {
							var sum = 0;
							var min = 1e400;
							var max = 0;
							for (var y = 0; y < REGION_SIZE; y++) for (var x = 0; x < REGION_SIZE; x++) {
								var pixelLumosity = greyscalePixels.get(hortizontalRegion * REGION_SIZE + x, verticalRegion * REGION_SIZE + y);
								sum += pixelLumosity;
								min = Math.min(min, pixelLumosity);
								max = Math.max(max, pixelLumosity);
							}
							var average = sum / Math.pow(REGION_SIZE, 2);
							if (max - min <= MIN_DYNAMIC_RANGE) {
								average = min / 2;
								if (verticalRegion > 0 && hortizontalRegion > 0) {
									var averageNeighborBlackPoint = (blackPoints.get(hortizontalRegion, verticalRegion - 1) + 2 * blackPoints.get(hortizontalRegion - 1, verticalRegion) + blackPoints.get(hortizontalRegion - 1, verticalRegion - 1)) / 4;
									if (min < averageNeighborBlackPoint) average = averageNeighborBlackPoint;
								}
							}
							blackPoints.set(hortizontalRegion, verticalRegion, average);
						}
						var binarized = BitMatrix_1.BitMatrix.createEmpty(width, height);
						var inverted = null;
						if (returnInverted) inverted = BitMatrix_1.BitMatrix.createEmpty(width, height);
						for (var verticalRegion = 0; verticalRegion < verticalRegionCount; verticalRegion++) for (var hortizontalRegion = 0; hortizontalRegion < horizontalRegionCount; hortizontalRegion++) {
							var left = numBetween(hortizontalRegion, 2, horizontalRegionCount - 3);
							var top_1 = numBetween(verticalRegion, 2, verticalRegionCount - 3);
							var sum = 0;
							for (var xRegion = -2; xRegion <= 2; xRegion++) for (var yRegion = -2; yRegion <= 2; yRegion++) sum += blackPoints.get(left + xRegion, top_1 + yRegion);
							var threshold = sum / 25;
							for (var xRegion = 0; xRegion < REGION_SIZE; xRegion++) for (var yRegion = 0; yRegion < REGION_SIZE; yRegion++) {
								var x = hortizontalRegion * REGION_SIZE + xRegion;
								var y = verticalRegion * REGION_SIZE + yRegion;
								var lum = greyscalePixels.get(x, y);
								binarized.set(x, y, lum <= threshold);
								if (returnInverted) inverted.set(x, y, !(lum <= threshold));
							}
						}
						if (returnInverted) return {
							binarized,
							inverted
						};
						return { binarized };
					}
					exports.binarize = binarize;
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var BitMatrix_1 = __webpack_require__(0);
					var decodeData_1 = __webpack_require__(6);
					var reedsolomon_1 = __webpack_require__(9);
					var version_1 = __webpack_require__(10);
					function numBitsDiffering(x, y) {
						var z = x ^ y;
						var bitCount = 0;
						while (z) {
							bitCount++;
							z &= z - 1;
						}
						return bitCount;
					}
					function pushBit(bit, byte) {
						return byte << 1 | bit;
					}
					var FORMAT_INFO_TABLE = [
						{
							bits: 21522,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 0
							}
						},
						{
							bits: 20773,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 1
							}
						},
						{
							bits: 24188,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 2
							}
						},
						{
							bits: 23371,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 3
							}
						},
						{
							bits: 17913,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 4
							}
						},
						{
							bits: 16590,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 5
							}
						},
						{
							bits: 20375,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 6
							}
						},
						{
							bits: 19104,
							formatInfo: {
								errorCorrectionLevel: 1,
								dataMask: 7
							}
						},
						{
							bits: 30660,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 0
							}
						},
						{
							bits: 29427,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 1
							}
						},
						{
							bits: 32170,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 2
							}
						},
						{
							bits: 30877,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 3
							}
						},
						{
							bits: 26159,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 4
							}
						},
						{
							bits: 25368,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 5
							}
						},
						{
							bits: 27713,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 6
							}
						},
						{
							bits: 26998,
							formatInfo: {
								errorCorrectionLevel: 0,
								dataMask: 7
							}
						},
						{
							bits: 5769,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 0
							}
						},
						{
							bits: 5054,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 1
							}
						},
						{
							bits: 7399,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 2
							}
						},
						{
							bits: 6608,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 3
							}
						},
						{
							bits: 1890,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 4
							}
						},
						{
							bits: 597,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 5
							}
						},
						{
							bits: 3340,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 6
							}
						},
						{
							bits: 2107,
							formatInfo: {
								errorCorrectionLevel: 3,
								dataMask: 7
							}
						},
						{
							bits: 13663,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 0
							}
						},
						{
							bits: 12392,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 1
							}
						},
						{
							bits: 16177,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 2
							}
						},
						{
							bits: 14854,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 3
							}
						},
						{
							bits: 9396,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 4
							}
						},
						{
							bits: 8579,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 5
							}
						},
						{
							bits: 11994,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 6
							}
						},
						{
							bits: 11245,
							formatInfo: {
								errorCorrectionLevel: 2,
								dataMask: 7
							}
						}
					];
					var DATA_MASKS = [
						function(p) {
							return (p.y + p.x) % 2 === 0;
						},
						function(p) {
							return p.y % 2 === 0;
						},
						function(p) {
							return p.x % 3 === 0;
						},
						function(p) {
							return (p.y + p.x) % 3 === 0;
						},
						function(p) {
							return (Math.floor(p.y / 2) + Math.floor(p.x / 3)) % 2 === 0;
						},
						function(p) {
							return p.x * p.y % 2 + p.x * p.y % 3 === 0;
						},
						function(p) {
							return (p.y * p.x % 2 + p.y * p.x % 3) % 2 === 0;
						},
						function(p) {
							return ((p.y + p.x) % 2 + p.y * p.x % 3) % 2 === 0;
						}
					];
					function buildFunctionPatternMask(version) {
						var dimension = 17 + 4 * version.versionNumber;
						var matrix = BitMatrix_1.BitMatrix.createEmpty(dimension, dimension);
						matrix.setRegion(0, 0, 9, 9, true);
						matrix.setRegion(dimension - 8, 0, 8, 9, true);
						matrix.setRegion(0, dimension - 8, 9, 8, true);
						for (var _i = 0, _a = version.alignmentPatternCenters; _i < _a.length; _i++) {
							var x = _a[_i];
							for (var _b = 0, _c = version.alignmentPatternCenters; _b < _c.length; _b++) {
								var y = _c[_b];
								if (!(x === 6 && y === 6 || x === 6 && y === dimension - 7 || x === dimension - 7 && y === 6)) matrix.setRegion(x - 2, y - 2, 5, 5, true);
							}
						}
						matrix.setRegion(6, 9, 1, dimension - 17, true);
						matrix.setRegion(9, 6, dimension - 17, 1, true);
						if (version.versionNumber > 6) {
							matrix.setRegion(dimension - 11, 0, 3, 6, true);
							matrix.setRegion(0, dimension - 11, 6, 3, true);
						}
						return matrix;
					}
					function readCodewords(matrix, version, formatInfo) {
						var dataMask = DATA_MASKS[formatInfo.dataMask];
						var dimension = matrix.height;
						var functionPatternMask = buildFunctionPatternMask(version);
						var codewords = [];
						var currentByte = 0;
						var bitsRead = 0;
						var readingUp = true;
						for (var columnIndex = dimension - 1; columnIndex > 0; columnIndex -= 2) {
							if (columnIndex === 6) columnIndex--;
							for (var i = 0; i < dimension; i++) {
								var y = readingUp ? dimension - 1 - i : i;
								for (var columnOffset = 0; columnOffset < 2; columnOffset++) {
									var x = columnIndex - columnOffset;
									if (!functionPatternMask.get(x, y)) {
										bitsRead++;
										var bit = matrix.get(x, y);
										if (dataMask({
											y,
											x
										})) bit = !bit;
										currentByte = pushBit(bit, currentByte);
										if (bitsRead === 8) {
											codewords.push(currentByte);
											bitsRead = 0;
											currentByte = 0;
										}
									}
								}
							}
							readingUp = !readingUp;
						}
						return codewords;
					}
					function readVersion(matrix) {
						var dimension = matrix.height;
						var provisionalVersion = Math.floor((dimension - 17) / 4);
						if (provisionalVersion <= 6) return version_1.VERSIONS[provisionalVersion - 1];
						var topRightVersionBits = 0;
						for (var y = 5; y >= 0; y--) for (var x = dimension - 9; x >= dimension - 11; x--) topRightVersionBits = pushBit(matrix.get(x, y), topRightVersionBits);
						var bottomLeftVersionBits = 0;
						for (var x = 5; x >= 0; x--) for (var y = dimension - 9; y >= dimension - 11; y--) bottomLeftVersionBits = pushBit(matrix.get(x, y), bottomLeftVersionBits);
						var bestDifference = 1e400;
						var bestVersion;
						for (var _i = 0, VERSIONS_1 = version_1.VERSIONS; _i < VERSIONS_1.length; _i++) {
							var version = VERSIONS_1[_i];
							if (version.infoBits === topRightVersionBits || version.infoBits === bottomLeftVersionBits) return version;
							var difference = numBitsDiffering(topRightVersionBits, version.infoBits);
							if (difference < bestDifference) {
								bestVersion = version;
								bestDifference = difference;
							}
							difference = numBitsDiffering(bottomLeftVersionBits, version.infoBits);
							if (difference < bestDifference) {
								bestVersion = version;
								bestDifference = difference;
							}
						}
						if (bestDifference <= 3) return bestVersion;
					}
					function readFormatInformation(matrix) {
						var topLeftFormatInfoBits = 0;
						for (var x = 0; x <= 8; x++) if (x !== 6) topLeftFormatInfoBits = pushBit(matrix.get(x, 8), topLeftFormatInfoBits);
						for (var y = 7; y >= 0; y--) if (y !== 6) topLeftFormatInfoBits = pushBit(matrix.get(8, y), topLeftFormatInfoBits);
						var dimension = matrix.height;
						var topRightBottomRightFormatInfoBits = 0;
						for (var y = dimension - 1; y >= dimension - 7; y--) topRightBottomRightFormatInfoBits = pushBit(matrix.get(8, y), topRightBottomRightFormatInfoBits);
						for (var x = dimension - 8; x < dimension; x++) topRightBottomRightFormatInfoBits = pushBit(matrix.get(x, 8), topRightBottomRightFormatInfoBits);
						var bestDifference = 1e400;
						var bestFormatInfo = null;
						for (var _i = 0, FORMAT_INFO_TABLE_1 = FORMAT_INFO_TABLE; _i < FORMAT_INFO_TABLE_1.length; _i++) {
							var _a = FORMAT_INFO_TABLE_1[_i], bits = _a.bits, formatInfo = _a.formatInfo;
							if (bits === topLeftFormatInfoBits || bits === topRightBottomRightFormatInfoBits) return formatInfo;
							var difference = numBitsDiffering(topLeftFormatInfoBits, bits);
							if (difference < bestDifference) {
								bestFormatInfo = formatInfo;
								bestDifference = difference;
							}
							if (topLeftFormatInfoBits !== topRightBottomRightFormatInfoBits) {
								difference = numBitsDiffering(topRightBottomRightFormatInfoBits, bits);
								if (difference < bestDifference) {
									bestFormatInfo = formatInfo;
									bestDifference = difference;
								}
							}
						}
						if (bestDifference <= 3) return bestFormatInfo;
						return null;
					}
					function getDataBlocks(codewords, version, ecLevel) {
						var ecInfo = version.errorCorrectionLevels[ecLevel];
						var dataBlocks = [];
						var totalCodewords = 0;
						ecInfo.ecBlocks.forEach(function(block) {
							for (var i = 0; i < block.numBlocks; i++) {
								dataBlocks.push({
									numDataCodewords: block.dataCodewordsPerBlock,
									codewords: []
								});
								totalCodewords += block.dataCodewordsPerBlock + ecInfo.ecCodewordsPerBlock;
							}
						});
						if (codewords.length < totalCodewords) return null;
						codewords = codewords.slice(0, totalCodewords);
						var shortBlockSize = ecInfo.ecBlocks[0].dataCodewordsPerBlock;
						for (var i = 0; i < shortBlockSize; i++) for (var _i = 0, dataBlocks_1 = dataBlocks; _i < dataBlocks_1.length; _i++) {
							var dataBlock = dataBlocks_1[_i];
							dataBlock.codewords.push(codewords.shift());
						}
						if (ecInfo.ecBlocks.length > 1) {
							var smallBlockCount = ecInfo.ecBlocks[0].numBlocks;
							var largeBlockCount = ecInfo.ecBlocks[1].numBlocks;
							for (var i = 0; i < largeBlockCount; i++) dataBlocks[smallBlockCount + i].codewords.push(codewords.shift());
						}
						while (codewords.length > 0) for (var _a = 0, dataBlocks_2 = dataBlocks; _a < dataBlocks_2.length; _a++) {
							var dataBlock = dataBlocks_2[_a];
							dataBlock.codewords.push(codewords.shift());
						}
						return dataBlocks;
					}
					function decodeMatrix(matrix) {
						var version = readVersion(matrix);
						if (!version) return null;
						var formatInfo = readFormatInformation(matrix);
						if (!formatInfo) return null;
						var dataBlocks = getDataBlocks(readCodewords(matrix, version, formatInfo), version, formatInfo.errorCorrectionLevel);
						if (!dataBlocks) return null;
						var totalBytes = dataBlocks.reduce(function(a, b) {
							return a + b.numDataCodewords;
						}, 0);
						var resultBytes = new Uint8ClampedArray(totalBytes);
						var resultIndex = 0;
						for (var _i = 0, dataBlocks_3 = dataBlocks; _i < dataBlocks_3.length; _i++) {
							var dataBlock = dataBlocks_3[_i];
							var correctedBytes = reedsolomon_1.decode(dataBlock.codewords, dataBlock.codewords.length - dataBlock.numDataCodewords);
							if (!correctedBytes) return null;
							for (var i = 0; i < dataBlock.numDataCodewords; i++) resultBytes[resultIndex++] = correctedBytes[i];
						}
						try {
							return decodeData_1.decode(resultBytes, version.versionNumber);
						} catch (_a) {
							return null;
						}
					}
					function decode(matrix) {
						if (matrix == null) return null;
						var result = decodeMatrix(matrix);
						if (result) return result;
						for (var x = 0; x < matrix.width; x++) for (var y = x + 1; y < matrix.height; y++) if (matrix.get(x, y) !== matrix.get(y, x)) {
							matrix.set(x, y, !matrix.get(x, y));
							matrix.set(y, x, !matrix.get(y, x));
						}
						return decodeMatrix(matrix);
					}
					exports.decode = decode;
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var BitStream_1 = __webpack_require__(7);
					var shiftJISTable_1 = __webpack_require__(8);
					var Mode;
					(function(Mode) {
						Mode["Numeric"] = "numeric";
						Mode["Alphanumeric"] = "alphanumeric";
						Mode["Byte"] = "byte";
						Mode["Kanji"] = "kanji";
						Mode["ECI"] = "eci";
					})(Mode = exports.Mode || (exports.Mode = {}));
					var ModeByte;
					(function(ModeByte) {
						ModeByte[ModeByte["Terminator"] = 0] = "Terminator";
						ModeByte[ModeByte["Numeric"] = 1] = "Numeric";
						ModeByte[ModeByte["Alphanumeric"] = 2] = "Alphanumeric";
						ModeByte[ModeByte["Byte"] = 4] = "Byte";
						ModeByte[ModeByte["Kanji"] = 8] = "Kanji";
						ModeByte[ModeByte["ECI"] = 7] = "ECI";
					})(ModeByte || (ModeByte = {}));
					function decodeNumeric(stream, size) {
						var bytes = [];
						var text = "";
						var characterCountSize = [
							10,
							12,
							14
						][size];
						var length = stream.readBits(characterCountSize);
						while (length >= 3) {
							var num = stream.readBits(10);
							if (num >= 1e3) throw new Error("Invalid numeric value above 999");
							var a = Math.floor(num / 100);
							var b = Math.floor(num / 10) % 10;
							var c = num % 10;
							bytes.push(48 + a, 48 + b, 48 + c);
							text += a.toString() + b.toString() + c.toString();
							length -= 3;
						}
						if (length === 2) {
							var num = stream.readBits(7);
							if (num >= 100) throw new Error("Invalid numeric value above 99");
							var a = Math.floor(num / 10);
							var b = num % 10;
							bytes.push(48 + a, 48 + b);
							text += a.toString() + b.toString();
						} else if (length === 1) {
							var num = stream.readBits(4);
							if (num >= 10) throw new Error("Invalid numeric value above 9");
							bytes.push(48 + num);
							text += num.toString();
						}
						return {
							bytes,
							text
						};
					}
					var AlphanumericCharacterCodes = [
						"0",
						"1",
						"2",
						"3",
						"4",
						"5",
						"6",
						"7",
						"8",
						"9",
						"A",
						"B",
						"C",
						"D",
						"E",
						"F",
						"G",
						"H",
						"I",
						"J",
						"K",
						"L",
						"M",
						"N",
						"O",
						"P",
						"Q",
						"R",
						"S",
						"T",
						"U",
						"V",
						"W",
						"X",
						"Y",
						"Z",
						" ",
						"$",
						"%",
						"*",
						"+",
						"-",
						".",
						"/",
						":"
					];
					function decodeAlphanumeric(stream, size) {
						var bytes = [];
						var text = "";
						var characterCountSize = [
							9,
							11,
							13
						][size];
						var length = stream.readBits(characterCountSize);
						while (length >= 2) {
							var v = stream.readBits(11);
							var a = Math.floor(v / 45);
							var b = v % 45;
							bytes.push(AlphanumericCharacterCodes[a].charCodeAt(0), AlphanumericCharacterCodes[b].charCodeAt(0));
							text += AlphanumericCharacterCodes[a] + AlphanumericCharacterCodes[b];
							length -= 2;
						}
						if (length === 1) {
							var a = stream.readBits(6);
							bytes.push(AlphanumericCharacterCodes[a].charCodeAt(0));
							text += AlphanumericCharacterCodes[a];
						}
						return {
							bytes,
							text
						};
					}
					function decodeByte(stream, size) {
						var bytes = [];
						var text = "";
						var characterCountSize = [
							8,
							16,
							16
						][size];
						var length = stream.readBits(characterCountSize);
						for (var i = 0; i < length; i++) {
							var b = stream.readBits(8);
							bytes.push(b);
						}
						try {
							text += decodeURIComponent(bytes.map(function(b) {
								return "%" + ("0" + b.toString(16)).substr(-2);
							}).join(""));
						} catch (_a) {}
						return {
							bytes,
							text
						};
					}
					function decodeKanji(stream, size) {
						var bytes = [];
						var text = "";
						var characterCountSize = [
							8,
							10,
							12
						][size];
						var length = stream.readBits(characterCountSize);
						for (var i = 0; i < length; i++) {
							var k = stream.readBits(13);
							var c = Math.floor(k / 192) << 8 | k % 192;
							if (c < 7936) c += 33088;
							else c += 49472;
							bytes.push(c >> 8, c & 255);
							text += String.fromCharCode(shiftJISTable_1.shiftJISTable[c]);
						}
						return {
							bytes,
							text
						};
					}
					function decode(data, version) {
						var _a, _b, _c, _d;
						var stream = new BitStream_1.BitStream(data);
						var size = version <= 9 ? 0 : version <= 26 ? 1 : 2;
						var result = {
							text: "",
							bytes: [],
							chunks: [],
							version
						};
						while (stream.available() >= 4) {
							var mode = stream.readBits(4);
							if (mode === ModeByte.Terminator) return result;
							else if (mode === ModeByte.ECI) {
								if (stream.readBits(1) === 0) result.chunks.push({
									type: Mode.ECI,
									assignmentNumber: stream.readBits(7)
								});
								else if (stream.readBits(1) === 0) result.chunks.push({
									type: Mode.ECI,
									assignmentNumber: stream.readBits(14)
								});
								else if (stream.readBits(1) === 0) result.chunks.push({
									type: Mode.ECI,
									assignmentNumber: stream.readBits(21)
								});
								else result.chunks.push({
									type: Mode.ECI,
									assignmentNumber: -1
								});
							} else if (mode === ModeByte.Numeric) {
								var numericResult = decodeNumeric(stream, size);
								result.text += numericResult.text;
								(_a = result.bytes).push.apply(_a, numericResult.bytes);
								result.chunks.push({
									type: Mode.Numeric,
									text: numericResult.text
								});
							} else if (mode === ModeByte.Alphanumeric) {
								var alphanumericResult = decodeAlphanumeric(stream, size);
								result.text += alphanumericResult.text;
								(_b = result.bytes).push.apply(_b, alphanumericResult.bytes);
								result.chunks.push({
									type: Mode.Alphanumeric,
									text: alphanumericResult.text
								});
							} else if (mode === ModeByte.Byte) {
								var byteResult = decodeByte(stream, size);
								result.text += byteResult.text;
								(_c = result.bytes).push.apply(_c, byteResult.bytes);
								result.chunks.push({
									type: Mode.Byte,
									bytes: byteResult.bytes,
									text: byteResult.text
								});
							} else if (mode === ModeByte.Kanji) {
								var kanjiResult = decodeKanji(stream, size);
								result.text += kanjiResult.text;
								(_d = result.bytes).push.apply(_d, kanjiResult.bytes);
								result.chunks.push({
									type: Mode.Kanji,
									bytes: kanjiResult.bytes,
									text: kanjiResult.text
								});
							}
						}
						if (stream.available() === 0 || stream.readBits(stream.available()) === 0) return result;
					}
					exports.decode = decode;
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					exports.BitStream = function() {
						function BitStream(bytes) {
							this.byteOffset = 0;
							this.bitOffset = 0;
							this.bytes = bytes;
						}
						BitStream.prototype.readBits = function(numBits) {
							if (numBits < 1 || numBits > 32 || numBits > this.available()) throw new Error("Cannot read " + numBits.toString() + " bits");
							var result = 0;
							if (this.bitOffset > 0) {
								var bitsLeft = 8 - this.bitOffset;
								var toRead = numBits < bitsLeft ? numBits : bitsLeft;
								var bitsToNotRead = bitsLeft - toRead;
								var mask = 255 >> 8 - toRead << bitsToNotRead;
								result = (this.bytes[this.byteOffset] & mask) >> bitsToNotRead;
								numBits -= toRead;
								this.bitOffset += toRead;
								if (this.bitOffset === 8) {
									this.bitOffset = 0;
									this.byteOffset++;
								}
							}
							if (numBits > 0) {
								while (numBits >= 8) {
									result = result << 8 | this.bytes[this.byteOffset] & 255;
									this.byteOffset++;
									numBits -= 8;
								}
								if (numBits > 0) {
									var bitsToNotRead = 8 - numBits;
									var mask = 255 >> bitsToNotRead << bitsToNotRead;
									result = result << numBits | (this.bytes[this.byteOffset] & mask) >> bitsToNotRead;
									this.bitOffset += numBits;
								}
							}
							return result;
						};
						BitStream.prototype.available = function() {
							return 8 * (this.bytes.length - this.byteOffset) - this.bitOffset;
						};
						return BitStream;
					}();
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					exports.shiftJISTable = {
						32: 32,
						33: 33,
						34: 34,
						35: 35,
						36: 36,
						37: 37,
						38: 38,
						39: 39,
						40: 40,
						41: 41,
						42: 42,
						43: 43,
						44: 44,
						45: 45,
						46: 46,
						47: 47,
						48: 48,
						49: 49,
						50: 50,
						51: 51,
						52: 52,
						53: 53,
						54: 54,
						55: 55,
						56: 56,
						57: 57,
						58: 58,
						59: 59,
						60: 60,
						61: 61,
						62: 62,
						63: 63,
						64: 64,
						65: 65,
						66: 66,
						67: 67,
						68: 68,
						69: 69,
						70: 70,
						71: 71,
						72: 72,
						73: 73,
						74: 74,
						75: 75,
						76: 76,
						77: 77,
						78: 78,
						79: 79,
						80: 80,
						81: 81,
						82: 82,
						83: 83,
						84: 84,
						85: 85,
						86: 86,
						87: 87,
						88: 88,
						89: 89,
						90: 90,
						91: 91,
						92: 165,
						93: 93,
						94: 94,
						95: 95,
						96: 96,
						97: 97,
						98: 98,
						99: 99,
						100: 100,
						101: 101,
						102: 102,
						103: 103,
						104: 104,
						105: 105,
						106: 106,
						107: 107,
						108: 108,
						109: 109,
						110: 110,
						111: 111,
						112: 112,
						113: 113,
						114: 114,
						115: 115,
						116: 116,
						117: 117,
						118: 118,
						119: 119,
						120: 120,
						121: 121,
						122: 122,
						123: 123,
						124: 124,
						125: 125,
						126: 8254,
						33088: 12288,
						33089: 12289,
						33090: 12290,
						33091: 65292,
						33092: 65294,
						33093: 12539,
						33094: 65306,
						33095: 65307,
						33096: 65311,
						33097: 65281,
						33098: 12443,
						33099: 12444,
						33100: 180,
						33101: 65344,
						33102: 168,
						33103: 65342,
						33104: 65507,
						33105: 65343,
						33106: 12541,
						33107: 12542,
						33108: 12445,
						33109: 12446,
						33110: 12291,
						33111: 20189,
						33112: 12293,
						33113: 12294,
						33114: 12295,
						33115: 12540,
						33116: 8213,
						33117: 8208,
						33118: 65295,
						33119: 92,
						33120: 12316,
						33121: 8214,
						33122: 65372,
						33123: 8230,
						33124: 8229,
						33125: 8216,
						33126: 8217,
						33127: 8220,
						33128: 8221,
						33129: 65288,
						33130: 65289,
						33131: 12308,
						33132: 12309,
						33133: 65339,
						33134: 65341,
						33135: 65371,
						33136: 65373,
						33137: 12296,
						33138: 12297,
						33139: 12298,
						33140: 12299,
						33141: 12300,
						33142: 12301,
						33143: 12302,
						33144: 12303,
						33145: 12304,
						33146: 12305,
						33147: 65291,
						33148: 8722,
						33149: 177,
						33150: 215,
						33152: 247,
						33153: 65309,
						33154: 8800,
						33155: 65308,
						33156: 65310,
						33157: 8806,
						33158: 8807,
						33159: 8734,
						33160: 8756,
						33161: 9794,
						33162: 9792,
						33163: 176,
						33164: 8242,
						33165: 8243,
						33166: 8451,
						33167: 65509,
						33168: 65284,
						33169: 162,
						33170: 163,
						33171: 65285,
						33172: 65283,
						33173: 65286,
						33174: 65290,
						33175: 65312,
						33176: 167,
						33177: 9734,
						33178: 9733,
						33179: 9675,
						33180: 9679,
						33181: 9678,
						33182: 9671,
						33183: 9670,
						33184: 9633,
						33185: 9632,
						33186: 9651,
						33187: 9650,
						33188: 9661,
						33189: 9660,
						33190: 8251,
						33191: 12306,
						33192: 8594,
						33193: 8592,
						33194: 8593,
						33195: 8595,
						33196: 12307,
						33208: 8712,
						33209: 8715,
						33210: 8838,
						33211: 8839,
						33212: 8834,
						33213: 8835,
						33214: 8746,
						33215: 8745,
						33224: 8743,
						33225: 8744,
						33226: 172,
						33227: 8658,
						33228: 8660,
						33229: 8704,
						33230: 8707,
						33242: 8736,
						33243: 8869,
						33244: 8978,
						33245: 8706,
						33246: 8711,
						33247: 8801,
						33248: 8786,
						33249: 8810,
						33250: 8811,
						33251: 8730,
						33252: 8765,
						33253: 8733,
						33254: 8757,
						33255: 8747,
						33256: 8748,
						33264: 8491,
						33265: 8240,
						33266: 9839,
						33267: 9837,
						33268: 9834,
						33269: 8224,
						33270: 8225,
						33271: 182,
						33276: 9711,
						33359: 65296,
						33360: 65297,
						33361: 65298,
						33362: 65299,
						33363: 65300,
						33364: 65301,
						33365: 65302,
						33366: 65303,
						33367: 65304,
						33368: 65305,
						33376: 65313,
						33377: 65314,
						33378: 65315,
						33379: 65316,
						33380: 65317,
						33381: 65318,
						33382: 65319,
						33383: 65320,
						33384: 65321,
						33385: 65322,
						33386: 65323,
						33387: 65324,
						33388: 65325,
						33389: 65326,
						33390: 65327,
						33391: 65328,
						33392: 65329,
						33393: 65330,
						33394: 65331,
						33395: 65332,
						33396: 65333,
						33397: 65334,
						33398: 65335,
						33399: 65336,
						33400: 65337,
						33401: 65338,
						33409: 65345,
						33410: 65346,
						33411: 65347,
						33412: 65348,
						33413: 65349,
						33414: 65350,
						33415: 65351,
						33416: 65352,
						33417: 65353,
						33418: 65354,
						33419: 65355,
						33420: 65356,
						33421: 65357,
						33422: 65358,
						33423: 65359,
						33424: 65360,
						33425: 65361,
						33426: 65362,
						33427: 65363,
						33428: 65364,
						33429: 65365,
						33430: 65366,
						33431: 65367,
						33432: 65368,
						33433: 65369,
						33434: 65370,
						33439: 12353,
						33440: 12354,
						33441: 12355,
						33442: 12356,
						33443: 12357,
						33444: 12358,
						33445: 12359,
						33446: 12360,
						33447: 12361,
						33448: 12362,
						33449: 12363,
						33450: 12364,
						33451: 12365,
						33452: 12366,
						33453: 12367,
						33454: 12368,
						33455: 12369,
						33456: 12370,
						33457: 12371,
						33458: 12372,
						33459: 12373,
						33460: 12374,
						33461: 12375,
						33462: 12376,
						33463: 12377,
						33464: 12378,
						33465: 12379,
						33466: 12380,
						33467: 12381,
						33468: 12382,
						33469: 12383,
						33470: 12384,
						33471: 12385,
						33472: 12386,
						33473: 12387,
						33474: 12388,
						33475: 12389,
						33476: 12390,
						33477: 12391,
						33478: 12392,
						33479: 12393,
						33480: 12394,
						33481: 12395,
						33482: 12396,
						33483: 12397,
						33484: 12398,
						33485: 12399,
						33486: 12400,
						33487: 12401,
						33488: 12402,
						33489: 12403,
						33490: 12404,
						33491: 12405,
						33492: 12406,
						33493: 12407,
						33494: 12408,
						33495: 12409,
						33496: 12410,
						33497: 12411,
						33498: 12412,
						33499: 12413,
						33500: 12414,
						33501: 12415,
						33502: 12416,
						33503: 12417,
						33504: 12418,
						33505: 12419,
						33506: 12420,
						33507: 12421,
						33508: 12422,
						33509: 12423,
						33510: 12424,
						33511: 12425,
						33512: 12426,
						33513: 12427,
						33514: 12428,
						33515: 12429,
						33516: 12430,
						33517: 12431,
						33518: 12432,
						33519: 12433,
						33520: 12434,
						33521: 12435,
						33600: 12449,
						33601: 12450,
						33602: 12451,
						33603: 12452,
						33604: 12453,
						33605: 12454,
						33606: 12455,
						33607: 12456,
						33608: 12457,
						33609: 12458,
						33610: 12459,
						33611: 12460,
						33612: 12461,
						33613: 12462,
						33614: 12463,
						33615: 12464,
						33616: 12465,
						33617: 12466,
						33618: 12467,
						33619: 12468,
						33620: 12469,
						33621: 12470,
						33622: 12471,
						33623: 12472,
						33624: 12473,
						33625: 12474,
						33626: 12475,
						33627: 12476,
						33628: 12477,
						33629: 12478,
						33630: 12479,
						33631: 12480,
						33632: 12481,
						33633: 12482,
						33634: 12483,
						33635: 12484,
						33636: 12485,
						33637: 12486,
						33638: 12487,
						33639: 12488,
						33640: 12489,
						33641: 12490,
						33642: 12491,
						33643: 12492,
						33644: 12493,
						33645: 12494,
						33646: 12495,
						33647: 12496,
						33648: 12497,
						33649: 12498,
						33650: 12499,
						33651: 12500,
						33652: 12501,
						33653: 12502,
						33654: 12503,
						33655: 12504,
						33656: 12505,
						33657: 12506,
						33658: 12507,
						33659: 12508,
						33660: 12509,
						33661: 12510,
						33662: 12511,
						33664: 12512,
						33665: 12513,
						33666: 12514,
						33667: 12515,
						33668: 12516,
						33669: 12517,
						33670: 12518,
						33671: 12519,
						33672: 12520,
						33673: 12521,
						33674: 12522,
						33675: 12523,
						33676: 12524,
						33677: 12525,
						33678: 12526,
						33679: 12527,
						33680: 12528,
						33681: 12529,
						33682: 12530,
						33683: 12531,
						33684: 12532,
						33685: 12533,
						33686: 12534,
						33695: 913,
						33696: 914,
						33697: 915,
						33698: 916,
						33699: 917,
						33700: 918,
						33701: 919,
						33702: 920,
						33703: 921,
						33704: 922,
						33705: 923,
						33706: 924,
						33707: 925,
						33708: 926,
						33709: 927,
						33710: 928,
						33711: 929,
						33712: 931,
						33713: 932,
						33714: 933,
						33715: 934,
						33716: 935,
						33717: 936,
						33718: 937,
						33727: 945,
						33728: 946,
						33729: 947,
						33730: 948,
						33731: 949,
						33732: 950,
						33733: 951,
						33734: 952,
						33735: 953,
						33736: 954,
						33737: 955,
						33738: 956,
						33739: 957,
						33740: 958,
						33741: 959,
						33742: 960,
						33743: 961,
						33744: 963,
						33745: 964,
						33746: 965,
						33747: 966,
						33748: 967,
						33749: 968,
						33750: 969,
						33856: 1040,
						33857: 1041,
						33858: 1042,
						33859: 1043,
						33860: 1044,
						33861: 1045,
						33862: 1025,
						33863: 1046,
						33864: 1047,
						33865: 1048,
						33866: 1049,
						33867: 1050,
						33868: 1051,
						33869: 1052,
						33870: 1053,
						33871: 1054,
						33872: 1055,
						33873: 1056,
						33874: 1057,
						33875: 1058,
						33876: 1059,
						33877: 1060,
						33878: 1061,
						33879: 1062,
						33880: 1063,
						33881: 1064,
						33882: 1065,
						33883: 1066,
						33884: 1067,
						33885: 1068,
						33886: 1069,
						33887: 1070,
						33888: 1071,
						33904: 1072,
						33905: 1073,
						33906: 1074,
						33907: 1075,
						33908: 1076,
						33909: 1077,
						33910: 1105,
						33911: 1078,
						33912: 1079,
						33913: 1080,
						33914: 1081,
						33915: 1082,
						33916: 1083,
						33917: 1084,
						33918: 1085,
						33920: 1086,
						33921: 1087,
						33922: 1088,
						33923: 1089,
						33924: 1090,
						33925: 1091,
						33926: 1092,
						33927: 1093,
						33928: 1094,
						33929: 1095,
						33930: 1096,
						33931: 1097,
						33932: 1098,
						33933: 1099,
						33934: 1100,
						33935: 1101,
						33936: 1102,
						33937: 1103,
						33951: 9472,
						33952: 9474,
						33953: 9484,
						33954: 9488,
						33955: 9496,
						33956: 9492,
						33957: 9500,
						33958: 9516,
						33959: 9508,
						33960: 9524,
						33961: 9532,
						33962: 9473,
						33963: 9475,
						33964: 9487,
						33965: 9491,
						33966: 9499,
						33967: 9495,
						33968: 9507,
						33969: 9523,
						33970: 9515,
						33971: 9531,
						33972: 9547,
						33973: 9504,
						33974: 9519,
						33975: 9512,
						33976: 9527,
						33977: 9535,
						33978: 9501,
						33979: 9520,
						33980: 9509,
						33981: 9528,
						33982: 9538,
						34975: 20124,
						34976: 21782,
						34977: 23043,
						34978: 38463,
						34979: 21696,
						34980: 24859,
						34981: 25384,
						34982: 23030,
						34983: 36898,
						34984: 33909,
						34985: 33564,
						34986: 31312,
						34987: 24746,
						34988: 25569,
						34989: 28197,
						34990: 26093,
						34991: 33894,
						34992: 33446,
						34993: 39925,
						34994: 26771,
						34995: 22311,
						34996: 26017,
						34997: 25201,
						34998: 23451,
						34999: 22992,
						35e3: 34427,
						35001: 39156,
						35002: 32098,
						35003: 32190,
						35004: 39822,
						35005: 25110,
						35006: 31903,
						35007: 34999,
						35008: 23433,
						35009: 24245,
						35010: 25353,
						35011: 26263,
						35012: 26696,
						35013: 38343,
						35014: 38797,
						35015: 26447,
						35016: 20197,
						35017: 20234,
						35018: 20301,
						35019: 20381,
						35020: 20553,
						35021: 22258,
						35022: 22839,
						35023: 22996,
						35024: 23041,
						35025: 23561,
						35026: 24799,
						35027: 24847,
						35028: 24944,
						35029: 26131,
						35030: 26885,
						35031: 28858,
						35032: 30031,
						35033: 30064,
						35034: 31227,
						35035: 32173,
						35036: 32239,
						35037: 32963,
						35038: 33806,
						35039: 34915,
						35040: 35586,
						35041: 36949,
						35042: 36986,
						35043: 21307,
						35044: 20117,
						35045: 20133,
						35046: 22495,
						35047: 32946,
						35048: 37057,
						35049: 30959,
						35050: 19968,
						35051: 22769,
						35052: 28322,
						35053: 36920,
						35054: 31282,
						35055: 33576,
						35056: 33419,
						35057: 39983,
						35058: 20801,
						35059: 21360,
						35060: 21693,
						35061: 21729,
						35062: 22240,
						35063: 23035,
						35064: 24341,
						35065: 39154,
						35066: 28139,
						35067: 32996,
						35068: 34093,
						35136: 38498,
						35137: 38512,
						35138: 38560,
						35139: 38907,
						35140: 21515,
						35141: 21491,
						35142: 23431,
						35143: 28879,
						35144: 32701,
						35145: 36802,
						35146: 38632,
						35147: 21359,
						35148: 40284,
						35149: 31418,
						35150: 19985,
						35151: 30867,
						35152: 33276,
						35153: 28198,
						35154: 22040,
						35155: 21764,
						35156: 27421,
						35157: 34074,
						35158: 39995,
						35159: 23013,
						35160: 21417,
						35161: 28006,
						35162: 29916,
						35163: 38287,
						35164: 22082,
						35165: 20113,
						35166: 36939,
						35167: 38642,
						35168: 33615,
						35169: 39180,
						35170: 21473,
						35171: 21942,
						35172: 23344,
						35173: 24433,
						35174: 26144,
						35175: 26355,
						35176: 26628,
						35177: 27704,
						35178: 27891,
						35179: 27945,
						35180: 29787,
						35181: 30408,
						35182: 31310,
						35183: 38964,
						35184: 33521,
						35185: 34907,
						35186: 35424,
						35187: 37613,
						35188: 28082,
						35189: 30123,
						35190: 30410,
						35191: 39365,
						35192: 24742,
						35193: 35585,
						35194: 36234,
						35195: 38322,
						35196: 27022,
						35197: 21421,
						35198: 20870,
						35200: 22290,
						35201: 22576,
						35202: 22852,
						35203: 23476,
						35204: 24310,
						35205: 24616,
						35206: 25513,
						35207: 25588,
						35208: 27839,
						35209: 28436,
						35210: 28814,
						35211: 28948,
						35212: 29017,
						35213: 29141,
						35214: 29503,
						35215: 32257,
						35216: 33398,
						35217: 33489,
						35218: 34199,
						35219: 36960,
						35220: 37467,
						35221: 40219,
						35222: 22633,
						35223: 26044,
						35224: 27738,
						35225: 29989,
						35226: 20985,
						35227: 22830,
						35228: 22885,
						35229: 24448,
						35230: 24540,
						35231: 25276,
						35232: 26106,
						35233: 27178,
						35234: 27431,
						35235: 27572,
						35236: 29579,
						35237: 32705,
						35238: 35158,
						35239: 40236,
						35240: 40206,
						35241: 40644,
						35242: 23713,
						35243: 27798,
						35244: 33659,
						35245: 20740,
						35246: 23627,
						35247: 25014,
						35248: 33222,
						35249: 26742,
						35250: 29281,
						35251: 20057,
						35252: 20474,
						35253: 21368,
						35254: 24681,
						35255: 28201,
						35256: 31311,
						35257: 38899,
						35258: 19979,
						35259: 21270,
						35260: 20206,
						35261: 20309,
						35262: 20285,
						35263: 20385,
						35264: 20339,
						35265: 21152,
						35266: 21487,
						35267: 22025,
						35268: 22799,
						35269: 23233,
						35270: 23478,
						35271: 23521,
						35272: 31185,
						35273: 26247,
						35274: 26524,
						35275: 26550,
						35276: 27468,
						35277: 27827,
						35278: 28779,
						35279: 29634,
						35280: 31117,
						35281: 31166,
						35282: 31292,
						35283: 31623,
						35284: 33457,
						35285: 33499,
						35286: 33540,
						35287: 33655,
						35288: 33775,
						35289: 33747,
						35290: 34662,
						35291: 35506,
						35292: 22057,
						35293: 36008,
						35294: 36838,
						35295: 36942,
						35296: 38686,
						35297: 34442,
						35298: 20420,
						35299: 23784,
						35300: 25105,
						35301: 29273,
						35302: 30011,
						35303: 33253,
						35304: 33469,
						35305: 34558,
						35306: 36032,
						35307: 38597,
						35308: 39187,
						35309: 39381,
						35310: 20171,
						35311: 20250,
						35312: 35299,
						35313: 22238,
						35314: 22602,
						35315: 22730,
						35316: 24315,
						35317: 24555,
						35318: 24618,
						35319: 24724,
						35320: 24674,
						35321: 25040,
						35322: 25106,
						35323: 25296,
						35324: 25913,
						35392: 39745,
						35393: 26214,
						35394: 26800,
						35395: 28023,
						35396: 28784,
						35397: 30028,
						35398: 30342,
						35399: 32117,
						35400: 33445,
						35401: 34809,
						35402: 38283,
						35403: 38542,
						35404: 35997,
						35405: 20977,
						35406: 21182,
						35407: 22806,
						35408: 21683,
						35409: 23475,
						35410: 23830,
						35411: 24936,
						35412: 27010,
						35413: 28079,
						35414: 30861,
						35415: 33995,
						35416: 34903,
						35417: 35442,
						35418: 37799,
						35419: 39608,
						35420: 28012,
						35421: 39336,
						35422: 34521,
						35423: 22435,
						35424: 26623,
						35425: 34510,
						35426: 37390,
						35427: 21123,
						35428: 22151,
						35429: 21508,
						35430: 24275,
						35431: 25313,
						35432: 25785,
						35433: 26684,
						35434: 26680,
						35435: 27579,
						35436: 29554,
						35437: 30906,
						35438: 31339,
						35439: 35226,
						35440: 35282,
						35441: 36203,
						35442: 36611,
						35443: 37101,
						35444: 38307,
						35445: 38548,
						35446: 38761,
						35447: 23398,
						35448: 23731,
						35449: 27005,
						35450: 38989,
						35451: 38990,
						35452: 25499,
						35453: 31520,
						35454: 27179,
						35456: 27263,
						35457: 26806,
						35458: 39949,
						35459: 28511,
						35460: 21106,
						35461: 21917,
						35462: 24688,
						35463: 25324,
						35464: 27963,
						35465: 28167,
						35466: 28369,
						35467: 33883,
						35468: 35088,
						35469: 36676,
						35470: 19988,
						35471: 39993,
						35472: 21494,
						35473: 26907,
						35474: 27194,
						35475: 38788,
						35476: 26666,
						35477: 20828,
						35478: 31427,
						35479: 33970,
						35480: 37340,
						35481: 37772,
						35482: 22107,
						35483: 40232,
						35484: 26658,
						35485: 33541,
						35486: 33841,
						35487: 31909,
						35488: 21e3,
						35489: 33477,
						35490: 29926,
						35491: 20094,
						35492: 20355,
						35493: 20896,
						35494: 23506,
						35495: 21002,
						35496: 21208,
						35497: 21223,
						35498: 24059,
						35499: 21914,
						35500: 22570,
						35501: 23014,
						35502: 23436,
						35503: 23448,
						35504: 23515,
						35505: 24178,
						35506: 24185,
						35507: 24739,
						35508: 24863,
						35509: 24931,
						35510: 25022,
						35511: 25563,
						35512: 25954,
						35513: 26577,
						35514: 26707,
						35515: 26874,
						35516: 27454,
						35517: 27475,
						35518: 27735,
						35519: 28450,
						35520: 28567,
						35521: 28485,
						35522: 29872,
						35523: 29976,
						35524: 30435,
						35525: 30475,
						35526: 31487,
						35527: 31649,
						35528: 31777,
						35529: 32233,
						35530: 32566,
						35531: 32752,
						35532: 32925,
						35533: 33382,
						35534: 33694,
						35535: 35251,
						35536: 35532,
						35537: 36011,
						35538: 36996,
						35539: 37969,
						35540: 38291,
						35541: 38289,
						35542: 38306,
						35543: 38501,
						35544: 38867,
						35545: 39208,
						35546: 33304,
						35547: 20024,
						35548: 21547,
						35549: 23736,
						35550: 24012,
						35551: 29609,
						35552: 30284,
						35553: 30524,
						35554: 23721,
						35555: 32747,
						35556: 36107,
						35557: 38593,
						35558: 38929,
						35559: 38996,
						35560: 39e3,
						35561: 20225,
						35562: 20238,
						35563: 21361,
						35564: 21916,
						35565: 22120,
						35566: 22522,
						35567: 22855,
						35568: 23305,
						35569: 23492,
						35570: 23696,
						35571: 24076,
						35572: 24190,
						35573: 24524,
						35574: 25582,
						35575: 26426,
						35576: 26071,
						35577: 26082,
						35578: 26399,
						35579: 26827,
						35580: 26820,
						35648: 27231,
						35649: 24112,
						35650: 27589,
						35651: 27671,
						35652: 27773,
						35653: 30079,
						35654: 31048,
						35655: 23395,
						35656: 31232,
						35657: 32e3,
						35658: 24509,
						35659: 35215,
						35660: 35352,
						35661: 36020,
						35662: 36215,
						35663: 36556,
						35664: 36637,
						35665: 39138,
						35666: 39438,
						35667: 39740,
						35668: 20096,
						35669: 20605,
						35670: 20736,
						35671: 22931,
						35672: 23452,
						35673: 25135,
						35674: 25216,
						35675: 25836,
						35676: 27450,
						35677: 29344,
						35678: 30097,
						35679: 31047,
						35680: 32681,
						35681: 34811,
						35682: 35516,
						35683: 35696,
						35684: 25516,
						35685: 33738,
						35686: 38816,
						35687: 21513,
						35688: 21507,
						35689: 21931,
						35690: 26708,
						35691: 27224,
						35692: 35440,
						35693: 30759,
						35694: 26485,
						35695: 40653,
						35696: 21364,
						35697: 23458,
						35698: 33050,
						35699: 34384,
						35700: 36870,
						35701: 19992,
						35702: 20037,
						35703: 20167,
						35704: 20241,
						35705: 21450,
						35706: 21560,
						35707: 23470,
						35708: 24339,
						35709: 24613,
						35710: 25937,
						35712: 26429,
						35713: 27714,
						35714: 27762,
						35715: 27875,
						35716: 28792,
						35717: 29699,
						35718: 31350,
						35719: 31406,
						35720: 31496,
						35721: 32026,
						35722: 31998,
						35723: 32102,
						35724: 26087,
						35725: 29275,
						35726: 21435,
						35727: 23621,
						35728: 24040,
						35729: 25298,
						35730: 25312,
						35731: 25369,
						35732: 28192,
						35733: 34394,
						35734: 35377,
						35735: 36317,
						35736: 37624,
						35737: 28417,
						35738: 31142,
						35739: 39770,
						35740: 20136,
						35741: 20139,
						35742: 20140,
						35743: 20379,
						35744: 20384,
						35745: 20689,
						35746: 20807,
						35747: 31478,
						35748: 20849,
						35749: 20982,
						35750: 21332,
						35751: 21281,
						35752: 21375,
						35753: 21483,
						35754: 21932,
						35755: 22659,
						35756: 23777,
						35757: 24375,
						35758: 24394,
						35759: 24623,
						35760: 24656,
						35761: 24685,
						35762: 25375,
						35763: 25945,
						35764: 27211,
						35765: 27841,
						35766: 29378,
						35767: 29421,
						35768: 30703,
						35769: 33016,
						35770: 33029,
						35771: 33288,
						35772: 34126,
						35773: 37111,
						35774: 37857,
						35775: 38911,
						35776: 39255,
						35777: 39514,
						35778: 20208,
						35779: 20957,
						35780: 23597,
						35781: 26241,
						35782: 26989,
						35783: 23616,
						35784: 26354,
						35785: 26997,
						35786: 29577,
						35787: 26704,
						35788: 31873,
						35789: 20677,
						35790: 21220,
						35791: 22343,
						35792: 24062,
						35793: 37670,
						35794: 26020,
						35795: 27427,
						35796: 27453,
						35797: 29748,
						35798: 31105,
						35799: 31165,
						35800: 31563,
						35801: 32202,
						35802: 33465,
						35803: 33740,
						35804: 34943,
						35805: 35167,
						35806: 35641,
						35807: 36817,
						35808: 37329,
						35809: 21535,
						35810: 37504,
						35811: 20061,
						35812: 20534,
						35813: 21477,
						35814: 21306,
						35815: 29399,
						35816: 29590,
						35817: 30697,
						35818: 33510,
						35819: 36527,
						35820: 39366,
						35821: 39368,
						35822: 39378,
						35823: 20855,
						35824: 24858,
						35825: 34398,
						35826: 21936,
						35827: 31354,
						35828: 20598,
						35829: 23507,
						35830: 36935,
						35831: 38533,
						35832: 20018,
						35833: 27355,
						35834: 37351,
						35835: 23633,
						35836: 23624,
						35904: 25496,
						35905: 31391,
						35906: 27795,
						35907: 38772,
						35908: 36705,
						35909: 31402,
						35910: 29066,
						35911: 38536,
						35912: 31874,
						35913: 26647,
						35914: 32368,
						35915: 26705,
						35916: 37740,
						35917: 21234,
						35918: 21531,
						35919: 34219,
						35920: 35347,
						35921: 32676,
						35922: 36557,
						35923: 37089,
						35924: 21350,
						35925: 34952,
						35926: 31041,
						35927: 20418,
						35928: 20670,
						35929: 21009,
						35930: 20804,
						35931: 21843,
						35932: 22317,
						35933: 29674,
						35934: 22411,
						35935: 22865,
						35936: 24418,
						35937: 24452,
						35938: 24693,
						35939: 24950,
						35940: 24935,
						35941: 25001,
						35942: 25522,
						35943: 25658,
						35944: 25964,
						35945: 26223,
						35946: 26690,
						35947: 28179,
						35948: 30054,
						35949: 31293,
						35950: 31995,
						35951: 32076,
						35952: 32153,
						35953: 32331,
						35954: 32619,
						35955: 33550,
						35956: 33610,
						35957: 34509,
						35958: 35336,
						35959: 35427,
						35960: 35686,
						35961: 36605,
						35962: 38938,
						35963: 40335,
						35964: 33464,
						35965: 36814,
						35966: 39912,
						35968: 21127,
						35969: 25119,
						35970: 25731,
						35971: 28608,
						35972: 38553,
						35973: 26689,
						35974: 20625,
						35975: 27424,
						35976: 27770,
						35977: 28500,
						35978: 31348,
						35979: 32080,
						35980: 34880,
						35981: 35363,
						35982: 26376,
						35983: 20214,
						35984: 20537,
						35985: 20518,
						35986: 20581,
						35987: 20860,
						35988: 21048,
						35989: 21091,
						35990: 21927,
						35991: 22287,
						35992: 22533,
						35993: 23244,
						35994: 24314,
						35995: 25010,
						35996: 25080,
						35997: 25331,
						35998: 25458,
						35999: 26908,
						36e3: 27177,
						36001: 29309,
						36002: 29356,
						36003: 29486,
						36004: 30740,
						36005: 30831,
						36006: 32121,
						36007: 30476,
						36008: 32937,
						36009: 35211,
						36010: 35609,
						36011: 36066,
						36012: 36562,
						36013: 36963,
						36014: 37749,
						36015: 38522,
						36016: 38997,
						36017: 39443,
						36018: 40568,
						36019: 20803,
						36020: 21407,
						36021: 21427,
						36022: 24187,
						36023: 24358,
						36024: 28187,
						36025: 28304,
						36026: 29572,
						36027: 29694,
						36028: 32067,
						36029: 33335,
						36030: 35328,
						36031: 35578,
						36032: 38480,
						36033: 20046,
						36034: 20491,
						36035: 21476,
						36036: 21628,
						36037: 22266,
						36038: 22993,
						36039: 23396,
						36040: 24049,
						36041: 24235,
						36042: 24359,
						36043: 25144,
						36044: 25925,
						36045: 26543,
						36046: 28246,
						36047: 29392,
						36048: 31946,
						36049: 34996,
						36050: 32929,
						36051: 32993,
						36052: 33776,
						36053: 34382,
						36054: 35463,
						36055: 36328,
						36056: 37431,
						36057: 38599,
						36058: 39015,
						36059: 40723,
						36060: 20116,
						36061: 20114,
						36062: 20237,
						36063: 21320,
						36064: 21577,
						36065: 21566,
						36066: 23087,
						36067: 24460,
						36068: 24481,
						36069: 24735,
						36070: 26791,
						36071: 27278,
						36072: 29786,
						36073: 30849,
						36074: 35486,
						36075: 35492,
						36076: 35703,
						36077: 37264,
						36078: 20062,
						36079: 39881,
						36080: 20132,
						36081: 20348,
						36082: 20399,
						36083: 20505,
						36084: 20502,
						36085: 20809,
						36086: 20844,
						36087: 21151,
						36088: 21177,
						36089: 21246,
						36090: 21402,
						36091: 21475,
						36092: 21521,
						36160: 21518,
						36161: 21897,
						36162: 22353,
						36163: 22434,
						36164: 22909,
						36165: 23380,
						36166: 23389,
						36167: 23439,
						36168: 24037,
						36169: 24039,
						36170: 24055,
						36171: 24184,
						36172: 24195,
						36173: 24218,
						36174: 24247,
						36175: 24344,
						36176: 24658,
						36177: 24908,
						36178: 25239,
						36179: 25304,
						36180: 25511,
						36181: 25915,
						36182: 26114,
						36183: 26179,
						36184: 26356,
						36185: 26477,
						36186: 26657,
						36187: 26775,
						36188: 27083,
						36189: 27743,
						36190: 27946,
						36191: 28009,
						36192: 28207,
						36193: 28317,
						36194: 30002,
						36195: 30343,
						36196: 30828,
						36197: 31295,
						36198: 31968,
						36199: 32005,
						36200: 32024,
						36201: 32094,
						36202: 32177,
						36203: 32789,
						36204: 32771,
						36205: 32943,
						36206: 32945,
						36207: 33108,
						36208: 33167,
						36209: 33322,
						36210: 33618,
						36211: 34892,
						36212: 34913,
						36213: 35611,
						36214: 36002,
						36215: 36092,
						36216: 37066,
						36217: 37237,
						36218: 37489,
						36219: 30783,
						36220: 37628,
						36221: 38308,
						36222: 38477,
						36224: 38917,
						36225: 39321,
						36226: 39640,
						36227: 40251,
						36228: 21083,
						36229: 21163,
						36230: 21495,
						36231: 21512,
						36232: 22741,
						36233: 25335,
						36234: 28640,
						36235: 35946,
						36236: 36703,
						36237: 40633,
						36238: 20811,
						36239: 21051,
						36240: 21578,
						36241: 22269,
						36242: 31296,
						36243: 37239,
						36244: 40288,
						36245: 40658,
						36246: 29508,
						36247: 28425,
						36248: 33136,
						36249: 29969,
						36250: 24573,
						36251: 24794,
						36252: 39592,
						36253: 29403,
						36254: 36796,
						36255: 27492,
						36256: 38915,
						36257: 20170,
						36258: 22256,
						36259: 22372,
						36260: 22718,
						36261: 23130,
						36262: 24680,
						36263: 25031,
						36264: 26127,
						36265: 26118,
						36266: 26681,
						36267: 26801,
						36268: 28151,
						36269: 30165,
						36270: 32058,
						36271: 33390,
						36272: 39746,
						36273: 20123,
						36274: 20304,
						36275: 21449,
						36276: 21766,
						36277: 23919,
						36278: 24038,
						36279: 24046,
						36280: 26619,
						36281: 27801,
						36282: 29811,
						36283: 30722,
						36284: 35408,
						36285: 37782,
						36286: 35039,
						36287: 22352,
						36288: 24231,
						36289: 25387,
						36290: 20661,
						36291: 20652,
						36292: 20877,
						36293: 26368,
						36294: 21705,
						36295: 22622,
						36296: 22971,
						36297: 23472,
						36298: 24425,
						36299: 25165,
						36300: 25505,
						36301: 26685,
						36302: 27507,
						36303: 28168,
						36304: 28797,
						36305: 37319,
						36306: 29312,
						36307: 30741,
						36308: 30758,
						36309: 31085,
						36310: 25998,
						36311: 32048,
						36312: 33756,
						36313: 35009,
						36314: 36617,
						36315: 38555,
						36316: 21092,
						36317: 22312,
						36318: 26448,
						36319: 32618,
						36320: 36001,
						36321: 20916,
						36322: 22338,
						36323: 38442,
						36324: 22586,
						36325: 27018,
						36326: 32948,
						36327: 21682,
						36328: 23822,
						36329: 22524,
						36330: 30869,
						36331: 40442,
						36332: 20316,
						36333: 21066,
						36334: 21643,
						36335: 25662,
						36336: 26152,
						36337: 26388,
						36338: 26613,
						36339: 31364,
						36340: 31574,
						36341: 32034,
						36342: 37679,
						36343: 26716,
						36344: 39853,
						36345: 31545,
						36346: 21273,
						36347: 20874,
						36348: 21047,
						36416: 23519,
						36417: 25334,
						36418: 25774,
						36419: 25830,
						36420: 26413,
						36421: 27578,
						36422: 34217,
						36423: 38609,
						36424: 30352,
						36425: 39894,
						36426: 25420,
						36427: 37638,
						36428: 39851,
						36429: 30399,
						36430: 26194,
						36431: 19977,
						36432: 20632,
						36433: 21442,
						36434: 23665,
						36435: 24808,
						36436: 25746,
						36437: 25955,
						36438: 26719,
						36439: 29158,
						36440: 29642,
						36441: 29987,
						36442: 31639,
						36443: 32386,
						36444: 34453,
						36445: 35715,
						36446: 36059,
						36447: 37240,
						36448: 39184,
						36449: 26028,
						36450: 26283,
						36451: 27531,
						36452: 20181,
						36453: 20180,
						36454: 20282,
						36455: 20351,
						36456: 21050,
						36457: 21496,
						36458: 21490,
						36459: 21987,
						36460: 22235,
						36461: 22763,
						36462: 22987,
						36463: 22985,
						36464: 23039,
						36465: 23376,
						36466: 23629,
						36467: 24066,
						36468: 24107,
						36469: 24535,
						36470: 24605,
						36471: 25351,
						36472: 25903,
						36473: 23388,
						36474: 26031,
						36475: 26045,
						36476: 26088,
						36477: 26525,
						36478: 27490,
						36480: 27515,
						36481: 27663,
						36482: 29509,
						36483: 31049,
						36484: 31169,
						36485: 31992,
						36486: 32025,
						36487: 32043,
						36488: 32930,
						36489: 33026,
						36490: 33267,
						36491: 35222,
						36492: 35422,
						36493: 35433,
						36494: 35430,
						36495: 35468,
						36496: 35566,
						36497: 36039,
						36498: 36060,
						36499: 38604,
						36500: 39164,
						36501: 27503,
						36502: 20107,
						36503: 20284,
						36504: 20365,
						36505: 20816,
						36506: 23383,
						36507: 23546,
						36508: 24904,
						36509: 25345,
						36510: 26178,
						36511: 27425,
						36512: 28363,
						36513: 27835,
						36514: 29246,
						36515: 29885,
						36516: 30164,
						36517: 30913,
						36518: 31034,
						36519: 32780,
						36520: 32819,
						36521: 33258,
						36522: 33940,
						36523: 36766,
						36524: 27728,
						36525: 40575,
						36526: 24335,
						36527: 35672,
						36528: 40235,
						36529: 31482,
						36530: 36600,
						36531: 23437,
						36532: 38635,
						36533: 19971,
						36534: 21489,
						36535: 22519,
						36536: 22833,
						36537: 23241,
						36538: 23460,
						36539: 24713,
						36540: 28287,
						36541: 28422,
						36542: 30142,
						36543: 36074,
						36544: 23455,
						36545: 34048,
						36546: 31712,
						36547: 20594,
						36548: 26612,
						36549: 33437,
						36550: 23649,
						36551: 34122,
						36552: 32286,
						36553: 33294,
						36554: 20889,
						36555: 23556,
						36556: 25448,
						36557: 36198,
						36558: 26012,
						36559: 29038,
						36560: 31038,
						36561: 32023,
						36562: 32773,
						36563: 35613,
						36564: 36554,
						36565: 36974,
						36566: 34503,
						36567: 37034,
						36568: 20511,
						36569: 21242,
						36570: 23610,
						36571: 26451,
						36572: 28796,
						36573: 29237,
						36574: 37196,
						36575: 37320,
						36576: 37675,
						36577: 33509,
						36578: 23490,
						36579: 24369,
						36580: 24825,
						36581: 20027,
						36582: 21462,
						36583: 23432,
						36584: 25163,
						36585: 26417,
						36586: 27530,
						36587: 29417,
						36588: 29664,
						36589: 31278,
						36590: 33131,
						36591: 36259,
						36592: 37202,
						36593: 39318,
						36594: 20754,
						36595: 21463,
						36596: 21610,
						36597: 23551,
						36598: 25480,
						36599: 27193,
						36600: 32172,
						36601: 38656,
						36602: 22234,
						36603: 21454,
						36604: 21608,
						36672: 23447,
						36673: 23601,
						36674: 24030,
						36675: 20462,
						36676: 24833,
						36677: 25342,
						36678: 27954,
						36679: 31168,
						36680: 31179,
						36681: 32066,
						36682: 32333,
						36683: 32722,
						36684: 33261,
						36685: 33311,
						36686: 33936,
						36687: 34886,
						36688: 35186,
						36689: 35728,
						36690: 36468,
						36691: 36655,
						36692: 36913,
						36693: 37195,
						36694: 37228,
						36695: 38598,
						36696: 37276,
						36697: 20160,
						36698: 20303,
						36699: 20805,
						36700: 21313,
						36701: 24467,
						36702: 25102,
						36703: 26580,
						36704: 27713,
						36705: 28171,
						36706: 29539,
						36707: 32294,
						36708: 37325,
						36709: 37507,
						36710: 21460,
						36711: 22809,
						36712: 23487,
						36713: 28113,
						36714: 31069,
						36715: 32302,
						36716: 31899,
						36717: 22654,
						36718: 29087,
						36719: 20986,
						36720: 34899,
						36721: 36848,
						36722: 20426,
						36723: 23803,
						36724: 26149,
						36725: 30636,
						36726: 31459,
						36727: 33308,
						36728: 39423,
						36729: 20934,
						36730: 24490,
						36731: 26092,
						36732: 26991,
						36733: 27529,
						36734: 28147,
						36736: 28310,
						36737: 28516,
						36738: 30462,
						36739: 32020,
						36740: 24033,
						36741: 36981,
						36742: 37255,
						36743: 38918,
						36744: 20966,
						36745: 21021,
						36746: 25152,
						36747: 26257,
						36748: 26329,
						36749: 28186,
						36750: 24246,
						36751: 32210,
						36752: 32626,
						36753: 26360,
						36754: 34223,
						36755: 34295,
						36756: 35576,
						36757: 21161,
						36758: 21465,
						36759: 22899,
						36760: 24207,
						36761: 24464,
						36762: 24661,
						36763: 37604,
						36764: 38500,
						36765: 20663,
						36766: 20767,
						36767: 21213,
						36768: 21280,
						36769: 21319,
						36770: 21484,
						36771: 21736,
						36772: 21830,
						36773: 21809,
						36774: 22039,
						36775: 22888,
						36776: 22974,
						36777: 23100,
						36778: 23477,
						36779: 23558,
						36780: 23567,
						36781: 23569,
						36782: 23578,
						36783: 24196,
						36784: 24202,
						36785: 24288,
						36786: 24432,
						36787: 25215,
						36788: 25220,
						36789: 25307,
						36790: 25484,
						36791: 25463,
						36792: 26119,
						36793: 26124,
						36794: 26157,
						36795: 26230,
						36796: 26494,
						36797: 26786,
						36798: 27167,
						36799: 27189,
						36800: 27836,
						36801: 28040,
						36802: 28169,
						36803: 28248,
						36804: 28988,
						36805: 28966,
						36806: 29031,
						36807: 30151,
						36808: 30465,
						36809: 30813,
						36810: 30977,
						36811: 31077,
						36812: 31216,
						36813: 31456,
						36814: 31505,
						36815: 31911,
						36816: 32057,
						36817: 32918,
						36818: 33750,
						36819: 33931,
						36820: 34121,
						36821: 34909,
						36822: 35059,
						36823: 35359,
						36824: 35388,
						36825: 35412,
						36826: 35443,
						36827: 35937,
						36828: 36062,
						36829: 37284,
						36830: 37478,
						36831: 37758,
						36832: 37912,
						36833: 38556,
						36834: 38808,
						36835: 19978,
						36836: 19976,
						36837: 19998,
						36838: 20055,
						36839: 20887,
						36840: 21104,
						36841: 22478,
						36842: 22580,
						36843: 22732,
						36844: 23330,
						36845: 24120,
						36846: 24773,
						36847: 25854,
						36848: 26465,
						36849: 26454,
						36850: 27972,
						36851: 29366,
						36852: 30067,
						36853: 31331,
						36854: 33976,
						36855: 35698,
						36856: 37304,
						36857: 37664,
						36858: 22065,
						36859: 22516,
						36860: 39166,
						36928: 25325,
						36929: 26893,
						36930: 27542,
						36931: 29165,
						36932: 32340,
						36933: 32887,
						36934: 33394,
						36935: 35302,
						36936: 39135,
						36937: 34645,
						36938: 36785,
						36939: 23611,
						36940: 20280,
						36941: 20449,
						36942: 20405,
						36943: 21767,
						36944: 23072,
						36945: 23517,
						36946: 23529,
						36947: 24515,
						36948: 24910,
						36949: 25391,
						36950: 26032,
						36951: 26187,
						36952: 26862,
						36953: 27035,
						36954: 28024,
						36955: 28145,
						36956: 30003,
						36957: 30137,
						36958: 30495,
						36959: 31070,
						36960: 31206,
						36961: 32051,
						36962: 33251,
						36963: 33455,
						36964: 34218,
						36965: 35242,
						36966: 35386,
						36967: 36523,
						36968: 36763,
						36969: 36914,
						36970: 37341,
						36971: 38663,
						36972: 20154,
						36973: 20161,
						36974: 20995,
						36975: 22645,
						36976: 22764,
						36977: 23563,
						36978: 29978,
						36979: 23613,
						36980: 33102,
						36981: 35338,
						36982: 36805,
						36983: 38499,
						36984: 38765,
						36985: 31525,
						36986: 35535,
						36987: 38920,
						36988: 37218,
						36989: 22259,
						36990: 21416,
						36992: 36887,
						36993: 21561,
						36994: 22402,
						36995: 24101,
						36996: 25512,
						36997: 27700,
						36998: 28810,
						36999: 30561,
						37e3: 31883,
						37001: 32736,
						37002: 34928,
						37003: 36930,
						37004: 37204,
						37005: 37648,
						37006: 37656,
						37007: 38543,
						37008: 29790,
						37009: 39620,
						37010: 23815,
						37011: 23913,
						37012: 25968,
						37013: 26530,
						37014: 36264,
						37015: 38619,
						37016: 25454,
						37017: 26441,
						37018: 26905,
						37019: 33733,
						37020: 38935,
						37021: 38592,
						37022: 35070,
						37023: 28548,
						37024: 25722,
						37025: 23544,
						37026: 19990,
						37027: 28716,
						37028: 30045,
						37029: 26159,
						37030: 20932,
						37031: 21046,
						37032: 21218,
						37033: 22995,
						37034: 24449,
						37035: 24615,
						37036: 25104,
						37037: 25919,
						37038: 25972,
						37039: 26143,
						37040: 26228,
						37041: 26866,
						37042: 26646,
						37043: 27491,
						37044: 28165,
						37045: 29298,
						37046: 29983,
						37047: 30427,
						37048: 31934,
						37049: 32854,
						37050: 22768,
						37051: 35069,
						37052: 35199,
						37053: 35488,
						37054: 35475,
						37055: 35531,
						37056: 36893,
						37057: 37266,
						37058: 38738,
						37059: 38745,
						37060: 25993,
						37061: 31246,
						37062: 33030,
						37063: 38587,
						37064: 24109,
						37065: 24796,
						37066: 25114,
						37067: 26021,
						37068: 26132,
						37069: 26512,
						37070: 30707,
						37071: 31309,
						37072: 31821,
						37073: 32318,
						37074: 33034,
						37075: 36012,
						37076: 36196,
						37077: 36321,
						37078: 36447,
						37079: 30889,
						37080: 20999,
						37081: 25305,
						37082: 25509,
						37083: 25666,
						37084: 25240,
						37085: 35373,
						37086: 31363,
						37087: 31680,
						37088: 35500,
						37089: 38634,
						37090: 32118,
						37091: 33292,
						37092: 34633,
						37093: 20185,
						37094: 20808,
						37095: 21315,
						37096: 21344,
						37097: 23459,
						37098: 23554,
						37099: 23574,
						37100: 24029,
						37101: 25126,
						37102: 25159,
						37103: 25776,
						37104: 26643,
						37105: 26676,
						37106: 27849,
						37107: 27973,
						37108: 27927,
						37109: 26579,
						37110: 28508,
						37111: 29006,
						37112: 29053,
						37113: 26059,
						37114: 31359,
						37115: 31661,
						37116: 32218,
						37184: 32330,
						37185: 32680,
						37186: 33146,
						37187: 33307,
						37188: 33337,
						37189: 34214,
						37190: 35438,
						37191: 36046,
						37192: 36341,
						37193: 36984,
						37194: 36983,
						37195: 37549,
						37196: 37521,
						37197: 38275,
						37198: 39854,
						37199: 21069,
						37200: 21892,
						37201: 28472,
						37202: 28982,
						37203: 20840,
						37204: 31109,
						37205: 32341,
						37206: 33203,
						37207: 31950,
						37208: 22092,
						37209: 22609,
						37210: 23720,
						37211: 25514,
						37212: 26366,
						37213: 26365,
						37214: 26970,
						37215: 29401,
						37216: 30095,
						37217: 30094,
						37218: 30990,
						37219: 31062,
						37220: 31199,
						37221: 31895,
						37222: 32032,
						37223: 32068,
						37224: 34311,
						37225: 35380,
						37226: 38459,
						37227: 36961,
						37228: 40736,
						37229: 20711,
						37230: 21109,
						37231: 21452,
						37232: 21474,
						37233: 20489,
						37234: 21930,
						37235: 22766,
						37236: 22863,
						37237: 29245,
						37238: 23435,
						37239: 23652,
						37240: 21277,
						37241: 24803,
						37242: 24819,
						37243: 25436,
						37244: 25475,
						37245: 25407,
						37246: 25531,
						37248: 25805,
						37249: 26089,
						37250: 26361,
						37251: 24035,
						37252: 27085,
						37253: 27133,
						37254: 28437,
						37255: 29157,
						37256: 20105,
						37257: 30185,
						37258: 30456,
						37259: 31379,
						37260: 31967,
						37261: 32207,
						37262: 32156,
						37263: 32865,
						37264: 33609,
						37265: 33624,
						37266: 33900,
						37267: 33980,
						37268: 34299,
						37269: 35013,
						37270: 36208,
						37271: 36865,
						37272: 36973,
						37273: 37783,
						37274: 38684,
						37275: 39442,
						37276: 20687,
						37277: 22679,
						37278: 24974,
						37279: 33235,
						37280: 34101,
						37281: 36104,
						37282: 36896,
						37283: 20419,
						37284: 20596,
						37285: 21063,
						37286: 21363,
						37287: 24687,
						37288: 25417,
						37289: 26463,
						37290: 28204,
						37291: 36275,
						37292: 36895,
						37293: 20439,
						37294: 23646,
						37295: 36042,
						37296: 26063,
						37297: 32154,
						37298: 21330,
						37299: 34966,
						37300: 20854,
						37301: 25539,
						37302: 23384,
						37303: 23403,
						37304: 23562,
						37305: 25613,
						37306: 26449,
						37307: 36956,
						37308: 20182,
						37309: 22810,
						37310: 22826,
						37311: 27760,
						37312: 35409,
						37313: 21822,
						37314: 22549,
						37315: 22949,
						37316: 24816,
						37317: 25171,
						37318: 26561,
						37319: 33333,
						37320: 26965,
						37321: 38464,
						37322: 39364,
						37323: 39464,
						37324: 20307,
						37325: 22534,
						37326: 23550,
						37327: 32784,
						37328: 23729,
						37329: 24111,
						37330: 24453,
						37331: 24608,
						37332: 24907,
						37333: 25140,
						37334: 26367,
						37335: 27888,
						37336: 28382,
						37337: 32974,
						37338: 33151,
						37339: 33492,
						37340: 34955,
						37341: 36024,
						37342: 36864,
						37343: 36910,
						37344: 38538,
						37345: 40667,
						37346: 39899,
						37347: 20195,
						37348: 21488,
						37349: 22823,
						37350: 31532,
						37351: 37261,
						37352: 38988,
						37353: 40441,
						37354: 28381,
						37355: 28711,
						37356: 21331,
						37357: 21828,
						37358: 23429,
						37359: 25176,
						37360: 25246,
						37361: 25299,
						37362: 27810,
						37363: 28655,
						37364: 29730,
						37365: 35351,
						37366: 37944,
						37367: 28609,
						37368: 35582,
						37369: 33592,
						37370: 20967,
						37371: 34552,
						37372: 21482,
						37440: 21481,
						37441: 20294,
						37442: 36948,
						37443: 36784,
						37444: 22890,
						37445: 33073,
						37446: 24061,
						37447: 31466,
						37448: 36799,
						37449: 26842,
						37450: 35895,
						37451: 29432,
						37452: 40008,
						37453: 27197,
						37454: 35504,
						37455: 20025,
						37456: 21336,
						37457: 22022,
						37458: 22374,
						37459: 25285,
						37460: 25506,
						37461: 26086,
						37462: 27470,
						37463: 28129,
						37464: 28251,
						37465: 28845,
						37466: 30701,
						37467: 31471,
						37468: 31658,
						37469: 32187,
						37470: 32829,
						37471: 32966,
						37472: 34507,
						37473: 35477,
						37474: 37723,
						37475: 22243,
						37476: 22727,
						37477: 24382,
						37478: 26029,
						37479: 26262,
						37480: 27264,
						37481: 27573,
						37482: 30007,
						37483: 35527,
						37484: 20516,
						37485: 30693,
						37486: 22320,
						37487: 24347,
						37488: 24677,
						37489: 26234,
						37490: 27744,
						37491: 30196,
						37492: 31258,
						37493: 32622,
						37494: 33268,
						37495: 34584,
						37496: 36933,
						37497: 39347,
						37498: 31689,
						37499: 30044,
						37500: 31481,
						37501: 31569,
						37502: 33988,
						37504: 36880,
						37505: 31209,
						37506: 31378,
						37507: 33590,
						37508: 23265,
						37509: 30528,
						37510: 20013,
						37511: 20210,
						37512: 23449,
						37513: 24544,
						37514: 25277,
						37515: 26172,
						37516: 26609,
						37517: 27880,
						37518: 34411,
						37519: 34935,
						37520: 35387,
						37521: 37198,
						37522: 37619,
						37523: 39376,
						37524: 27159,
						37525: 28710,
						37526: 29482,
						37527: 33511,
						37528: 33879,
						37529: 36015,
						37530: 19969,
						37531: 20806,
						37532: 20939,
						37533: 21899,
						37534: 23541,
						37535: 24086,
						37536: 24115,
						37537: 24193,
						37538: 24340,
						37539: 24373,
						37540: 24427,
						37541: 24500,
						37542: 25074,
						37543: 25361,
						37544: 26274,
						37545: 26397,
						37546: 28526,
						37547: 29266,
						37548: 30010,
						37549: 30522,
						37550: 32884,
						37551: 33081,
						37552: 33144,
						37553: 34678,
						37554: 35519,
						37555: 35548,
						37556: 36229,
						37557: 36339,
						37558: 37530,
						37559: 38263,
						37560: 38914,
						37561: 40165,
						37562: 21189,
						37563: 25431,
						37564: 30452,
						37565: 26389,
						37566: 27784,
						37567: 29645,
						37568: 36035,
						37569: 37806,
						37570: 38515,
						37571: 27941,
						37572: 22684,
						37573: 26894,
						37574: 27084,
						37575: 36861,
						37576: 37786,
						37577: 30171,
						37578: 36890,
						37579: 22618,
						37580: 26626,
						37581: 25524,
						37582: 27131,
						37583: 20291,
						37584: 28460,
						37585: 26584,
						37586: 36795,
						37587: 34086,
						37588: 32180,
						37589: 37716,
						37590: 26943,
						37591: 28528,
						37592: 22378,
						37593: 22775,
						37594: 23340,
						37595: 32044,
						37596: 29226,
						37597: 21514,
						37598: 37347,
						37599: 40372,
						37600: 20141,
						37601: 20302,
						37602: 20572,
						37603: 20597,
						37604: 21059,
						37605: 35998,
						37606: 21576,
						37607: 22564,
						37608: 23450,
						37609: 24093,
						37610: 24213,
						37611: 24237,
						37612: 24311,
						37613: 24351,
						37614: 24716,
						37615: 25269,
						37616: 25402,
						37617: 25552,
						37618: 26799,
						37619: 27712,
						37620: 30855,
						37621: 31118,
						37622: 31243,
						37623: 32224,
						37624: 33351,
						37625: 35330,
						37626: 35558,
						37627: 36420,
						37628: 36883,
						37696: 37048,
						37697: 37165,
						37698: 37336,
						37699: 40718,
						37700: 27877,
						37701: 25688,
						37702: 25826,
						37703: 25973,
						37704: 28404,
						37705: 30340,
						37706: 31515,
						37707: 36969,
						37708: 37841,
						37709: 28346,
						37710: 21746,
						37711: 24505,
						37712: 25764,
						37713: 36685,
						37714: 36845,
						37715: 37444,
						37716: 20856,
						37717: 22635,
						37718: 22825,
						37719: 23637,
						37720: 24215,
						37721: 28155,
						37722: 32399,
						37723: 29980,
						37724: 36028,
						37725: 36578,
						37726: 39003,
						37727: 28857,
						37728: 20253,
						37729: 27583,
						37730: 28593,
						37731: 3e4,
						37732: 38651,
						37733: 20814,
						37734: 21520,
						37735: 22581,
						37736: 22615,
						37737: 22956,
						37738: 23648,
						37739: 24466,
						37740: 26007,
						37741: 26460,
						37742: 28193,
						37743: 30331,
						37744: 33759,
						37745: 36077,
						37746: 36884,
						37747: 37117,
						37748: 37709,
						37749: 30757,
						37750: 30778,
						37751: 21162,
						37752: 24230,
						37753: 22303,
						37754: 22900,
						37755: 24594,
						37756: 20498,
						37757: 20826,
						37758: 20908,
						37760: 20941,
						37761: 20992,
						37762: 21776,
						37763: 22612,
						37764: 22616,
						37765: 22871,
						37766: 23445,
						37767: 23798,
						37768: 23947,
						37769: 24764,
						37770: 25237,
						37771: 25645,
						37772: 26481,
						37773: 26691,
						37774: 26812,
						37775: 26847,
						37776: 30423,
						37777: 28120,
						37778: 28271,
						37779: 28059,
						37780: 28783,
						37781: 29128,
						37782: 24403,
						37783: 30168,
						37784: 31095,
						37785: 31561,
						37786: 31572,
						37787: 31570,
						37788: 31958,
						37789: 32113,
						37790: 21040,
						37791: 33891,
						37792: 34153,
						37793: 34276,
						37794: 35342,
						37795: 35588,
						37796: 35910,
						37797: 36367,
						37798: 36867,
						37799: 36879,
						37800: 37913,
						37801: 38518,
						37802: 38957,
						37803: 39472,
						37804: 38360,
						37805: 20685,
						37806: 21205,
						37807: 21516,
						37808: 22530,
						37809: 23566,
						37810: 24999,
						37811: 25758,
						37812: 27934,
						37813: 30643,
						37814: 31461,
						37815: 33012,
						37816: 33796,
						37817: 36947,
						37818: 37509,
						37819: 23776,
						37820: 40199,
						37821: 21311,
						37822: 24471,
						37823: 24499,
						37824: 28060,
						37825: 29305,
						37826: 30563,
						37827: 31167,
						37828: 31716,
						37829: 27602,
						37830: 29420,
						37831: 35501,
						37832: 26627,
						37833: 27233,
						37834: 20984,
						37835: 31361,
						37836: 26932,
						37837: 23626,
						37838: 40182,
						37839: 33515,
						37840: 23493,
						37841: 37193,
						37842: 28702,
						37843: 22136,
						37844: 23663,
						37845: 24775,
						37846: 25958,
						37847: 27788,
						37848: 35930,
						37849: 36929,
						37850: 38931,
						37851: 21585,
						37852: 26311,
						37853: 37389,
						37854: 22856,
						37855: 37027,
						37856: 20869,
						37857: 20045,
						37858: 20970,
						37859: 34201,
						37860: 35598,
						37861: 28760,
						37862: 25466,
						37863: 37707,
						37864: 26978,
						37865: 39348,
						37866: 32260,
						37867: 30071,
						37868: 21335,
						37869: 26976,
						37870: 36575,
						37871: 38627,
						37872: 27741,
						37873: 20108,
						37874: 23612,
						37875: 24336,
						37876: 36841,
						37877: 21250,
						37878: 36049,
						37879: 32905,
						37880: 34425,
						37881: 24319,
						37882: 26085,
						37883: 20083,
						37884: 20837,
						37952: 22914,
						37953: 23615,
						37954: 38894,
						37955: 20219,
						37956: 22922,
						37957: 24525,
						37958: 35469,
						37959: 28641,
						37960: 31152,
						37961: 31074,
						37962: 23527,
						37963: 33905,
						37964: 29483,
						37965: 29105,
						37966: 24180,
						37967: 24565,
						37968: 25467,
						37969: 25754,
						37970: 29123,
						37971: 31896,
						37972: 20035,
						37973: 24316,
						37974: 20043,
						37975: 22492,
						37976: 22178,
						37977: 24745,
						37978: 28611,
						37979: 32013,
						37980: 33021,
						37981: 33075,
						37982: 33215,
						37983: 36786,
						37984: 35223,
						37985: 34468,
						37986: 24052,
						37987: 25226,
						37988: 25773,
						37989: 35207,
						37990: 26487,
						37991: 27874,
						37992: 27966,
						37993: 29750,
						37994: 30772,
						37995: 23110,
						37996: 32629,
						37997: 33453,
						37998: 39340,
						37999: 20467,
						38e3: 24259,
						38001: 25309,
						38002: 25490,
						38003: 25943,
						38004: 26479,
						38005: 30403,
						38006: 29260,
						38007: 32972,
						38008: 32954,
						38009: 36649,
						38010: 37197,
						38011: 20493,
						38012: 22521,
						38013: 23186,
						38014: 26757,
						38016: 26995,
						38017: 29028,
						38018: 29437,
						38019: 36023,
						38020: 22770,
						38021: 36064,
						38022: 38506,
						38023: 36889,
						38024: 34687,
						38025: 31204,
						38026: 30695,
						38027: 33833,
						38028: 20271,
						38029: 21093,
						38030: 21338,
						38031: 25293,
						38032: 26575,
						38033: 27850,
						38034: 30333,
						38035: 31636,
						38036: 31893,
						38037: 33334,
						38038: 34180,
						38039: 36843,
						38040: 26333,
						38041: 28448,
						38042: 29190,
						38043: 32283,
						38044: 33707,
						38045: 39361,
						38046: 40614,
						38047: 20989,
						38048: 31665,
						38049: 30834,
						38050: 31672,
						38051: 32903,
						38052: 31560,
						38053: 27368,
						38054: 24161,
						38055: 32908,
						38056: 30033,
						38057: 30048,
						38058: 20843,
						38059: 37474,
						38060: 28300,
						38061: 30330,
						38062: 37271,
						38063: 39658,
						38064: 20240,
						38065: 32624,
						38066: 25244,
						38067: 31567,
						38068: 38309,
						38069: 40169,
						38070: 22138,
						38071: 22617,
						38072: 34532,
						38073: 38588,
						38074: 20276,
						38075: 21028,
						38076: 21322,
						38077: 21453,
						38078: 21467,
						38079: 24070,
						38080: 25644,
						38081: 26001,
						38082: 26495,
						38083: 27710,
						38084: 27726,
						38085: 29256,
						38086: 29359,
						38087: 29677,
						38088: 30036,
						38089: 32321,
						38090: 33324,
						38091: 34281,
						38092: 36009,
						38093: 31684,
						38094: 37318,
						38095: 29033,
						38096: 38930,
						38097: 39151,
						38098: 25405,
						38099: 26217,
						38100: 30058,
						38101: 30436,
						38102: 30928,
						38103: 34115,
						38104: 34542,
						38105: 21290,
						38106: 21329,
						38107: 21542,
						38108: 22915,
						38109: 24199,
						38110: 24444,
						38111: 24754,
						38112: 25161,
						38113: 25209,
						38114: 25259,
						38115: 26e3,
						38116: 27604,
						38117: 27852,
						38118: 30130,
						38119: 30382,
						38120: 30865,
						38121: 31192,
						38122: 32203,
						38123: 32631,
						38124: 32933,
						38125: 34987,
						38126: 35513,
						38127: 36027,
						38128: 36991,
						38129: 38750,
						38130: 39131,
						38131: 27147,
						38132: 31800,
						38133: 20633,
						38134: 23614,
						38135: 24494,
						38136: 26503,
						38137: 27608,
						38138: 29749,
						38139: 30473,
						38140: 32654,
						38208: 40763,
						38209: 26570,
						38210: 31255,
						38211: 21305,
						38212: 30091,
						38213: 39661,
						38214: 24422,
						38215: 33181,
						38216: 33777,
						38217: 32920,
						38218: 24380,
						38219: 24517,
						38220: 30050,
						38221: 31558,
						38222: 36924,
						38223: 26727,
						38224: 23019,
						38225: 23195,
						38226: 32016,
						38227: 30334,
						38228: 35628,
						38229: 20469,
						38230: 24426,
						38231: 27161,
						38232: 27703,
						38233: 28418,
						38234: 29922,
						38235: 31080,
						38236: 34920,
						38237: 35413,
						38238: 35961,
						38239: 24287,
						38240: 25551,
						38241: 30149,
						38242: 31186,
						38243: 33495,
						38244: 37672,
						38245: 37618,
						38246: 33948,
						38247: 34541,
						38248: 39981,
						38249: 21697,
						38250: 24428,
						38251: 25996,
						38252: 27996,
						38253: 28693,
						38254: 36007,
						38255: 36051,
						38256: 38971,
						38257: 25935,
						38258: 29942,
						38259: 19981,
						38260: 20184,
						38261: 22496,
						38262: 22827,
						38263: 23142,
						38264: 23500,
						38265: 20904,
						38266: 24067,
						38267: 24220,
						38268: 24598,
						38269: 25206,
						38270: 25975,
						38272: 26023,
						38273: 26222,
						38274: 28014,
						38275: 29238,
						38276: 31526,
						38277: 33104,
						38278: 33178,
						38279: 33433,
						38280: 35676,
						38281: 36e3,
						38282: 36070,
						38283: 36212,
						38284: 38428,
						38285: 38468,
						38286: 20398,
						38287: 25771,
						38288: 27494,
						38289: 33310,
						38290: 33889,
						38291: 34154,
						38292: 37096,
						38293: 23553,
						38294: 26963,
						38295: 39080,
						38296: 33914,
						38297: 34135,
						38298: 20239,
						38299: 21103,
						38300: 24489,
						38301: 24133,
						38302: 26381,
						38303: 31119,
						38304: 33145,
						38305: 35079,
						38306: 35206,
						38307: 28149,
						38308: 24343,
						38309: 25173,
						38310: 27832,
						38311: 20175,
						38312: 29289,
						38313: 39826,
						38314: 20998,
						38315: 21563,
						38316: 22132,
						38317: 22707,
						38318: 24996,
						38319: 25198,
						38320: 28954,
						38321: 22894,
						38322: 31881,
						38323: 31966,
						38324: 32027,
						38325: 38640,
						38326: 25991,
						38327: 32862,
						38328: 19993,
						38329: 20341,
						38330: 20853,
						38331: 22592,
						38332: 24163,
						38333: 24179,
						38334: 24330,
						38335: 26564,
						38336: 20006,
						38337: 34109,
						38338: 38281,
						38339: 38491,
						38340: 31859,
						38341: 38913,
						38342: 20731,
						38343: 22721,
						38344: 30294,
						38345: 30887,
						38346: 21029,
						38347: 30629,
						38348: 34065,
						38349: 31622,
						38350: 20559,
						38351: 22793,
						38352: 29255,
						38353: 31687,
						38354: 32232,
						38355: 36794,
						38356: 36820,
						38357: 36941,
						38358: 20415,
						38359: 21193,
						38360: 23081,
						38361: 24321,
						38362: 38829,
						38363: 20445,
						38364: 33303,
						38365: 37610,
						38366: 22275,
						38367: 25429,
						38368: 27497,
						38369: 29995,
						38370: 35036,
						38371: 36628,
						38372: 31298,
						38373: 21215,
						38374: 22675,
						38375: 24917,
						38376: 25098,
						38377: 26286,
						38378: 27597,
						38379: 31807,
						38380: 33769,
						38381: 20515,
						38382: 20472,
						38383: 21253,
						38384: 21574,
						38385: 22577,
						38386: 22857,
						38387: 23453,
						38388: 23792,
						38389: 23791,
						38390: 23849,
						38391: 24214,
						38392: 25265,
						38393: 25447,
						38394: 25918,
						38395: 26041,
						38396: 26379,
						38464: 27861,
						38465: 27873,
						38466: 28921,
						38467: 30770,
						38468: 32299,
						38469: 32990,
						38470: 33459,
						38471: 33804,
						38472: 34028,
						38473: 34562,
						38474: 35090,
						38475: 35370,
						38476: 35914,
						38477: 37030,
						38478: 37586,
						38479: 39165,
						38480: 40179,
						38481: 40300,
						38482: 20047,
						38483: 20129,
						38484: 20621,
						38485: 21078,
						38486: 22346,
						38487: 22952,
						38488: 24125,
						38489: 24536,
						38490: 24537,
						38491: 25151,
						38492: 26292,
						38493: 26395,
						38494: 26576,
						38495: 26834,
						38496: 20882,
						38497: 32033,
						38498: 32938,
						38499: 33192,
						38500: 35584,
						38501: 35980,
						38502: 36031,
						38503: 37502,
						38504: 38450,
						38505: 21536,
						38506: 38956,
						38507: 21271,
						38508: 20693,
						38509: 21340,
						38510: 22696,
						38511: 25778,
						38512: 26420,
						38513: 29287,
						38514: 30566,
						38515: 31302,
						38516: 37350,
						38517: 21187,
						38518: 27809,
						38519: 27526,
						38520: 22528,
						38521: 24140,
						38522: 22868,
						38523: 26412,
						38524: 32763,
						38525: 20961,
						38526: 30406,
						38528: 25705,
						38529: 30952,
						38530: 39764,
						38531: 40635,
						38532: 22475,
						38533: 22969,
						38534: 26151,
						38535: 26522,
						38536: 27598,
						38537: 21737,
						38538: 27097,
						38539: 24149,
						38540: 33180,
						38541: 26517,
						38542: 39850,
						38543: 26622,
						38544: 40018,
						38545: 26717,
						38546: 20134,
						38547: 20451,
						38548: 21448,
						38549: 25273,
						38550: 26411,
						38551: 27819,
						38552: 36804,
						38553: 20397,
						38554: 32365,
						38555: 40639,
						38556: 19975,
						38557: 24930,
						38558: 28288,
						38559: 28459,
						38560: 34067,
						38561: 21619,
						38562: 26410,
						38563: 39749,
						38564: 24051,
						38565: 31637,
						38566: 23724,
						38567: 23494,
						38568: 34588,
						38569: 28234,
						38570: 34001,
						38571: 31252,
						38572: 33032,
						38573: 22937,
						38574: 31885,
						38575: 27665,
						38576: 30496,
						38577: 21209,
						38578: 22818,
						38579: 28961,
						38580: 29279,
						38581: 30683,
						38582: 38695,
						38583: 40289,
						38584: 26891,
						38585: 23167,
						38586: 23064,
						38587: 20901,
						38588: 21517,
						38589: 21629,
						38590: 26126,
						38591: 30431,
						38592: 36855,
						38593: 37528,
						38594: 40180,
						38595: 23018,
						38596: 29277,
						38597: 28357,
						38598: 20813,
						38599: 26825,
						38600: 32191,
						38601: 32236,
						38602: 38754,
						38603: 40634,
						38604: 25720,
						38605: 27169,
						38606: 33538,
						38607: 22916,
						38608: 23391,
						38609: 27611,
						38610: 29467,
						38611: 30450,
						38612: 32178,
						38613: 32791,
						38614: 33945,
						38615: 20786,
						38616: 26408,
						38617: 40665,
						38618: 30446,
						38619: 26466,
						38620: 21247,
						38621: 39173,
						38622: 23588,
						38623: 25147,
						38624: 31870,
						38625: 36016,
						38626: 21839,
						38627: 24758,
						38628: 32011,
						38629: 38272,
						38630: 21249,
						38631: 20063,
						38632: 20918,
						38633: 22812,
						38634: 29242,
						38635: 32822,
						38636: 37326,
						38637: 24357,
						38638: 30690,
						38639: 21380,
						38640: 24441,
						38641: 32004,
						38642: 34220,
						38643: 35379,
						38644: 36493,
						38645: 38742,
						38646: 26611,
						38647: 34222,
						38648: 37971,
						38649: 24841,
						38650: 24840,
						38651: 27833,
						38652: 30290,
						38720: 35565,
						38721: 36664,
						38722: 21807,
						38723: 20305,
						38724: 20778,
						38725: 21191,
						38726: 21451,
						38727: 23461,
						38728: 24189,
						38729: 24736,
						38730: 24962,
						38731: 25558,
						38732: 26377,
						38733: 26586,
						38734: 28263,
						38735: 28044,
						38736: 29494,
						38737: 29495,
						38738: 30001,
						38739: 31056,
						38740: 35029,
						38741: 35480,
						38742: 36938,
						38743: 37009,
						38744: 37109,
						38745: 38596,
						38746: 34701,
						38747: 22805,
						38748: 20104,
						38749: 20313,
						38750: 19982,
						38751: 35465,
						38752: 36671,
						38753: 38928,
						38754: 20653,
						38755: 24188,
						38756: 22934,
						38757: 23481,
						38758: 24248,
						38759: 25562,
						38760: 25594,
						38761: 25793,
						38762: 26332,
						38763: 26954,
						38764: 27096,
						38765: 27915,
						38766: 28342,
						38767: 29076,
						38768: 29992,
						38769: 31407,
						38770: 32650,
						38771: 32768,
						38772: 33865,
						38773: 33993,
						38774: 35201,
						38775: 35617,
						38776: 36362,
						38777: 36965,
						38778: 38525,
						38779: 39178,
						38780: 24958,
						38781: 25233,
						38782: 27442,
						38784: 27779,
						38785: 28020,
						38786: 32716,
						38787: 32764,
						38788: 28096,
						38789: 32645,
						38790: 34746,
						38791: 35064,
						38792: 26469,
						38793: 33713,
						38794: 38972,
						38795: 38647,
						38796: 27931,
						38797: 32097,
						38798: 33853,
						38799: 37226,
						38800: 20081,
						38801: 21365,
						38802: 23888,
						38803: 27396,
						38804: 28651,
						38805: 34253,
						38806: 34349,
						38807: 35239,
						38808: 21033,
						38809: 21519,
						38810: 23653,
						38811: 26446,
						38812: 26792,
						38813: 29702,
						38814: 29827,
						38815: 30178,
						38816: 35023,
						38817: 35041,
						38818: 37324,
						38819: 38626,
						38820: 38520,
						38821: 24459,
						38822: 29575,
						38823: 31435,
						38824: 33870,
						38825: 25504,
						38826: 30053,
						38827: 21129,
						38828: 27969,
						38829: 28316,
						38830: 29705,
						38831: 30041,
						38832: 30827,
						38833: 31890,
						38834: 38534,
						38835: 31452,
						38836: 40845,
						38837: 20406,
						38838: 24942,
						38839: 26053,
						38840: 34396,
						38841: 20102,
						38842: 20142,
						38843: 20698,
						38844: 20001,
						38845: 20940,
						38846: 23534,
						38847: 26009,
						38848: 26753,
						38849: 28092,
						38850: 29471,
						38851: 30274,
						38852: 30637,
						38853: 31260,
						38854: 31975,
						38855: 33391,
						38856: 35538,
						38857: 36988,
						38858: 37327,
						38859: 38517,
						38860: 38936,
						38861: 21147,
						38862: 32209,
						38863: 20523,
						38864: 21400,
						38865: 26519,
						38866: 28107,
						38867: 29136,
						38868: 29747,
						38869: 33256,
						38870: 36650,
						38871: 38563,
						38872: 40023,
						38873: 40607,
						38874: 29792,
						38875: 22593,
						38876: 28057,
						38877: 32047,
						38878: 39006,
						38879: 20196,
						38880: 20278,
						38881: 20363,
						38882: 20919,
						38883: 21169,
						38884: 23994,
						38885: 24604,
						38886: 29618,
						38887: 31036,
						38888: 33491,
						38889: 37428,
						38890: 38583,
						38891: 38646,
						38892: 38666,
						38893: 40599,
						38894: 40802,
						38895: 26278,
						38896: 27508,
						38897: 21015,
						38898: 21155,
						38899: 28872,
						38900: 35010,
						38901: 24265,
						38902: 24651,
						38903: 24976,
						38904: 28451,
						38905: 29001,
						38906: 31806,
						38907: 32244,
						38908: 32879,
						38976: 34030,
						38977: 36899,
						38978: 37676,
						38979: 21570,
						38980: 39791,
						38981: 27347,
						38982: 28809,
						38983: 36034,
						38984: 36335,
						38985: 38706,
						38986: 21172,
						38987: 23105,
						38988: 24266,
						38989: 24324,
						38990: 26391,
						38991: 27004,
						38992: 27028,
						38993: 28010,
						38994: 28431,
						38995: 29282,
						38996: 29436,
						38997: 31725,
						38998: 32769,
						38999: 32894,
						39e3: 34635,
						39001: 37070,
						39002: 20845,
						39003: 40595,
						39004: 31108,
						39005: 32907,
						39006: 37682,
						39007: 35542,
						39008: 20525,
						39009: 21644,
						39010: 35441,
						39011: 27498,
						39012: 36036,
						39013: 33031,
						39014: 24785,
						39015: 26528,
						39016: 40434,
						39017: 20121,
						39018: 20120,
						39019: 39952,
						39020: 35435,
						39021: 34241,
						39022: 34152,
						39023: 26880,
						39024: 28286,
						39025: 30871,
						39026: 33109,
						39071: 24332,
						39072: 19984,
						39073: 19989,
						39074: 20010,
						39075: 20017,
						39076: 20022,
						39077: 20028,
						39078: 20031,
						39079: 20034,
						39080: 20054,
						39081: 20056,
						39082: 20098,
						39083: 20101,
						39084: 35947,
						39085: 20106,
						39086: 33298,
						39087: 24333,
						39088: 20110,
						39089: 20126,
						39090: 20127,
						39091: 20128,
						39092: 20130,
						39093: 20144,
						39094: 20147,
						39095: 20150,
						39096: 20174,
						39097: 20173,
						39098: 20164,
						39099: 20166,
						39100: 20162,
						39101: 20183,
						39102: 20190,
						39103: 20205,
						39104: 20191,
						39105: 20215,
						39106: 20233,
						39107: 20314,
						39108: 20272,
						39109: 20315,
						39110: 20317,
						39111: 20311,
						39112: 20295,
						39113: 20342,
						39114: 20360,
						39115: 20367,
						39116: 20376,
						39117: 20347,
						39118: 20329,
						39119: 20336,
						39120: 20369,
						39121: 20335,
						39122: 20358,
						39123: 20374,
						39124: 20760,
						39125: 20436,
						39126: 20447,
						39127: 20430,
						39128: 20440,
						39129: 20443,
						39130: 20433,
						39131: 20442,
						39132: 20432,
						39133: 20452,
						39134: 20453,
						39135: 20506,
						39136: 20520,
						39137: 20500,
						39138: 20522,
						39139: 20517,
						39140: 20485,
						39141: 20252,
						39142: 20470,
						39143: 20513,
						39144: 20521,
						39145: 20524,
						39146: 20478,
						39147: 20463,
						39148: 20497,
						39149: 20486,
						39150: 20547,
						39151: 20551,
						39152: 26371,
						39153: 20565,
						39154: 20560,
						39155: 20552,
						39156: 20570,
						39157: 20566,
						39158: 20588,
						39159: 20600,
						39160: 20608,
						39161: 20634,
						39162: 20613,
						39163: 20660,
						39164: 20658,
						39232: 20681,
						39233: 20682,
						39234: 20659,
						39235: 20674,
						39236: 20694,
						39237: 20702,
						39238: 20709,
						39239: 20717,
						39240: 20707,
						39241: 20718,
						39242: 20729,
						39243: 20725,
						39244: 20745,
						39245: 20737,
						39246: 20738,
						39247: 20758,
						39248: 20757,
						39249: 20756,
						39250: 20762,
						39251: 20769,
						39252: 20794,
						39253: 20791,
						39254: 20796,
						39255: 20795,
						39256: 20799,
						39257: 20800,
						39258: 20818,
						39259: 20812,
						39260: 20820,
						39261: 20834,
						39262: 31480,
						39263: 20841,
						39264: 20842,
						39265: 20846,
						39266: 20864,
						39267: 20866,
						39268: 22232,
						39269: 20876,
						39270: 20873,
						39271: 20879,
						39272: 20881,
						39273: 20883,
						39274: 20885,
						39275: 20886,
						39276: 20900,
						39277: 20902,
						39278: 20898,
						39279: 20905,
						39280: 20906,
						39281: 20907,
						39282: 20915,
						39283: 20913,
						39284: 20914,
						39285: 20912,
						39286: 20917,
						39287: 20925,
						39288: 20933,
						39289: 20937,
						39290: 20955,
						39291: 20960,
						39292: 34389,
						39293: 20969,
						39294: 20973,
						39296: 20976,
						39297: 20981,
						39298: 20990,
						39299: 20996,
						39300: 21003,
						39301: 21012,
						39302: 21006,
						39303: 21031,
						39304: 21034,
						39305: 21038,
						39306: 21043,
						39307: 21049,
						39308: 21071,
						39309: 21060,
						39310: 21067,
						39311: 21068,
						39312: 21086,
						39313: 21076,
						39314: 21098,
						39315: 21108,
						39316: 21097,
						39317: 21107,
						39318: 21119,
						39319: 21117,
						39320: 21133,
						39321: 21140,
						39322: 21138,
						39323: 21105,
						39324: 21128,
						39325: 21137,
						39326: 36776,
						39327: 36775,
						39328: 21164,
						39329: 21165,
						39330: 21180,
						39331: 21173,
						39332: 21185,
						39333: 21197,
						39334: 21207,
						39335: 21214,
						39336: 21219,
						39337: 21222,
						39338: 39149,
						39339: 21216,
						39340: 21235,
						39341: 21237,
						39342: 21240,
						39343: 21241,
						39344: 21254,
						39345: 21256,
						39346: 30008,
						39347: 21261,
						39348: 21264,
						39349: 21263,
						39350: 21269,
						39351: 21274,
						39352: 21283,
						39353: 21295,
						39354: 21297,
						39355: 21299,
						39356: 21304,
						39357: 21312,
						39358: 21318,
						39359: 21317,
						39360: 19991,
						39361: 21321,
						39362: 21325,
						39363: 20950,
						39364: 21342,
						39365: 21353,
						39366: 21358,
						39367: 22808,
						39368: 21371,
						39369: 21367,
						39370: 21378,
						39371: 21398,
						39372: 21408,
						39373: 21414,
						39374: 21413,
						39375: 21422,
						39376: 21424,
						39377: 21430,
						39378: 21443,
						39379: 31762,
						39380: 38617,
						39381: 21471,
						39382: 26364,
						39383: 29166,
						39384: 21486,
						39385: 21480,
						39386: 21485,
						39387: 21498,
						39388: 21505,
						39389: 21565,
						39390: 21568,
						39391: 21548,
						39392: 21549,
						39393: 21564,
						39394: 21550,
						39395: 21558,
						39396: 21545,
						39397: 21533,
						39398: 21582,
						39399: 21647,
						39400: 21621,
						39401: 21646,
						39402: 21599,
						39403: 21617,
						39404: 21623,
						39405: 21616,
						39406: 21650,
						39407: 21627,
						39408: 21632,
						39409: 21622,
						39410: 21636,
						39411: 21648,
						39412: 21638,
						39413: 21703,
						39414: 21666,
						39415: 21688,
						39416: 21669,
						39417: 21676,
						39418: 21700,
						39419: 21704,
						39420: 21672,
						39488: 21675,
						39489: 21698,
						39490: 21668,
						39491: 21694,
						39492: 21692,
						39493: 21720,
						39494: 21733,
						39495: 21734,
						39496: 21775,
						39497: 21780,
						39498: 21757,
						39499: 21742,
						39500: 21741,
						39501: 21754,
						39502: 21730,
						39503: 21817,
						39504: 21824,
						39505: 21859,
						39506: 21836,
						39507: 21806,
						39508: 21852,
						39509: 21829,
						39510: 21846,
						39511: 21847,
						39512: 21816,
						39513: 21811,
						39514: 21853,
						39515: 21913,
						39516: 21888,
						39517: 21679,
						39518: 21898,
						39519: 21919,
						39520: 21883,
						39521: 21886,
						39522: 21912,
						39523: 21918,
						39524: 21934,
						39525: 21884,
						39526: 21891,
						39527: 21929,
						39528: 21895,
						39529: 21928,
						39530: 21978,
						39531: 21957,
						39532: 21983,
						39533: 21956,
						39534: 21980,
						39535: 21988,
						39536: 21972,
						39537: 22036,
						39538: 22007,
						39539: 22038,
						39540: 22014,
						39541: 22013,
						39542: 22043,
						39543: 22009,
						39544: 22094,
						39545: 22096,
						39546: 29151,
						39547: 22068,
						39548: 22070,
						39549: 22066,
						39550: 22072,
						39552: 22123,
						39553: 22116,
						39554: 22063,
						39555: 22124,
						39556: 22122,
						39557: 22150,
						39558: 22144,
						39559: 22154,
						39560: 22176,
						39561: 22164,
						39562: 22159,
						39563: 22181,
						39564: 22190,
						39565: 22198,
						39566: 22196,
						39567: 22210,
						39568: 22204,
						39569: 22209,
						39570: 22211,
						39571: 22208,
						39572: 22216,
						39573: 22222,
						39574: 22225,
						39575: 22227,
						39576: 22231,
						39577: 22254,
						39578: 22265,
						39579: 22272,
						39580: 22271,
						39581: 22276,
						39582: 22281,
						39583: 22280,
						39584: 22283,
						39585: 22285,
						39586: 22291,
						39587: 22296,
						39588: 22294,
						39589: 21959,
						39590: 22300,
						39591: 22310,
						39592: 22327,
						39593: 22328,
						39594: 22350,
						39595: 22331,
						39596: 22336,
						39597: 22351,
						39598: 22377,
						39599: 22464,
						39600: 22408,
						39601: 22369,
						39602: 22399,
						39603: 22409,
						39604: 22419,
						39605: 22432,
						39606: 22451,
						39607: 22436,
						39608: 22442,
						39609: 22448,
						39610: 22467,
						39611: 22470,
						39612: 22484,
						39613: 22482,
						39614: 22483,
						39615: 22538,
						39616: 22486,
						39617: 22499,
						39618: 22539,
						39619: 22553,
						39620: 22557,
						39621: 22642,
						39622: 22561,
						39623: 22626,
						39624: 22603,
						39625: 22640,
						39626: 27584,
						39627: 22610,
						39628: 22589,
						39629: 22649,
						39630: 22661,
						39631: 22713,
						39632: 22687,
						39633: 22699,
						39634: 22714,
						39635: 22750,
						39636: 22715,
						39637: 22712,
						39638: 22702,
						39639: 22725,
						39640: 22739,
						39641: 22737,
						39642: 22743,
						39643: 22745,
						39644: 22744,
						39645: 22757,
						39646: 22748,
						39647: 22756,
						39648: 22751,
						39649: 22767,
						39650: 22778,
						39651: 22777,
						39652: 22779,
						39653: 22780,
						39654: 22781,
						39655: 22786,
						39656: 22794,
						39657: 22800,
						39658: 22811,
						39659: 26790,
						39660: 22821,
						39661: 22828,
						39662: 22829,
						39663: 22834,
						39664: 22840,
						39665: 22846,
						39666: 31442,
						39667: 22869,
						39668: 22864,
						39669: 22862,
						39670: 22874,
						39671: 22872,
						39672: 22882,
						39673: 22880,
						39674: 22887,
						39675: 22892,
						39676: 22889,
						39744: 22904,
						39745: 22913,
						39746: 22941,
						39747: 20318,
						39748: 20395,
						39749: 22947,
						39750: 22962,
						39751: 22982,
						39752: 23016,
						39753: 23004,
						39754: 22925,
						39755: 23001,
						39756: 23002,
						39757: 23077,
						39758: 23071,
						39759: 23057,
						39760: 23068,
						39761: 23049,
						39762: 23066,
						39763: 23104,
						39764: 23148,
						39765: 23113,
						39766: 23093,
						39767: 23094,
						39768: 23138,
						39769: 23146,
						39770: 23194,
						39771: 23228,
						39772: 23230,
						39773: 23243,
						39774: 23234,
						39775: 23229,
						39776: 23267,
						39777: 23255,
						39778: 23270,
						39779: 23273,
						39780: 23254,
						39781: 23290,
						39782: 23291,
						39783: 23308,
						39784: 23307,
						39785: 23318,
						39786: 23346,
						39787: 23248,
						39788: 23338,
						39789: 23350,
						39790: 23358,
						39791: 23363,
						39792: 23365,
						39793: 23360,
						39794: 23377,
						39795: 23381,
						39796: 23386,
						39797: 23387,
						39798: 23397,
						39799: 23401,
						39800: 23408,
						39801: 23411,
						39802: 23413,
						39803: 23416,
						39804: 25992,
						39805: 23418,
						39806: 23424,
						39808: 23427,
						39809: 23462,
						39810: 23480,
						39811: 23491,
						39812: 23495,
						39813: 23497,
						39814: 23508,
						39815: 23504,
						39816: 23524,
						39817: 23526,
						39818: 23522,
						39819: 23518,
						39820: 23525,
						39821: 23531,
						39822: 23536,
						39823: 23542,
						39824: 23539,
						39825: 23557,
						39826: 23559,
						39827: 23560,
						39828: 23565,
						39829: 23571,
						39830: 23584,
						39831: 23586,
						39832: 23592,
						39833: 23608,
						39834: 23609,
						39835: 23617,
						39836: 23622,
						39837: 23630,
						39838: 23635,
						39839: 23632,
						39840: 23631,
						39841: 23409,
						39842: 23660,
						39843: 23662,
						39844: 20066,
						39845: 23670,
						39846: 23673,
						39847: 23692,
						39848: 23697,
						39849: 23700,
						39850: 22939,
						39851: 23723,
						39852: 23739,
						39853: 23734,
						39854: 23740,
						39855: 23735,
						39856: 23749,
						39857: 23742,
						39858: 23751,
						39859: 23769,
						39860: 23785,
						39861: 23805,
						39862: 23802,
						39863: 23789,
						39864: 23948,
						39865: 23786,
						39866: 23819,
						39867: 23829,
						39868: 23831,
						39869: 23900,
						39870: 23839,
						39871: 23835,
						39872: 23825,
						39873: 23828,
						39874: 23842,
						39875: 23834,
						39876: 23833,
						39877: 23832,
						39878: 23884,
						39879: 23890,
						39880: 23886,
						39881: 23883,
						39882: 23916,
						39883: 23923,
						39884: 23926,
						39885: 23943,
						39886: 23940,
						39887: 23938,
						39888: 23970,
						39889: 23965,
						39890: 23980,
						39891: 23982,
						39892: 23997,
						39893: 23952,
						39894: 23991,
						39895: 23996,
						39896: 24009,
						39897: 24013,
						39898: 24019,
						39899: 24018,
						39900: 24022,
						39901: 24027,
						39902: 24043,
						39903: 24050,
						39904: 24053,
						39905: 24075,
						39906: 24090,
						39907: 24089,
						39908: 24081,
						39909: 24091,
						39910: 24118,
						39911: 24119,
						39912: 24132,
						39913: 24131,
						39914: 24128,
						39915: 24142,
						39916: 24151,
						39917: 24148,
						39918: 24159,
						39919: 24162,
						39920: 24164,
						39921: 24135,
						39922: 24181,
						39923: 24182,
						39924: 24186,
						39925: 40636,
						39926: 24191,
						39927: 24224,
						39928: 24257,
						39929: 24258,
						39930: 24264,
						39931: 24272,
						39932: 24271,
						4e4: 24278,
						40001: 24291,
						40002: 24285,
						40003: 24282,
						40004: 24283,
						40005: 24290,
						40006: 24289,
						40007: 24296,
						40008: 24297,
						40009: 24300,
						40010: 24305,
						40011: 24307,
						40012: 24304,
						40013: 24308,
						40014: 24312,
						40015: 24318,
						40016: 24323,
						40017: 24329,
						40018: 24413,
						40019: 24412,
						40020: 24331,
						40021: 24337,
						40022: 24342,
						40023: 24361,
						40024: 24365,
						40025: 24376,
						40026: 24385,
						40027: 24392,
						40028: 24396,
						40029: 24398,
						40030: 24367,
						40031: 24401,
						40032: 24406,
						40033: 24407,
						40034: 24409,
						40035: 24417,
						40036: 24429,
						40037: 24435,
						40038: 24439,
						40039: 24451,
						40040: 24450,
						40041: 24447,
						40042: 24458,
						40043: 24456,
						40044: 24465,
						40045: 24455,
						40046: 24478,
						40047: 24473,
						40048: 24472,
						40049: 24480,
						40050: 24488,
						40051: 24493,
						40052: 24508,
						40053: 24534,
						40054: 24571,
						40055: 24548,
						40056: 24568,
						40057: 24561,
						40058: 24541,
						40059: 24755,
						40060: 24575,
						40061: 24609,
						40062: 24672,
						40064: 24601,
						40065: 24592,
						40066: 24617,
						40067: 24590,
						40068: 24625,
						40069: 24603,
						40070: 24597,
						40071: 24619,
						40072: 24614,
						40073: 24591,
						40074: 24634,
						40075: 24666,
						40076: 24641,
						40077: 24682,
						40078: 24695,
						40079: 24671,
						40080: 24650,
						40081: 24646,
						40082: 24653,
						40083: 24675,
						40084: 24643,
						40085: 24676,
						40086: 24642,
						40087: 24684,
						40088: 24683,
						40089: 24665,
						40090: 24705,
						40091: 24717,
						40092: 24807,
						40093: 24707,
						40094: 24730,
						40095: 24708,
						40096: 24731,
						40097: 24726,
						40098: 24727,
						40099: 24722,
						40100: 24743,
						40101: 24715,
						40102: 24801,
						40103: 24760,
						40104: 24800,
						40105: 24787,
						40106: 24756,
						40107: 24560,
						40108: 24765,
						40109: 24774,
						40110: 24757,
						40111: 24792,
						40112: 24909,
						40113: 24853,
						40114: 24838,
						40115: 24822,
						40116: 24823,
						40117: 24832,
						40118: 24820,
						40119: 24826,
						40120: 24835,
						40121: 24865,
						40122: 24827,
						40123: 24817,
						40124: 24845,
						40125: 24846,
						40126: 24903,
						40127: 24894,
						40128: 24872,
						40129: 24871,
						40130: 24906,
						40131: 24895,
						40132: 24892,
						40133: 24876,
						40134: 24884,
						40135: 24893,
						40136: 24898,
						40137: 24900,
						40138: 24947,
						40139: 24951,
						40140: 24920,
						40141: 24921,
						40142: 24922,
						40143: 24939,
						40144: 24948,
						40145: 24943,
						40146: 24933,
						40147: 24945,
						40148: 24927,
						40149: 24925,
						40150: 24915,
						40151: 24949,
						40152: 24985,
						40153: 24982,
						40154: 24967,
						40155: 25004,
						40156: 24980,
						40157: 24986,
						40158: 24970,
						40159: 24977,
						40160: 25003,
						40161: 25006,
						40162: 25036,
						40163: 25034,
						40164: 25033,
						40165: 25079,
						40166: 25032,
						40167: 25027,
						40168: 25030,
						40169: 25018,
						40170: 25035,
						40171: 32633,
						40172: 25037,
						40173: 25062,
						40174: 25059,
						40175: 25078,
						40176: 25082,
						40177: 25076,
						40178: 25087,
						40179: 25085,
						40180: 25084,
						40181: 25086,
						40182: 25088,
						40183: 25096,
						40184: 25097,
						40185: 25101,
						40186: 25100,
						40187: 25108,
						40188: 25115,
						40256: 25118,
						40257: 25121,
						40258: 25130,
						40259: 25134,
						40260: 25136,
						40261: 25138,
						40262: 25139,
						40263: 25153,
						40264: 25166,
						40265: 25182,
						40266: 25187,
						40267: 25179,
						40268: 25184,
						40269: 25192,
						40270: 25212,
						40271: 25218,
						40272: 25225,
						40273: 25214,
						40274: 25234,
						40275: 25235,
						40276: 25238,
						40277: 25300,
						40278: 25219,
						40279: 25236,
						40280: 25303,
						40281: 25297,
						40282: 25275,
						40283: 25295,
						40284: 25343,
						40285: 25286,
						40286: 25812,
						40287: 25288,
						40288: 25308,
						40289: 25292,
						40290: 25290,
						40291: 25282,
						40292: 25287,
						40293: 25243,
						40294: 25289,
						40295: 25356,
						40296: 25326,
						40297: 25329,
						40298: 25383,
						40299: 25346,
						40300: 25352,
						40301: 25327,
						40302: 25333,
						40303: 25424,
						40304: 25406,
						40305: 25421,
						40306: 25628,
						40307: 25423,
						40308: 25494,
						40309: 25486,
						40310: 25472,
						40311: 25515,
						40312: 25462,
						40313: 25507,
						40314: 25487,
						40315: 25481,
						40316: 25503,
						40317: 25525,
						40318: 25451,
						40320: 25449,
						40321: 25534,
						40322: 25577,
						40323: 25536,
						40324: 25542,
						40325: 25571,
						40326: 25545,
						40327: 25554,
						40328: 25590,
						40329: 25540,
						40330: 25622,
						40331: 25652,
						40332: 25606,
						40333: 25619,
						40334: 25638,
						40335: 25654,
						40336: 25885,
						40337: 25623,
						40338: 25640,
						40339: 25615,
						40340: 25703,
						40341: 25711,
						40342: 25718,
						40343: 25678,
						40344: 25898,
						40345: 25749,
						40346: 25747,
						40347: 25765,
						40348: 25769,
						40349: 25736,
						40350: 25788,
						40351: 25818,
						40352: 25810,
						40353: 25797,
						40354: 25799,
						40355: 25787,
						40356: 25816,
						40357: 25794,
						40358: 25841,
						40359: 25831,
						40360: 33289,
						40361: 25824,
						40362: 25825,
						40363: 25260,
						40364: 25827,
						40365: 25839,
						40366: 25900,
						40367: 25846,
						40368: 25844,
						40369: 25842,
						40370: 25850,
						40371: 25856,
						40372: 25853,
						40373: 25880,
						40374: 25884,
						40375: 25861,
						40376: 25892,
						40377: 25891,
						40378: 25899,
						40379: 25908,
						40380: 25909,
						40381: 25911,
						40382: 25910,
						40383: 25912,
						40384: 30027,
						40385: 25928,
						40386: 25942,
						40387: 25941,
						40388: 25933,
						40389: 25944,
						40390: 25950,
						40391: 25949,
						40392: 25970,
						40393: 25976,
						40394: 25986,
						40395: 25987,
						40396: 35722,
						40397: 26011,
						40398: 26015,
						40399: 26027,
						40400: 26039,
						40401: 26051,
						40402: 26054,
						40403: 26049,
						40404: 26052,
						40405: 26060,
						40406: 26066,
						40407: 26075,
						40408: 26073,
						40409: 26080,
						40410: 26081,
						40411: 26097,
						40412: 26482,
						40413: 26122,
						40414: 26115,
						40415: 26107,
						40416: 26483,
						40417: 26165,
						40418: 26166,
						40419: 26164,
						40420: 26140,
						40421: 26191,
						40422: 26180,
						40423: 26185,
						40424: 26177,
						40425: 26206,
						40426: 26205,
						40427: 26212,
						40428: 26215,
						40429: 26216,
						40430: 26207,
						40431: 26210,
						40432: 26224,
						40433: 26243,
						40434: 26248,
						40435: 26254,
						40436: 26249,
						40437: 26244,
						40438: 26264,
						40439: 26269,
						40440: 26305,
						40441: 26297,
						40442: 26313,
						40443: 26302,
						40444: 26300,
						40512: 26308,
						40513: 26296,
						40514: 26326,
						40515: 26330,
						40516: 26336,
						40517: 26175,
						40518: 26342,
						40519: 26345,
						40520: 26352,
						40521: 26357,
						40522: 26359,
						40523: 26383,
						40524: 26390,
						40525: 26398,
						40526: 26406,
						40527: 26407,
						40528: 38712,
						40529: 26414,
						40530: 26431,
						40531: 26422,
						40532: 26433,
						40533: 26424,
						40534: 26423,
						40535: 26438,
						40536: 26462,
						40537: 26464,
						40538: 26457,
						40539: 26467,
						40540: 26468,
						40541: 26505,
						40542: 26480,
						40543: 26537,
						40544: 26492,
						40545: 26474,
						40546: 26508,
						40547: 26507,
						40548: 26534,
						40549: 26529,
						40550: 26501,
						40551: 26551,
						40552: 26607,
						40553: 26548,
						40554: 26604,
						40555: 26547,
						40556: 26601,
						40557: 26552,
						40558: 26596,
						40559: 26590,
						40560: 26589,
						40561: 26594,
						40562: 26606,
						40563: 26553,
						40564: 26574,
						40565: 26566,
						40566: 26599,
						40567: 27292,
						40568: 26654,
						40569: 26694,
						40570: 26665,
						40571: 26688,
						40572: 26701,
						40573: 26674,
						40574: 26702,
						40576: 26803,
						40577: 26667,
						40578: 26713,
						40579: 26723,
						40580: 26743,
						40581: 26751,
						40582: 26783,
						40583: 26767,
						40584: 26797,
						40585: 26772,
						40586: 26781,
						40587: 26779,
						40588: 26755,
						40589: 27310,
						40590: 26809,
						40591: 26740,
						40592: 26805,
						40593: 26784,
						40594: 26810,
						40595: 26895,
						40596: 26765,
						40597: 26750,
						40598: 26881,
						40599: 26826,
						40600: 26888,
						40601: 26840,
						40602: 26914,
						40603: 26918,
						40604: 26849,
						40605: 26892,
						40606: 26829,
						40607: 26836,
						40608: 26855,
						40609: 26837,
						40610: 26934,
						40611: 26898,
						40612: 26884,
						40613: 26839,
						40614: 26851,
						40615: 26917,
						40616: 26873,
						40617: 26848,
						40618: 26863,
						40619: 26920,
						40620: 26922,
						40621: 26906,
						40622: 26915,
						40623: 26913,
						40624: 26822,
						40625: 27001,
						40626: 26999,
						40627: 26972,
						40628: 27e3,
						40629: 26987,
						40630: 26964,
						40631: 27006,
						40632: 26990,
						40633: 26937,
						40634: 26996,
						40635: 26941,
						40636: 26969,
						40637: 26928,
						40638: 26977,
						40639: 26974,
						40640: 26973,
						40641: 27009,
						40642: 26986,
						40643: 27058,
						40644: 27054,
						40645: 27088,
						40646: 27071,
						40647: 27073,
						40648: 27091,
						40649: 27070,
						40650: 27086,
						40651: 23528,
						40652: 27082,
						40653: 27101,
						40654: 27067,
						40655: 27075,
						40656: 27047,
						40657: 27182,
						40658: 27025,
						40659: 27040,
						40660: 27036,
						40661: 27029,
						40662: 27060,
						40663: 27102,
						40664: 27112,
						40665: 27138,
						40666: 27163,
						40667: 27135,
						40668: 27402,
						40669: 27129,
						40670: 27122,
						40671: 27111,
						40672: 27141,
						40673: 27057,
						40674: 27166,
						40675: 27117,
						40676: 27156,
						40677: 27115,
						40678: 27146,
						40679: 27154,
						40680: 27329,
						40681: 27171,
						40682: 27155,
						40683: 27204,
						40684: 27148,
						40685: 27250,
						40686: 27190,
						40687: 27256,
						40688: 27207,
						40689: 27234,
						40690: 27225,
						40691: 27238,
						40692: 27208,
						40693: 27192,
						40694: 27170,
						40695: 27280,
						40696: 27277,
						40697: 27296,
						40698: 27268,
						40699: 27298,
						40700: 27299,
						40768: 27287,
						40769: 34327,
						40770: 27323,
						40771: 27331,
						40772: 27330,
						40773: 27320,
						40774: 27315,
						40775: 27308,
						40776: 27358,
						40777: 27345,
						40778: 27359,
						40779: 27306,
						40780: 27354,
						40781: 27370,
						40782: 27387,
						40783: 27397,
						40784: 34326,
						40785: 27386,
						40786: 27410,
						40787: 27414,
						40788: 39729,
						40789: 27423,
						40790: 27448,
						40791: 27447,
						40792: 30428,
						40793: 27449,
						40794: 39150,
						40795: 27463,
						40796: 27459,
						40797: 27465,
						40798: 27472,
						40799: 27481,
						40800: 27476,
						40801: 27483,
						40802: 27487,
						40803: 27489,
						40804: 27512,
						40805: 27513,
						40806: 27519,
						40807: 27520,
						40808: 27524,
						40809: 27523,
						40810: 27533,
						40811: 27544,
						40812: 27541,
						40813: 27550,
						40814: 27556,
						40815: 27562,
						40816: 27563,
						40817: 27567,
						40818: 27570,
						40819: 27569,
						40820: 27571,
						40821: 27575,
						40822: 27580,
						40823: 27590,
						40824: 27595,
						40825: 27603,
						40826: 27615,
						40827: 27628,
						40828: 27627,
						40829: 27635,
						40830: 27631,
						40832: 40638,
						40833: 27656,
						40834: 27667,
						40835: 27668,
						40836: 27675,
						40837: 27684,
						40838: 27683,
						40839: 27742,
						40840: 27733,
						40841: 27746,
						40842: 27754,
						40843: 27778,
						40844: 27789,
						40845: 27802,
						40846: 27777,
						40847: 27803,
						40848: 27774,
						40849: 27752,
						40850: 27763,
						40851: 27794,
						40852: 27792,
						40853: 27844,
						40854: 27889,
						40855: 27859,
						40856: 27837,
						40857: 27863,
						40858: 27845,
						40859: 27869,
						40860: 27822,
						40861: 27825,
						40862: 27838,
						40863: 27834,
						40864: 27867,
						40865: 27887,
						40866: 27865,
						40867: 27882,
						40868: 27935,
						40869: 34893,
						40870: 27958,
						40871: 27947,
						40872: 27965,
						40873: 27960,
						40874: 27929,
						40875: 27957,
						40876: 27955,
						40877: 27922,
						40878: 27916,
						40879: 28003,
						40880: 28051,
						40881: 28004,
						40882: 27994,
						40883: 28025,
						40884: 27993,
						40885: 28046,
						40886: 28053,
						40887: 28644,
						40888: 28037,
						40889: 28153,
						40890: 28181,
						40891: 28170,
						40892: 28085,
						40893: 28103,
						40894: 28134,
						40895: 28088,
						40896: 28102,
						40897: 28140,
						40898: 28126,
						40899: 28108,
						40900: 28136,
						40901: 28114,
						40902: 28101,
						40903: 28154,
						40904: 28121,
						40905: 28132,
						40906: 28117,
						40907: 28138,
						40908: 28142,
						40909: 28205,
						40910: 28270,
						40911: 28206,
						40912: 28185,
						40913: 28274,
						40914: 28255,
						40915: 28222,
						40916: 28195,
						40917: 28267,
						40918: 28203,
						40919: 28278,
						40920: 28237,
						40921: 28191,
						40922: 28227,
						40923: 28218,
						40924: 28238,
						40925: 28196,
						40926: 28415,
						40927: 28189,
						40928: 28216,
						40929: 28290,
						40930: 28330,
						40931: 28312,
						40932: 28361,
						40933: 28343,
						40934: 28371,
						40935: 28349,
						40936: 28335,
						40937: 28356,
						40938: 28338,
						40939: 28372,
						40940: 28373,
						40941: 28303,
						40942: 28325,
						40943: 28354,
						40944: 28319,
						40945: 28481,
						40946: 28433,
						40947: 28748,
						40948: 28396,
						40949: 28408,
						40950: 28414,
						40951: 28479,
						40952: 28402,
						40953: 28465,
						40954: 28399,
						40955: 28466,
						40956: 28364,
						161: 65377,
						162: 65378,
						163: 65379,
						164: 65380,
						165: 65381,
						166: 65382,
						167: 65383,
						168: 65384,
						169: 65385,
						170: 65386,
						171: 65387,
						172: 65388,
						173: 65389,
						174: 65390,
						175: 65391,
						176: 65392,
						177: 65393,
						178: 65394,
						179: 65395,
						180: 65396,
						181: 65397,
						182: 65398,
						183: 65399,
						184: 65400,
						185: 65401,
						186: 65402,
						187: 65403,
						188: 65404,
						189: 65405,
						190: 65406,
						191: 65407,
						192: 65408,
						193: 65409,
						194: 65410,
						195: 65411,
						196: 65412,
						197: 65413,
						198: 65414,
						199: 65415,
						200: 65416,
						201: 65417,
						202: 65418,
						203: 65419,
						204: 65420,
						205: 65421,
						206: 65422,
						207: 65423,
						208: 65424,
						209: 65425,
						210: 65426,
						211: 65427,
						212: 65428,
						213: 65429,
						214: 65430,
						215: 65431,
						216: 65432,
						217: 65433,
						218: 65434,
						219: 65435,
						220: 65436,
						221: 65437,
						222: 65438,
						223: 65439,
						57408: 28478,
						57409: 28435,
						57410: 28407,
						57411: 28550,
						57412: 28538,
						57413: 28536,
						57414: 28545,
						57415: 28544,
						57416: 28527,
						57417: 28507,
						57418: 28659,
						57419: 28525,
						57420: 28546,
						57421: 28540,
						57422: 28504,
						57423: 28558,
						57424: 28561,
						57425: 28610,
						57426: 28518,
						57427: 28595,
						57428: 28579,
						57429: 28577,
						57430: 28580,
						57431: 28601,
						57432: 28614,
						57433: 28586,
						57434: 28639,
						57435: 28629,
						57436: 28652,
						57437: 28628,
						57438: 28632,
						57439: 28657,
						57440: 28654,
						57441: 28635,
						57442: 28681,
						57443: 28683,
						57444: 28666,
						57445: 28689,
						57446: 28673,
						57447: 28687,
						57448: 28670,
						57449: 28699,
						57450: 28698,
						57451: 28532,
						57452: 28701,
						57453: 28696,
						57454: 28703,
						57455: 28720,
						57456: 28734,
						57457: 28722,
						57458: 28753,
						57459: 28771,
						57460: 28825,
						57461: 28818,
						57462: 28847,
						57463: 28913,
						57464: 28844,
						57465: 28856,
						57466: 28851,
						57467: 28846,
						57468: 28895,
						57469: 28875,
						57470: 28893,
						57472: 28889,
						57473: 28937,
						57474: 28925,
						57475: 28956,
						57476: 28953,
						57477: 29029,
						57478: 29013,
						57479: 29064,
						57480: 29030,
						57481: 29026,
						57482: 29004,
						57483: 29014,
						57484: 29036,
						57485: 29071,
						57486: 29179,
						57487: 29060,
						57488: 29077,
						57489: 29096,
						57490: 29100,
						57491: 29143,
						57492: 29113,
						57493: 29118,
						57494: 29138,
						57495: 29129,
						57496: 29140,
						57497: 29134,
						57498: 29152,
						57499: 29164,
						57500: 29159,
						57501: 29173,
						57502: 29180,
						57503: 29177,
						57504: 29183,
						57505: 29197,
						57506: 29200,
						57507: 29211,
						57508: 29224,
						57509: 29229,
						57510: 29228,
						57511: 29232,
						57512: 29234,
						57513: 29243,
						57514: 29244,
						57515: 29247,
						57516: 29248,
						57517: 29254,
						57518: 29259,
						57519: 29272,
						57520: 29300,
						57521: 29310,
						57522: 29314,
						57523: 29313,
						57524: 29319,
						57525: 29330,
						57526: 29334,
						57527: 29346,
						57528: 29351,
						57529: 29369,
						57530: 29362,
						57531: 29379,
						57532: 29382,
						57533: 29380,
						57534: 29390,
						57535: 29394,
						57536: 29410,
						57537: 29408,
						57538: 29409,
						57539: 29433,
						57540: 29431,
						57541: 20495,
						57542: 29463,
						57543: 29450,
						57544: 29468,
						57545: 29462,
						57546: 29469,
						57547: 29492,
						57548: 29487,
						57549: 29481,
						57550: 29477,
						57551: 29502,
						57552: 29518,
						57553: 29519,
						57554: 40664,
						57555: 29527,
						57556: 29546,
						57557: 29544,
						57558: 29552,
						57559: 29560,
						57560: 29557,
						57561: 29563,
						57562: 29562,
						57563: 29640,
						57564: 29619,
						57565: 29646,
						57566: 29627,
						57567: 29632,
						57568: 29669,
						57569: 29678,
						57570: 29662,
						57571: 29858,
						57572: 29701,
						57573: 29807,
						57574: 29733,
						57575: 29688,
						57576: 29746,
						57577: 29754,
						57578: 29781,
						57579: 29759,
						57580: 29791,
						57581: 29785,
						57582: 29761,
						57583: 29788,
						57584: 29801,
						57585: 29808,
						57586: 29795,
						57587: 29802,
						57588: 29814,
						57589: 29822,
						57590: 29835,
						57591: 29854,
						57592: 29863,
						57593: 29898,
						57594: 29903,
						57595: 29908,
						57596: 29681,
						57664: 29920,
						57665: 29923,
						57666: 29927,
						57667: 29929,
						57668: 29934,
						57669: 29938,
						57670: 29936,
						57671: 29937,
						57672: 29944,
						57673: 29943,
						57674: 29956,
						57675: 29955,
						57676: 29957,
						57677: 29964,
						57678: 29966,
						57679: 29965,
						57680: 29973,
						57681: 29971,
						57682: 29982,
						57683: 29990,
						57684: 29996,
						57685: 30012,
						57686: 30020,
						57687: 30029,
						57688: 30026,
						57689: 30025,
						57690: 30043,
						57691: 30022,
						57692: 30042,
						57693: 30057,
						57694: 30052,
						57695: 30055,
						57696: 30059,
						57697: 30061,
						57698: 30072,
						57699: 30070,
						57700: 30086,
						57701: 30087,
						57702: 30068,
						57703: 30090,
						57704: 30089,
						57705: 30082,
						57706: 30100,
						57707: 30106,
						57708: 30109,
						57709: 30117,
						57710: 30115,
						57711: 30146,
						57712: 30131,
						57713: 30147,
						57714: 30133,
						57715: 30141,
						57716: 30136,
						57717: 30140,
						57718: 30129,
						57719: 30157,
						57720: 30154,
						57721: 30162,
						57722: 30169,
						57723: 30179,
						57724: 30174,
						57725: 30206,
						57726: 30207,
						57728: 30204,
						57729: 30209,
						57730: 30192,
						57731: 30202,
						57732: 30194,
						57733: 30195,
						57734: 30219,
						57735: 30221,
						57736: 30217,
						57737: 30239,
						57738: 30247,
						57739: 30240,
						57740: 30241,
						57741: 30242,
						57742: 30244,
						57743: 30260,
						57744: 30256,
						57745: 30267,
						57746: 30279,
						57747: 30280,
						57748: 30278,
						57749: 30300,
						57750: 30296,
						57751: 30305,
						57752: 30306,
						57753: 30312,
						57754: 30313,
						57755: 30314,
						57756: 30311,
						57757: 30316,
						57758: 30320,
						57759: 30322,
						57760: 30326,
						57761: 30328,
						57762: 30332,
						57763: 30336,
						57764: 30339,
						57765: 30344,
						57766: 30347,
						57767: 30350,
						57768: 30358,
						57769: 30355,
						57770: 30361,
						57771: 30362,
						57772: 30384,
						57773: 30388,
						57774: 30392,
						57775: 30393,
						57776: 30394,
						57777: 30402,
						57778: 30413,
						57779: 30422,
						57780: 30418,
						57781: 30430,
						57782: 30433,
						57783: 30437,
						57784: 30439,
						57785: 30442,
						57786: 34351,
						57787: 30459,
						57788: 30472,
						57789: 30471,
						57790: 30468,
						57791: 30505,
						57792: 30500,
						57793: 30494,
						57794: 30501,
						57795: 30502,
						57796: 30491,
						57797: 30519,
						57798: 30520,
						57799: 30535,
						57800: 30554,
						57801: 30568,
						57802: 30571,
						57803: 30555,
						57804: 30565,
						57805: 30591,
						57806: 30590,
						57807: 30585,
						57808: 30606,
						57809: 30603,
						57810: 30609,
						57811: 30624,
						57812: 30622,
						57813: 30640,
						57814: 30646,
						57815: 30649,
						57816: 30655,
						57817: 30652,
						57818: 30653,
						57819: 30651,
						57820: 30663,
						57821: 30669,
						57822: 30679,
						57823: 30682,
						57824: 30684,
						57825: 30691,
						57826: 30702,
						57827: 30716,
						57828: 30732,
						57829: 30738,
						57830: 31014,
						57831: 30752,
						57832: 31018,
						57833: 30789,
						57834: 30862,
						57835: 30836,
						57836: 30854,
						57837: 30844,
						57838: 30874,
						57839: 30860,
						57840: 30883,
						57841: 30901,
						57842: 30890,
						57843: 30895,
						57844: 30929,
						57845: 30918,
						57846: 30923,
						57847: 30932,
						57848: 30910,
						57849: 30908,
						57850: 30917,
						57851: 30922,
						57852: 30956,
						57920: 30951,
						57921: 30938,
						57922: 30973,
						57923: 30964,
						57924: 30983,
						57925: 30994,
						57926: 30993,
						57927: 31001,
						57928: 31020,
						57929: 31019,
						57930: 31040,
						57931: 31072,
						57932: 31063,
						57933: 31071,
						57934: 31066,
						57935: 31061,
						57936: 31059,
						57937: 31098,
						57938: 31103,
						57939: 31114,
						57940: 31133,
						57941: 31143,
						57942: 40779,
						57943: 31146,
						57944: 31150,
						57945: 31155,
						57946: 31161,
						57947: 31162,
						57948: 31177,
						57949: 31189,
						57950: 31207,
						57951: 31212,
						57952: 31201,
						57953: 31203,
						57954: 31240,
						57955: 31245,
						57956: 31256,
						57957: 31257,
						57958: 31264,
						57959: 31263,
						57960: 31104,
						57961: 31281,
						57962: 31291,
						57963: 31294,
						57964: 31287,
						57965: 31299,
						57966: 31319,
						57967: 31305,
						57968: 31329,
						57969: 31330,
						57970: 31337,
						57971: 40861,
						57972: 31344,
						57973: 31353,
						57974: 31357,
						57975: 31368,
						57976: 31383,
						57977: 31381,
						57978: 31384,
						57979: 31382,
						57980: 31401,
						57981: 31432,
						57982: 31408,
						57984: 31414,
						57985: 31429,
						57986: 31428,
						57987: 31423,
						57988: 36995,
						57989: 31431,
						57990: 31434,
						57991: 31437,
						57992: 31439,
						57993: 31445,
						57994: 31443,
						57995: 31449,
						57996: 31450,
						57997: 31453,
						57998: 31457,
						57999: 31458,
						58e3: 31462,
						58001: 31469,
						58002: 31472,
						58003: 31490,
						58004: 31503,
						58005: 31498,
						58006: 31494,
						58007: 31539,
						58008: 31512,
						58009: 31513,
						58010: 31518,
						58011: 31541,
						58012: 31528,
						58013: 31542,
						58014: 31568,
						58015: 31610,
						58016: 31492,
						58017: 31565,
						58018: 31499,
						58019: 31564,
						58020: 31557,
						58021: 31605,
						58022: 31589,
						58023: 31604,
						58024: 31591,
						58025: 31600,
						58026: 31601,
						58027: 31596,
						58028: 31598,
						58029: 31645,
						58030: 31640,
						58031: 31647,
						58032: 31629,
						58033: 31644,
						58034: 31642,
						58035: 31627,
						58036: 31634,
						58037: 31631,
						58038: 31581,
						58039: 31641,
						58040: 31691,
						58041: 31681,
						58042: 31692,
						58043: 31695,
						58044: 31668,
						58045: 31686,
						58046: 31709,
						58047: 31721,
						58048: 31761,
						58049: 31764,
						58050: 31718,
						58051: 31717,
						58052: 31840,
						58053: 31744,
						58054: 31751,
						58055: 31763,
						58056: 31731,
						58057: 31735,
						58058: 31767,
						58059: 31757,
						58060: 31734,
						58061: 31779,
						58062: 31783,
						58063: 31786,
						58064: 31775,
						58065: 31799,
						58066: 31787,
						58067: 31805,
						58068: 31820,
						58069: 31811,
						58070: 31828,
						58071: 31823,
						58072: 31808,
						58073: 31824,
						58074: 31832,
						58075: 31839,
						58076: 31844,
						58077: 31830,
						58078: 31845,
						58079: 31852,
						58080: 31861,
						58081: 31875,
						58082: 31888,
						58083: 31908,
						58084: 31917,
						58085: 31906,
						58086: 31915,
						58087: 31905,
						58088: 31912,
						58089: 31923,
						58090: 31922,
						58091: 31921,
						58092: 31918,
						58093: 31929,
						58094: 31933,
						58095: 31936,
						58096: 31941,
						58097: 31938,
						58098: 31960,
						58099: 31954,
						58100: 31964,
						58101: 31970,
						58102: 39739,
						58103: 31983,
						58104: 31986,
						58105: 31988,
						58106: 31990,
						58107: 31994,
						58108: 32006,
						58176: 32002,
						58177: 32028,
						58178: 32021,
						58179: 32010,
						58180: 32069,
						58181: 32075,
						58182: 32046,
						58183: 32050,
						58184: 32063,
						58185: 32053,
						58186: 32070,
						58187: 32115,
						58188: 32086,
						58189: 32078,
						58190: 32114,
						58191: 32104,
						58192: 32110,
						58193: 32079,
						58194: 32099,
						58195: 32147,
						58196: 32137,
						58197: 32091,
						58198: 32143,
						58199: 32125,
						58200: 32155,
						58201: 32186,
						58202: 32174,
						58203: 32163,
						58204: 32181,
						58205: 32199,
						58206: 32189,
						58207: 32171,
						58208: 32317,
						58209: 32162,
						58210: 32175,
						58211: 32220,
						58212: 32184,
						58213: 32159,
						58214: 32176,
						58215: 32216,
						58216: 32221,
						58217: 32228,
						58218: 32222,
						58219: 32251,
						58220: 32242,
						58221: 32225,
						58222: 32261,
						58223: 32266,
						58224: 32291,
						58225: 32289,
						58226: 32274,
						58227: 32305,
						58228: 32287,
						58229: 32265,
						58230: 32267,
						58231: 32290,
						58232: 32326,
						58233: 32358,
						58234: 32315,
						58235: 32309,
						58236: 32313,
						58237: 32323,
						58238: 32311,
						58240: 32306,
						58241: 32314,
						58242: 32359,
						58243: 32349,
						58244: 32342,
						58245: 32350,
						58246: 32345,
						58247: 32346,
						58248: 32377,
						58249: 32362,
						58250: 32361,
						58251: 32380,
						58252: 32379,
						58253: 32387,
						58254: 32213,
						58255: 32381,
						58256: 36782,
						58257: 32383,
						58258: 32392,
						58259: 32393,
						58260: 32396,
						58261: 32402,
						58262: 32400,
						58263: 32403,
						58264: 32404,
						58265: 32406,
						58266: 32398,
						58267: 32411,
						58268: 32412,
						58269: 32568,
						58270: 32570,
						58271: 32581,
						58272: 32588,
						58273: 32589,
						58274: 32590,
						58275: 32592,
						58276: 32593,
						58277: 32597,
						58278: 32596,
						58279: 32600,
						58280: 32607,
						58281: 32608,
						58282: 32616,
						58283: 32617,
						58284: 32615,
						58285: 32632,
						58286: 32642,
						58287: 32646,
						58288: 32643,
						58289: 32648,
						58290: 32647,
						58291: 32652,
						58292: 32660,
						58293: 32670,
						58294: 32669,
						58295: 32666,
						58296: 32675,
						58297: 32687,
						58298: 32690,
						58299: 32697,
						58300: 32686,
						58301: 32694,
						58302: 32696,
						58303: 35697,
						58304: 32709,
						58305: 32710,
						58306: 32714,
						58307: 32725,
						58308: 32724,
						58309: 32737,
						58310: 32742,
						58311: 32745,
						58312: 32755,
						58313: 32761,
						58314: 39132,
						58315: 32774,
						58316: 32772,
						58317: 32779,
						58318: 32786,
						58319: 32792,
						58320: 32793,
						58321: 32796,
						58322: 32801,
						58323: 32808,
						58324: 32831,
						58325: 32827,
						58326: 32842,
						58327: 32838,
						58328: 32850,
						58329: 32856,
						58330: 32858,
						58331: 32863,
						58332: 32866,
						58333: 32872,
						58334: 32883,
						58335: 32882,
						58336: 32880,
						58337: 32886,
						58338: 32889,
						58339: 32893,
						58340: 32895,
						58341: 32900,
						58342: 32902,
						58343: 32901,
						58344: 32923,
						58345: 32915,
						58346: 32922,
						58347: 32941,
						58348: 20880,
						58349: 32940,
						58350: 32987,
						58351: 32997,
						58352: 32985,
						58353: 32989,
						58354: 32964,
						58355: 32986,
						58356: 32982,
						58357: 33033,
						58358: 33007,
						58359: 33009,
						58360: 33051,
						58361: 33065,
						58362: 33059,
						58363: 33071,
						58364: 33099,
						58432: 38539,
						58433: 33094,
						58434: 33086,
						58435: 33107,
						58436: 33105,
						58437: 33020,
						58438: 33137,
						58439: 33134,
						58440: 33125,
						58441: 33126,
						58442: 33140,
						58443: 33155,
						58444: 33160,
						58445: 33162,
						58446: 33152,
						58447: 33154,
						58448: 33184,
						58449: 33173,
						58450: 33188,
						58451: 33187,
						58452: 33119,
						58453: 33171,
						58454: 33193,
						58455: 33200,
						58456: 33205,
						58457: 33214,
						58458: 33208,
						58459: 33213,
						58460: 33216,
						58461: 33218,
						58462: 33210,
						58463: 33225,
						58464: 33229,
						58465: 33233,
						58466: 33241,
						58467: 33240,
						58468: 33224,
						58469: 33242,
						58470: 33247,
						58471: 33248,
						58472: 33255,
						58473: 33274,
						58474: 33275,
						58475: 33278,
						58476: 33281,
						58477: 33282,
						58478: 33285,
						58479: 33287,
						58480: 33290,
						58481: 33293,
						58482: 33296,
						58483: 33302,
						58484: 33321,
						58485: 33323,
						58486: 33336,
						58487: 33331,
						58488: 33344,
						58489: 33369,
						58490: 33368,
						58491: 33373,
						58492: 33370,
						58493: 33375,
						58494: 33380,
						58496: 33378,
						58497: 33384,
						58498: 33386,
						58499: 33387,
						58500: 33326,
						58501: 33393,
						58502: 33399,
						58503: 33400,
						58504: 33406,
						58505: 33421,
						58506: 33426,
						58507: 33451,
						58508: 33439,
						58509: 33467,
						58510: 33452,
						58511: 33505,
						58512: 33507,
						58513: 33503,
						58514: 33490,
						58515: 33524,
						58516: 33523,
						58517: 33530,
						58518: 33683,
						58519: 33539,
						58520: 33531,
						58521: 33529,
						58522: 33502,
						58523: 33542,
						58524: 33500,
						58525: 33545,
						58526: 33497,
						58527: 33589,
						58528: 33588,
						58529: 33558,
						58530: 33586,
						58531: 33585,
						58532: 33600,
						58533: 33593,
						58534: 33616,
						58535: 33605,
						58536: 33583,
						58537: 33579,
						58538: 33559,
						58539: 33560,
						58540: 33669,
						58541: 33690,
						58542: 33706,
						58543: 33695,
						58544: 33698,
						58545: 33686,
						58546: 33571,
						58547: 33678,
						58548: 33671,
						58549: 33674,
						58550: 33660,
						58551: 33717,
						58552: 33651,
						58553: 33653,
						58554: 33696,
						58555: 33673,
						58556: 33704,
						58557: 33780,
						58558: 33811,
						58559: 33771,
						58560: 33742,
						58561: 33789,
						58562: 33795,
						58563: 33752,
						58564: 33803,
						58565: 33729,
						58566: 33783,
						58567: 33799,
						58568: 33760,
						58569: 33778,
						58570: 33805,
						58571: 33826,
						58572: 33824,
						58573: 33725,
						58574: 33848,
						58575: 34054,
						58576: 33787,
						58577: 33901,
						58578: 33834,
						58579: 33852,
						58580: 34138,
						58581: 33924,
						58582: 33911,
						58583: 33899,
						58584: 33965,
						58585: 33902,
						58586: 33922,
						58587: 33897,
						58588: 33862,
						58589: 33836,
						58590: 33903,
						58591: 33913,
						58592: 33845,
						58593: 33994,
						58594: 33890,
						58595: 33977,
						58596: 33983,
						58597: 33951,
						58598: 34009,
						58599: 33997,
						58600: 33979,
						58601: 34010,
						58602: 34e3,
						58603: 33985,
						58604: 33990,
						58605: 34006,
						58606: 33953,
						58607: 34081,
						58608: 34047,
						58609: 34036,
						58610: 34071,
						58611: 34072,
						58612: 34092,
						58613: 34079,
						58614: 34069,
						58615: 34068,
						58616: 34044,
						58617: 34112,
						58618: 34147,
						58619: 34136,
						58620: 34120,
						58688: 34113,
						58689: 34306,
						58690: 34123,
						58691: 34133,
						58692: 34176,
						58693: 34212,
						58694: 34184,
						58695: 34193,
						58696: 34186,
						58697: 34216,
						58698: 34157,
						58699: 34196,
						58700: 34203,
						58701: 34282,
						58702: 34183,
						58703: 34204,
						58704: 34167,
						58705: 34174,
						58706: 34192,
						58707: 34249,
						58708: 34234,
						58709: 34255,
						58710: 34233,
						58711: 34256,
						58712: 34261,
						58713: 34269,
						58714: 34277,
						58715: 34268,
						58716: 34297,
						58717: 34314,
						58718: 34323,
						58719: 34315,
						58720: 34302,
						58721: 34298,
						58722: 34310,
						58723: 34338,
						58724: 34330,
						58725: 34352,
						58726: 34367,
						58727: 34381,
						58728: 20053,
						58729: 34388,
						58730: 34399,
						58731: 34407,
						58732: 34417,
						58733: 34451,
						58734: 34467,
						58735: 34473,
						58736: 34474,
						58737: 34443,
						58738: 34444,
						58739: 34486,
						58740: 34479,
						58741: 34500,
						58742: 34502,
						58743: 34480,
						58744: 34505,
						58745: 34851,
						58746: 34475,
						58747: 34516,
						58748: 34526,
						58749: 34537,
						58750: 34540,
						58752: 34527,
						58753: 34523,
						58754: 34543,
						58755: 34578,
						58756: 34566,
						58757: 34568,
						58758: 34560,
						58759: 34563,
						58760: 34555,
						58761: 34577,
						58762: 34569,
						58763: 34573,
						58764: 34553,
						58765: 34570,
						58766: 34612,
						58767: 34623,
						58768: 34615,
						58769: 34619,
						58770: 34597,
						58771: 34601,
						58772: 34586,
						58773: 34656,
						58774: 34655,
						58775: 34680,
						58776: 34636,
						58777: 34638,
						58778: 34676,
						58779: 34647,
						58780: 34664,
						58781: 34670,
						58782: 34649,
						58783: 34643,
						58784: 34659,
						58785: 34666,
						58786: 34821,
						58787: 34722,
						58788: 34719,
						58789: 34690,
						58790: 34735,
						58791: 34763,
						58792: 34749,
						58793: 34752,
						58794: 34768,
						58795: 38614,
						58796: 34731,
						58797: 34756,
						58798: 34739,
						58799: 34759,
						58800: 34758,
						58801: 34747,
						58802: 34799,
						58803: 34802,
						58804: 34784,
						58805: 34831,
						58806: 34829,
						58807: 34814,
						58808: 34806,
						58809: 34807,
						58810: 34830,
						58811: 34770,
						58812: 34833,
						58813: 34838,
						58814: 34837,
						58815: 34850,
						58816: 34849,
						58817: 34865,
						58818: 34870,
						58819: 34873,
						58820: 34855,
						58821: 34875,
						58822: 34884,
						58823: 34882,
						58824: 34898,
						58825: 34905,
						58826: 34910,
						58827: 34914,
						58828: 34923,
						58829: 34945,
						58830: 34942,
						58831: 34974,
						58832: 34933,
						58833: 34941,
						58834: 34997,
						58835: 34930,
						58836: 34946,
						58837: 34967,
						58838: 34962,
						58839: 34990,
						58840: 34969,
						58841: 34978,
						58842: 34957,
						58843: 34980,
						58844: 34992,
						58845: 35007,
						58846: 34993,
						58847: 35011,
						58848: 35012,
						58849: 35028,
						58850: 35032,
						58851: 35033,
						58852: 35037,
						58853: 35065,
						58854: 35074,
						58855: 35068,
						58856: 35060,
						58857: 35048,
						58858: 35058,
						58859: 35076,
						58860: 35084,
						58861: 35082,
						58862: 35091,
						58863: 35139,
						58864: 35102,
						58865: 35109,
						58866: 35114,
						58867: 35115,
						58868: 35137,
						58869: 35140,
						58870: 35131,
						58871: 35126,
						58872: 35128,
						58873: 35148,
						58874: 35101,
						58875: 35168,
						58876: 35166,
						58944: 35174,
						58945: 35172,
						58946: 35181,
						58947: 35178,
						58948: 35183,
						58949: 35188,
						58950: 35191,
						58951: 35198,
						58952: 35203,
						58953: 35208,
						58954: 35210,
						58955: 35219,
						58956: 35224,
						58957: 35233,
						58958: 35241,
						58959: 35238,
						58960: 35244,
						58961: 35247,
						58962: 35250,
						58963: 35258,
						58964: 35261,
						58965: 35263,
						58966: 35264,
						58967: 35290,
						58968: 35292,
						58969: 35293,
						58970: 35303,
						58971: 35316,
						58972: 35320,
						58973: 35331,
						58974: 35350,
						58975: 35344,
						58976: 35340,
						58977: 35355,
						58978: 35357,
						58979: 35365,
						58980: 35382,
						58981: 35393,
						58982: 35419,
						58983: 35410,
						58984: 35398,
						58985: 35400,
						58986: 35452,
						58987: 35437,
						58988: 35436,
						58989: 35426,
						58990: 35461,
						58991: 35458,
						58992: 35460,
						58993: 35496,
						58994: 35489,
						58995: 35473,
						58996: 35493,
						58997: 35494,
						58998: 35482,
						58999: 35491,
						59e3: 35524,
						59001: 35533,
						59002: 35522,
						59003: 35546,
						59004: 35563,
						59005: 35571,
						59006: 35559,
						59008: 35556,
						59009: 35569,
						59010: 35604,
						59011: 35552,
						59012: 35554,
						59013: 35575,
						59014: 35550,
						59015: 35547,
						59016: 35596,
						59017: 35591,
						59018: 35610,
						59019: 35553,
						59020: 35606,
						59021: 35600,
						59022: 35607,
						59023: 35616,
						59024: 35635,
						59025: 38827,
						59026: 35622,
						59027: 35627,
						59028: 35646,
						59029: 35624,
						59030: 35649,
						59031: 35660,
						59032: 35663,
						59033: 35662,
						59034: 35657,
						59035: 35670,
						59036: 35675,
						59037: 35674,
						59038: 35691,
						59039: 35679,
						59040: 35692,
						59041: 35695,
						59042: 35700,
						59043: 35709,
						59044: 35712,
						59045: 35724,
						59046: 35726,
						59047: 35730,
						59048: 35731,
						59049: 35734,
						59050: 35737,
						59051: 35738,
						59052: 35898,
						59053: 35905,
						59054: 35903,
						59055: 35912,
						59056: 35916,
						59057: 35918,
						59058: 35920,
						59059: 35925,
						59060: 35938,
						59061: 35948,
						59062: 35960,
						59063: 35962,
						59064: 35970,
						59065: 35977,
						59066: 35973,
						59067: 35978,
						59068: 35981,
						59069: 35982,
						59070: 35988,
						59071: 35964,
						59072: 35992,
						59073: 25117,
						59074: 36013,
						59075: 36010,
						59076: 36029,
						59077: 36018,
						59078: 36019,
						59079: 36014,
						59080: 36022,
						59081: 36040,
						59082: 36033,
						59083: 36068,
						59084: 36067,
						59085: 36058,
						59086: 36093,
						59087: 36090,
						59088: 36091,
						59089: 36100,
						59090: 36101,
						59091: 36106,
						59092: 36103,
						59093: 36111,
						59094: 36109,
						59095: 36112,
						59096: 40782,
						59097: 36115,
						59098: 36045,
						59099: 36116,
						59100: 36118,
						59101: 36199,
						59102: 36205,
						59103: 36209,
						59104: 36211,
						59105: 36225,
						59106: 36249,
						59107: 36290,
						59108: 36286,
						59109: 36282,
						59110: 36303,
						59111: 36314,
						59112: 36310,
						59113: 36300,
						59114: 36315,
						59115: 36299,
						59116: 36330,
						59117: 36331,
						59118: 36319,
						59119: 36323,
						59120: 36348,
						59121: 36360,
						59122: 36361,
						59123: 36351,
						59124: 36381,
						59125: 36382,
						59126: 36368,
						59127: 36383,
						59128: 36418,
						59129: 36405,
						59130: 36400,
						59131: 36404,
						59132: 36426,
						59200: 36423,
						59201: 36425,
						59202: 36428,
						59203: 36432,
						59204: 36424,
						59205: 36441,
						59206: 36452,
						59207: 36448,
						59208: 36394,
						59209: 36451,
						59210: 36437,
						59211: 36470,
						59212: 36466,
						59213: 36476,
						59214: 36481,
						59215: 36487,
						59216: 36485,
						59217: 36484,
						59218: 36491,
						59219: 36490,
						59220: 36499,
						59221: 36497,
						59222: 36500,
						59223: 36505,
						59224: 36522,
						59225: 36513,
						59226: 36524,
						59227: 36528,
						59228: 36550,
						59229: 36529,
						59230: 36542,
						59231: 36549,
						59232: 36552,
						59233: 36555,
						59234: 36571,
						59235: 36579,
						59236: 36604,
						59237: 36603,
						59238: 36587,
						59239: 36606,
						59240: 36618,
						59241: 36613,
						59242: 36629,
						59243: 36626,
						59244: 36633,
						59245: 36627,
						59246: 36636,
						59247: 36639,
						59248: 36635,
						59249: 36620,
						59250: 36646,
						59251: 36659,
						59252: 36667,
						59253: 36665,
						59254: 36677,
						59255: 36674,
						59256: 36670,
						59257: 36684,
						59258: 36681,
						59259: 36678,
						59260: 36686,
						59261: 36695,
						59262: 36700,
						59264: 36706,
						59265: 36707,
						59266: 36708,
						59267: 36764,
						59268: 36767,
						59269: 36771,
						59270: 36781,
						59271: 36783,
						59272: 36791,
						59273: 36826,
						59274: 36837,
						59275: 36834,
						59276: 36842,
						59277: 36847,
						59278: 36999,
						59279: 36852,
						59280: 36869,
						59281: 36857,
						59282: 36858,
						59283: 36881,
						59284: 36885,
						59285: 36897,
						59286: 36877,
						59287: 36894,
						59288: 36886,
						59289: 36875,
						59290: 36903,
						59291: 36918,
						59292: 36917,
						59293: 36921,
						59294: 36856,
						59295: 36943,
						59296: 36944,
						59297: 36945,
						59298: 36946,
						59299: 36878,
						59300: 36937,
						59301: 36926,
						59302: 36950,
						59303: 36952,
						59304: 36958,
						59305: 36968,
						59306: 36975,
						59307: 36982,
						59308: 38568,
						59309: 36978,
						59310: 36994,
						59311: 36989,
						59312: 36993,
						59313: 36992,
						59314: 37002,
						59315: 37001,
						59316: 37007,
						59317: 37032,
						59318: 37039,
						59319: 37041,
						59320: 37045,
						59321: 37090,
						59322: 37092,
						59323: 25160,
						59324: 37083,
						59325: 37122,
						59326: 37138,
						59327: 37145,
						59328: 37170,
						59329: 37168,
						59330: 37194,
						59331: 37206,
						59332: 37208,
						59333: 37219,
						59334: 37221,
						59335: 37225,
						59336: 37235,
						59337: 37234,
						59338: 37259,
						59339: 37257,
						59340: 37250,
						59341: 37282,
						59342: 37291,
						59343: 37295,
						59344: 37290,
						59345: 37301,
						59346: 37300,
						59347: 37306,
						59348: 37312,
						59349: 37313,
						59350: 37321,
						59351: 37323,
						59352: 37328,
						59353: 37334,
						59354: 37343,
						59355: 37345,
						59356: 37339,
						59357: 37372,
						59358: 37365,
						59359: 37366,
						59360: 37406,
						59361: 37375,
						59362: 37396,
						59363: 37420,
						59364: 37397,
						59365: 37393,
						59366: 37470,
						59367: 37463,
						59368: 37445,
						59369: 37449,
						59370: 37476,
						59371: 37448,
						59372: 37525,
						59373: 37439,
						59374: 37451,
						59375: 37456,
						59376: 37532,
						59377: 37526,
						59378: 37523,
						59379: 37531,
						59380: 37466,
						59381: 37583,
						59382: 37561,
						59383: 37559,
						59384: 37609,
						59385: 37647,
						59386: 37626,
						59387: 37700,
						59388: 37678,
						59456: 37657,
						59457: 37666,
						59458: 37658,
						59459: 37667,
						59460: 37690,
						59461: 37685,
						59462: 37691,
						59463: 37724,
						59464: 37728,
						59465: 37756,
						59466: 37742,
						59467: 37718,
						59468: 37808,
						59469: 37804,
						59470: 37805,
						59471: 37780,
						59472: 37817,
						59473: 37846,
						59474: 37847,
						59475: 37864,
						59476: 37861,
						59477: 37848,
						59478: 37827,
						59479: 37853,
						59480: 37840,
						59481: 37832,
						59482: 37860,
						59483: 37914,
						59484: 37908,
						59485: 37907,
						59486: 37891,
						59487: 37895,
						59488: 37904,
						59489: 37942,
						59490: 37931,
						59491: 37941,
						59492: 37921,
						59493: 37946,
						59494: 37953,
						59495: 37970,
						59496: 37956,
						59497: 37979,
						59498: 37984,
						59499: 37986,
						59500: 37982,
						59501: 37994,
						59502: 37417,
						59503: 38e3,
						59504: 38005,
						59505: 38007,
						59506: 38013,
						59507: 37978,
						59508: 38012,
						59509: 38014,
						59510: 38017,
						59511: 38015,
						59512: 38274,
						59513: 38279,
						59514: 38282,
						59515: 38292,
						59516: 38294,
						59517: 38296,
						59518: 38297,
						59520: 38304,
						59521: 38312,
						59522: 38311,
						59523: 38317,
						59524: 38332,
						59525: 38331,
						59526: 38329,
						59527: 38334,
						59528: 38346,
						59529: 28662,
						59530: 38339,
						59531: 38349,
						59532: 38348,
						59533: 38357,
						59534: 38356,
						59535: 38358,
						59536: 38364,
						59537: 38369,
						59538: 38373,
						59539: 38370,
						59540: 38433,
						59541: 38440,
						59542: 38446,
						59543: 38447,
						59544: 38466,
						59545: 38476,
						59546: 38479,
						59547: 38475,
						59548: 38519,
						59549: 38492,
						59550: 38494,
						59551: 38493,
						59552: 38495,
						59553: 38502,
						59554: 38514,
						59555: 38508,
						59556: 38541,
						59557: 38552,
						59558: 38549,
						59559: 38551,
						59560: 38570,
						59561: 38567,
						59562: 38577,
						59563: 38578,
						59564: 38576,
						59565: 38580,
						59566: 38582,
						59567: 38584,
						59568: 38585,
						59569: 38606,
						59570: 38603,
						59571: 38601,
						59572: 38605,
						59573: 35149,
						59574: 38620,
						59575: 38669,
						59576: 38613,
						59577: 38649,
						59578: 38660,
						59579: 38662,
						59580: 38664,
						59581: 38675,
						59582: 38670,
						59583: 38673,
						59584: 38671,
						59585: 38678,
						59586: 38681,
						59587: 38692,
						59588: 38698,
						59589: 38704,
						59590: 38713,
						59591: 38717,
						59592: 38718,
						59593: 38724,
						59594: 38726,
						59595: 38728,
						59596: 38722,
						59597: 38729,
						59598: 38748,
						59599: 38752,
						59600: 38756,
						59601: 38758,
						59602: 38760,
						59603: 21202,
						59604: 38763,
						59605: 38769,
						59606: 38777,
						59607: 38789,
						59608: 38780,
						59609: 38785,
						59610: 38778,
						59611: 38790,
						59612: 38795,
						59613: 38799,
						59614: 38800,
						59615: 38812,
						59616: 38824,
						59617: 38822,
						59618: 38819,
						59619: 38835,
						59620: 38836,
						59621: 38851,
						59622: 38854,
						59623: 38856,
						59624: 38859,
						59625: 38876,
						59626: 38893,
						59627: 40783,
						59628: 38898,
						59629: 31455,
						59630: 38902,
						59631: 38901,
						59632: 38927,
						59633: 38924,
						59634: 38968,
						59635: 38948,
						59636: 38945,
						59637: 38967,
						59638: 38973,
						59639: 38982,
						59640: 38991,
						59641: 38987,
						59642: 39019,
						59643: 39023,
						59644: 39024,
						59712: 39025,
						59713: 39028,
						59714: 39027,
						59715: 39082,
						59716: 39087,
						59717: 39089,
						59718: 39094,
						59719: 39108,
						59720: 39107,
						59721: 39110,
						59722: 39145,
						59723: 39147,
						59724: 39171,
						59725: 39177,
						59726: 39186,
						59727: 39188,
						59728: 39192,
						59729: 39201,
						59730: 39197,
						59731: 39198,
						59732: 39204,
						59733: 39200,
						59734: 39212,
						59735: 39214,
						59736: 39229,
						59737: 39230,
						59738: 39234,
						59739: 39241,
						59740: 39237,
						59741: 39248,
						59742: 39243,
						59743: 39249,
						59744: 39250,
						59745: 39244,
						59746: 39253,
						59747: 39319,
						59748: 39320,
						59749: 39333,
						59750: 39341,
						59751: 39342,
						59752: 39356,
						59753: 39391,
						59754: 39387,
						59755: 39389,
						59756: 39384,
						59757: 39377,
						59758: 39405,
						59759: 39406,
						59760: 39409,
						59761: 39410,
						59762: 39419,
						59763: 39416,
						59764: 39425,
						59765: 39439,
						59766: 39429,
						59767: 39394,
						59768: 39449,
						59769: 39467,
						59770: 39479,
						59771: 39493,
						59772: 39490,
						59773: 39488,
						59774: 39491,
						59776: 39486,
						59777: 39509,
						59778: 39501,
						59779: 39515,
						59780: 39511,
						59781: 39519,
						59782: 39522,
						59783: 39525,
						59784: 39524,
						59785: 39529,
						59786: 39531,
						59787: 39530,
						59788: 39597,
						59789: 39600,
						59790: 39612,
						59791: 39616,
						59792: 39631,
						59793: 39633,
						59794: 39635,
						59795: 39636,
						59796: 39646,
						59797: 39647,
						59798: 39650,
						59799: 39651,
						59800: 39654,
						59801: 39663,
						59802: 39659,
						59803: 39662,
						59804: 39668,
						59805: 39665,
						59806: 39671,
						59807: 39675,
						59808: 39686,
						59809: 39704,
						59810: 39706,
						59811: 39711,
						59812: 39714,
						59813: 39715,
						59814: 39717,
						59815: 39719,
						59816: 39720,
						59817: 39721,
						59818: 39722,
						59819: 39726,
						59820: 39727,
						59821: 39730,
						59822: 39748,
						59823: 39747,
						59824: 39759,
						59825: 39757,
						59826: 39758,
						59827: 39761,
						59828: 39768,
						59829: 39796,
						59830: 39827,
						59831: 39811,
						59832: 39825,
						59833: 39830,
						59834: 39831,
						59835: 39839,
						59836: 39840,
						59837: 39848,
						59838: 39860,
						59839: 39872,
						59840: 39882,
						59841: 39865,
						59842: 39878,
						59843: 39887,
						59844: 39889,
						59845: 39890,
						59846: 39907,
						59847: 39906,
						59848: 39908,
						59849: 39892,
						59850: 39905,
						59851: 39994,
						59852: 39922,
						59853: 39921,
						59854: 39920,
						59855: 39957,
						59856: 39956,
						59857: 39945,
						59858: 39955,
						59859: 39948,
						59860: 39942,
						59861: 39944,
						59862: 39954,
						59863: 39946,
						59864: 39940,
						59865: 39982,
						59866: 39963,
						59867: 39973,
						59868: 39972,
						59869: 39969,
						59870: 39984,
						59871: 40007,
						59872: 39986,
						59873: 40006,
						59874: 39998,
						59875: 40026,
						59876: 40032,
						59877: 40039,
						59878: 40054,
						59879: 40056,
						59880: 40167,
						59881: 40172,
						59882: 40176,
						59883: 40201,
						59884: 40200,
						59885: 40171,
						59886: 40195,
						59887: 40198,
						59888: 40234,
						59889: 40230,
						59890: 40367,
						59891: 40227,
						59892: 40223,
						59893: 40260,
						59894: 40213,
						59895: 40210,
						59896: 40257,
						59897: 40255,
						59898: 40254,
						59899: 40262,
						59900: 40264,
						59968: 40285,
						59969: 40286,
						59970: 40292,
						59971: 40273,
						59972: 40272,
						59973: 40281,
						59974: 40306,
						59975: 40329,
						59976: 40327,
						59977: 40363,
						59978: 40303,
						59979: 40314,
						59980: 40346,
						59981: 40356,
						59982: 40361,
						59983: 40370,
						59984: 40388,
						59985: 40385,
						59986: 40379,
						59987: 40376,
						59988: 40378,
						59989: 40390,
						59990: 40399,
						59991: 40386,
						59992: 40409,
						59993: 40403,
						59994: 40440,
						59995: 40422,
						59996: 40429,
						59997: 40431,
						59998: 40445,
						59999: 40474,
						6e4: 40475,
						60001: 40478,
						60002: 40565,
						60003: 40569,
						60004: 40573,
						60005: 40577,
						60006: 40584,
						60007: 40587,
						60008: 40588,
						60009: 40594,
						60010: 40597,
						60011: 40593,
						60012: 40605,
						60013: 40613,
						60014: 40617,
						60015: 40632,
						60016: 40618,
						60017: 40621,
						60018: 38753,
						60019: 40652,
						60020: 40654,
						60021: 40655,
						60022: 40656,
						60023: 40660,
						60024: 40668,
						60025: 40670,
						60026: 40669,
						60027: 40672,
						60028: 40677,
						60029: 40680,
						60030: 40687,
						60032: 40692,
						60033: 40694,
						60034: 40695,
						60035: 40697,
						60036: 40699,
						60037: 40700,
						60038: 40701,
						60039: 40711,
						60040: 40712,
						60041: 30391,
						60042: 40725,
						60043: 40737,
						60044: 40748,
						60045: 40766,
						60046: 40778,
						60047: 40786,
						60048: 40788,
						60049: 40803,
						60050: 40799,
						60051: 40800,
						60052: 40801,
						60053: 40806,
						60054: 40807,
						60055: 40812,
						60056: 40810,
						60057: 40823,
						60058: 40818,
						60059: 40822,
						60060: 40853,
						60061: 40860,
						60062: 40864,
						60063: 22575,
						60064: 27079,
						60065: 36953,
						60066: 29796,
						60067: 20956,
						60068: 29081
					};
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var GenericGF_1 = __webpack_require__(1);
					var GenericGFPoly_1 = __webpack_require__(2);
					function runEuclideanAlgorithm(field, a, b, R) {
						var _a;
						if (a.degree() < b.degree()) _a = [b, a], a = _a[0], b = _a[1];
						var rLast = a;
						var r = b;
						var tLast = field.zero;
						var t = field.one;
						while (r.degree() >= R / 2) {
							var rLastLast = rLast;
							var tLastLast = tLast;
							rLast = r;
							tLast = t;
							if (rLast.isZero()) return null;
							r = rLastLast;
							var q = field.zero;
							var denominatorLeadingTerm = rLast.getCoefficient(rLast.degree());
							var dltInverse = field.inverse(denominatorLeadingTerm);
							while (r.degree() >= rLast.degree() && !r.isZero()) {
								var degreeDiff = r.degree() - rLast.degree();
								var scale = field.multiply(r.getCoefficient(r.degree()), dltInverse);
								q = q.addOrSubtract(field.buildMonomial(degreeDiff, scale));
								r = r.addOrSubtract(rLast.multiplyByMonomial(degreeDiff, scale));
							}
							t = q.multiplyPoly(tLast).addOrSubtract(tLastLast);
							if (r.degree() >= rLast.degree()) return null;
						}
						var sigmaTildeAtZero = t.getCoefficient(0);
						if (sigmaTildeAtZero === 0) return null;
						var inverse = field.inverse(sigmaTildeAtZero);
						return [t.multiply(inverse), r.multiply(inverse)];
					}
					function findErrorLocations(field, errorLocator) {
						var numErrors = errorLocator.degree();
						if (numErrors === 1) return [errorLocator.getCoefficient(1)];
						var result = new Array(numErrors);
						var errorCount = 0;
						for (var i = 1; i < field.size && errorCount < numErrors; i++) if (errorLocator.evaluateAt(i) === 0) {
							result[errorCount] = field.inverse(i);
							errorCount++;
						}
						if (errorCount !== numErrors) return null;
						return result;
					}
					function findErrorMagnitudes(field, errorEvaluator, errorLocations) {
						var s = errorLocations.length;
						var result = new Array(s);
						for (var i = 0; i < s; i++) {
							var xiInverse = field.inverse(errorLocations[i]);
							var denominator = 1;
							for (var j = 0; j < s; j++) if (i !== j) denominator = field.multiply(denominator, GenericGF_1.addOrSubtractGF(1, field.multiply(errorLocations[j], xiInverse)));
							result[i] = field.multiply(errorEvaluator.evaluateAt(xiInverse), field.inverse(denominator));
							if (field.generatorBase !== 0) result[i] = field.multiply(result[i], xiInverse);
						}
						return result;
					}
					function decode(bytes, twoS) {
						var outputBytes = new Uint8ClampedArray(bytes.length);
						outputBytes.set(bytes);
						var field = new GenericGF_1.default(285, 256, 0);
						var poly = new GenericGFPoly_1.default(field, outputBytes);
						var syndromeCoefficients = new Uint8ClampedArray(twoS);
						var error = false;
						for (var s = 0; s < twoS; s++) {
							var evaluation = poly.evaluateAt(field.exp(s + field.generatorBase));
							syndromeCoefficients[syndromeCoefficients.length - 1 - s] = evaluation;
							if (evaluation !== 0) error = true;
						}
						if (!error) return outputBytes;
						var syndrome = new GenericGFPoly_1.default(field, syndromeCoefficients);
						var sigmaOmega = runEuclideanAlgorithm(field, field.buildMonomial(twoS, 1), syndrome, twoS);
						if (sigmaOmega === null) return null;
						var errorLocations = findErrorLocations(field, sigmaOmega[0]);
						if (errorLocations == null) return null;
						var errorMagnitudes = findErrorMagnitudes(field, sigmaOmega[1], errorLocations);
						for (var i = 0; i < errorLocations.length; i++) {
							var position = outputBytes.length - 1 - field.log(errorLocations[i]);
							if (position < 0) return null;
							outputBytes[position] = GenericGF_1.addOrSubtractGF(outputBytes[position], errorMagnitudes[i]);
						}
						return outputBytes;
					}
					exports.decode = decode;
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					exports.VERSIONS = [
						{
							infoBits: null,
							versionNumber: 1,
							alignmentPatternCenters: [],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 7,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 19
									}]
								},
								{
									ecCodewordsPerBlock: 10,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 16
									}]
								},
								{
									ecCodewordsPerBlock: 13,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 13
									}]
								},
								{
									ecCodewordsPerBlock: 17,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 9
									}]
								}
							]
						},
						{
							infoBits: null,
							versionNumber: 2,
							alignmentPatternCenters: [6, 18],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 10,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 34
									}]
								},
								{
									ecCodewordsPerBlock: 16,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 28
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 22
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: null,
							versionNumber: 3,
							alignmentPatternCenters: [6, 22],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 15,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 55
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 44
									}]
								},
								{
									ecCodewordsPerBlock: 18,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 17
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 13
									}]
								}
							]
						},
						{
							infoBits: null,
							versionNumber: 4,
							alignmentPatternCenters: [6, 26],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 20,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 80
									}]
								},
								{
									ecCodewordsPerBlock: 18,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 32
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 24
									}]
								},
								{
									ecCodewordsPerBlock: 16,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 9
									}]
								}
							]
						},
						{
							infoBits: null,
							versionNumber: 5,
							alignmentPatternCenters: [6, 30],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 108
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 43
									}]
								},
								{
									ecCodewordsPerBlock: 18,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 16
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 11
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 12
									}]
								}
							]
						},
						{
							infoBits: null,
							versionNumber: 6,
							alignmentPatternCenters: [6, 34],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 18,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 68
									}]
								},
								{
									ecCodewordsPerBlock: 16,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 27
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 19
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 15
									}]
								}
							]
						},
						{
							infoBits: 31892,
							versionNumber: 7,
							alignmentPatternCenters: [
								6,
								22,
								38
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 20,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 78
									}]
								},
								{
									ecCodewordsPerBlock: 18,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 31
									}]
								},
								{
									ecCodewordsPerBlock: 18,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 14
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 15
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 13
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 14
									}]
								}
							]
						},
						{
							infoBits: 34236,
							versionNumber: 8,
							alignmentPatternCenters: [
								6,
								24,
								42
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 97
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 38
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 39
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 18
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 19
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 14
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 15
									}]
								}
							]
						},
						{
							infoBits: 39577,
							versionNumber: 9,
							alignmentPatternCenters: [
								6,
								26,
								46
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 116
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 36
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 37
									}]
								},
								{
									ecCodewordsPerBlock: 20,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 16
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 17
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 12
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 13
									}]
								}
							]
						},
						{
							infoBits: 42195,
							versionNumber: 10,
							alignmentPatternCenters: [
								6,
								28,
								50
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 18,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 68
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 69
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 43
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 44
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 6,
										dataCodewordsPerBlock: 19
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 20
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 6,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 48118,
							versionNumber: 11,
							alignmentPatternCenters: [
								6,
								30,
								54
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 20,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 81
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 50
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 51
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 22
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 23
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 12
									}, {
										numBlocks: 8,
										dataCodewordsPerBlock: 13
									}]
								}
							]
						},
						{
							infoBits: 51042,
							versionNumber: 12,
							alignmentPatternCenters: [
								6,
								32,
								58
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 92
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 93
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 6,
										dataCodewordsPerBlock: 36
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 37
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 20
									}, {
										numBlocks: 6,
										dataCodewordsPerBlock: 21
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 7,
										dataCodewordsPerBlock: 14
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 15
									}]
								}
							]
						},
						{
							infoBits: 55367,
							versionNumber: 13,
							alignmentPatternCenters: [
								6,
								34,
								62
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 107
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 8,
										dataCodewordsPerBlock: 37
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 38
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 8,
										dataCodewordsPerBlock: 20
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 21
									}]
								},
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 12,
										dataCodewordsPerBlock: 11
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 12
									}]
								}
							]
						},
						{
							infoBits: 58893,
							versionNumber: 14,
							alignmentPatternCenters: [
								6,
								26,
								46,
								66
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 115
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 116
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 40
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 41
									}]
								},
								{
									ecCodewordsPerBlock: 20,
									ecBlocks: [{
										numBlocks: 11,
										dataCodewordsPerBlock: 16
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 17
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 11,
										dataCodewordsPerBlock: 12
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 13
									}]
								}
							]
						},
						{
							infoBits: 63784,
							versionNumber: 15,
							alignmentPatternCenters: [
								6,
								26,
								48,
								70
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 22,
									ecBlocks: [{
										numBlocks: 5,
										dataCodewordsPerBlock: 87
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 88
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 5,
										dataCodewordsPerBlock: 41
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 42
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 5,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 11,
										dataCodewordsPerBlock: 12
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 13
									}]
								}
							]
						},
						{
							infoBits: 68472,
							versionNumber: 16,
							alignmentPatternCenters: [
								6,
								26,
								50,
								74
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 5,
										dataCodewordsPerBlock: 98
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 99
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 7,
										dataCodewordsPerBlock: 45
									}, {
										numBlocks: 3,
										dataCodewordsPerBlock: 46
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 15,
										dataCodewordsPerBlock: 19
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 20
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 13,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 70749,
							versionNumber: 17,
							alignmentPatternCenters: [
								6,
								30,
								54,
								78
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 107
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 108
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 10,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 22
									}, {
										numBlocks: 15,
										dataCodewordsPerBlock: 23
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 14
									}, {
										numBlocks: 17,
										dataCodewordsPerBlock: 15
									}]
								}
							]
						},
						{
							infoBits: 76311,
							versionNumber: 18,
							alignmentPatternCenters: [
								6,
								30,
								56,
								82
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 5,
										dataCodewordsPerBlock: 120
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 121
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 9,
										dataCodewordsPerBlock: 43
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 44
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 22
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 23
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 14
									}, {
										numBlocks: 19,
										dataCodewordsPerBlock: 15
									}]
								}
							]
						},
						{
							infoBits: 79154,
							versionNumber: 19,
							alignmentPatternCenters: [
								6,
								30,
								58,
								86
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 113
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 114
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 44
									}, {
										numBlocks: 11,
										dataCodewordsPerBlock: 45
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 21
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 22
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 9,
										dataCodewordsPerBlock: 13
									}, {
										numBlocks: 16,
										dataCodewordsPerBlock: 14
									}]
								}
							]
						},
						{
							infoBits: 84390,
							versionNumber: 20,
							alignmentPatternCenters: [
								6,
								34,
								62,
								90
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 107
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 108
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 41
									}, {
										numBlocks: 13,
										dataCodewordsPerBlock: 42
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 15,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 15,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 10,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 87683,
							versionNumber: 21,
							alignmentPatternCenters: [
								6,
								28,
								50,
								72,
								94
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 116
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 117
									}]
								},
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 42
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 22
									}, {
										numBlocks: 6,
										dataCodewordsPerBlock: 23
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 19,
										dataCodewordsPerBlock: 16
									}, {
										numBlocks: 6,
										dataCodewordsPerBlock: 17
									}]
								}
							]
						},
						{
							infoBits: 92361,
							versionNumber: 22,
							alignmentPatternCenters: [
								6,
								26,
								50,
								74,
								98
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 111
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 112
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 46
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 7,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 16,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 24,
									ecBlocks: [{
										numBlocks: 34,
										dataCodewordsPerBlock: 13
									}]
								}
							]
						},
						{
							infoBits: 96236,
							versionNumber: 23,
							alignmentPatternCenters: [
								6,
								30,
								54,
								74,
								102
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 121
									}, {
										numBlocks: 5,
										dataCodewordsPerBlock: 122
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 47
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 48
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 11,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 16,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 102084,
							versionNumber: 24,
							alignmentPatternCenters: [
								6,
								28,
								54,
								80,
								106
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 6,
										dataCodewordsPerBlock: 117
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 118
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 6,
										dataCodewordsPerBlock: 45
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 46
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 11,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 16,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 30,
										dataCodewordsPerBlock: 16
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 17
									}]
								}
							]
						},
						{
							infoBits: 102881,
							versionNumber: 25,
							alignmentPatternCenters: [
								6,
								32,
								58,
								84,
								110
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 26,
									ecBlocks: [{
										numBlocks: 8,
										dataCodewordsPerBlock: 106
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 107
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 8,
										dataCodewordsPerBlock: 47
									}, {
										numBlocks: 13,
										dataCodewordsPerBlock: 48
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 7,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 22,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 22,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 13,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 110507,
							versionNumber: 26,
							alignmentPatternCenters: [
								6,
								30,
								58,
								86,
								114
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 10,
										dataCodewordsPerBlock: 114
									}, {
										numBlocks: 2,
										dataCodewordsPerBlock: 115
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 19,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 28,
										dataCodewordsPerBlock: 22
									}, {
										numBlocks: 6,
										dataCodewordsPerBlock: 23
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 33,
										dataCodewordsPerBlock: 16
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 17
									}]
								}
							]
						},
						{
							infoBits: 110734,
							versionNumber: 27,
							alignmentPatternCenters: [
								6,
								34,
								62,
								90,
								118
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 8,
										dataCodewordsPerBlock: 122
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 123
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 22,
										dataCodewordsPerBlock: 45
									}, {
										numBlocks: 3,
										dataCodewordsPerBlock: 46
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 8,
										dataCodewordsPerBlock: 23
									}, {
										numBlocks: 26,
										dataCodewordsPerBlock: 24
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 12,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 28,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 117786,
							versionNumber: 28,
							alignmentPatternCenters: [
								6,
								26,
								50,
								74,
								98,
								122
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 117
									}, {
										numBlocks: 10,
										dataCodewordsPerBlock: 118
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 3,
										dataCodewordsPerBlock: 45
									}, {
										numBlocks: 23,
										dataCodewordsPerBlock: 46
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 31,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 11,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 31,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 119615,
							versionNumber: 29,
							alignmentPatternCenters: [
								6,
								30,
								54,
								78,
								102,
								126
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 7,
										dataCodewordsPerBlock: 116
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 117
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 21,
										dataCodewordsPerBlock: 45
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 46
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 1,
										dataCodewordsPerBlock: 23
									}, {
										numBlocks: 37,
										dataCodewordsPerBlock: 24
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 19,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 26,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 126325,
							versionNumber: 30,
							alignmentPatternCenters: [
								6,
								26,
								52,
								78,
								104,
								130
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 5,
										dataCodewordsPerBlock: 115
									}, {
										numBlocks: 10,
										dataCodewordsPerBlock: 116
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 19,
										dataCodewordsPerBlock: 47
									}, {
										numBlocks: 10,
										dataCodewordsPerBlock: 48
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 15,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 25,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 23,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 25,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 127568,
							versionNumber: 31,
							alignmentPatternCenters: [
								6,
								30,
								56,
								82,
								108,
								134
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 13,
										dataCodewordsPerBlock: 115
									}, {
										numBlocks: 3,
										dataCodewordsPerBlock: 116
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 29,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 42,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 23,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 28,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 133589,
							versionNumber: 32,
							alignmentPatternCenters: [
								6,
								34,
								60,
								86,
								112,
								138
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 115
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 10,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 23,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 10,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 35,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 19,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 35,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 136944,
							versionNumber: 33,
							alignmentPatternCenters: [
								6,
								30,
								58,
								86,
								114,
								142
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 115
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 116
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 14,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 21,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 29,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 19,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 11,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 46,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 141498,
							versionNumber: 34,
							alignmentPatternCenters: [
								6,
								34,
								62,
								90,
								118,
								146
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 13,
										dataCodewordsPerBlock: 115
									}, {
										numBlocks: 6,
										dataCodewordsPerBlock: 116
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 14,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 23,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 44,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 59,
										dataCodewordsPerBlock: 16
									}, {
										numBlocks: 1,
										dataCodewordsPerBlock: 17
									}]
								}
							]
						},
						{
							infoBits: 145311,
							versionNumber: 35,
							alignmentPatternCenters: [
								6,
								30,
								54,
								78,
								102,
								126,
								150
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 12,
										dataCodewordsPerBlock: 121
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 122
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 12,
										dataCodewordsPerBlock: 47
									}, {
										numBlocks: 26,
										dataCodewordsPerBlock: 48
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 39,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 22,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 41,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 150283,
							versionNumber: 36,
							alignmentPatternCenters: [
								6,
								24,
								50,
								76,
								102,
								128,
								154
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 6,
										dataCodewordsPerBlock: 121
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 122
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 6,
										dataCodewordsPerBlock: 47
									}, {
										numBlocks: 34,
										dataCodewordsPerBlock: 48
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 46,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 10,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 2,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 64,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 152622,
							versionNumber: 37,
							alignmentPatternCenters: [
								6,
								28,
								54,
								80,
								106,
								132,
								158
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 17,
										dataCodewordsPerBlock: 122
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 123
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 29,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 49,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 10,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 24,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 46,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 158308,
							versionNumber: 38,
							alignmentPatternCenters: [
								6,
								32,
								58,
								84,
								110,
								136,
								162
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 4,
										dataCodewordsPerBlock: 122
									}, {
										numBlocks: 18,
										dataCodewordsPerBlock: 123
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 13,
										dataCodewordsPerBlock: 46
									}, {
										numBlocks: 32,
										dataCodewordsPerBlock: 47
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 48,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 14,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 42,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 32,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 161089,
							versionNumber: 39,
							alignmentPatternCenters: [
								6,
								26,
								54,
								82,
								110,
								138,
								166
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 20,
										dataCodewordsPerBlock: 117
									}, {
										numBlocks: 4,
										dataCodewordsPerBlock: 118
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 40,
										dataCodewordsPerBlock: 47
									}, {
										numBlocks: 7,
										dataCodewordsPerBlock: 48
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 43,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 22,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 10,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 67,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						},
						{
							infoBits: 167017,
							versionNumber: 40,
							alignmentPatternCenters: [
								6,
								30,
								58,
								86,
								114,
								142,
								170
							],
							errorCorrectionLevels: [
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 19,
										dataCodewordsPerBlock: 118
									}, {
										numBlocks: 6,
										dataCodewordsPerBlock: 119
									}]
								},
								{
									ecCodewordsPerBlock: 28,
									ecBlocks: [{
										numBlocks: 18,
										dataCodewordsPerBlock: 47
									}, {
										numBlocks: 31,
										dataCodewordsPerBlock: 48
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 34,
										dataCodewordsPerBlock: 24
									}, {
										numBlocks: 34,
										dataCodewordsPerBlock: 25
									}]
								},
								{
									ecCodewordsPerBlock: 30,
									ecBlocks: [{
										numBlocks: 20,
										dataCodewordsPerBlock: 15
									}, {
										numBlocks: 61,
										dataCodewordsPerBlock: 16
									}]
								}
							]
						}
					];
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var BitMatrix_1 = __webpack_require__(0);
					function squareToQuadrilateral(p1, p2, p3, p4) {
						var dx3 = p1.x - p2.x + p3.x - p4.x;
						var dy3 = p1.y - p2.y + p3.y - p4.y;
						if (dx3 === 0 && dy3 === 0) return {
							a11: p2.x - p1.x,
							a12: p2.y - p1.y,
							a13: 0,
							a21: p3.x - p2.x,
							a22: p3.y - p2.y,
							a23: 0,
							a31: p1.x,
							a32: p1.y,
							a33: 1
						};
						else {
							var dx1 = p2.x - p3.x;
							var dx2 = p4.x - p3.x;
							var dy1 = p2.y - p3.y;
							var dy2 = p4.y - p3.y;
							var denominator = dx1 * dy2 - dx2 * dy1;
							var a13 = (dx3 * dy2 - dx2 * dy3) / denominator;
							var a23 = (dx1 * dy3 - dx3 * dy1) / denominator;
							return {
								a11: p2.x - p1.x + a13 * p2.x,
								a12: p2.y - p1.y + a13 * p2.y,
								a13,
								a21: p4.x - p1.x + a23 * p4.x,
								a22: p4.y - p1.y + a23 * p4.y,
								a23,
								a31: p1.x,
								a32: p1.y,
								a33: 1
							};
						}
					}
					function quadrilateralToSquare(p1, p2, p3, p4) {
						var sToQ = squareToQuadrilateral(p1, p2, p3, p4);
						return {
							a11: sToQ.a22 * sToQ.a33 - sToQ.a23 * sToQ.a32,
							a12: sToQ.a13 * sToQ.a32 - sToQ.a12 * sToQ.a33,
							a13: sToQ.a12 * sToQ.a23 - sToQ.a13 * sToQ.a22,
							a21: sToQ.a23 * sToQ.a31 - sToQ.a21 * sToQ.a33,
							a22: sToQ.a11 * sToQ.a33 - sToQ.a13 * sToQ.a31,
							a23: sToQ.a13 * sToQ.a21 - sToQ.a11 * sToQ.a23,
							a31: sToQ.a21 * sToQ.a32 - sToQ.a22 * sToQ.a31,
							a32: sToQ.a12 * sToQ.a31 - sToQ.a11 * sToQ.a32,
							a33: sToQ.a11 * sToQ.a22 - sToQ.a12 * sToQ.a21
						};
					}
					function times(a, b) {
						return {
							a11: a.a11 * b.a11 + a.a21 * b.a12 + a.a31 * b.a13,
							a12: a.a12 * b.a11 + a.a22 * b.a12 + a.a32 * b.a13,
							a13: a.a13 * b.a11 + a.a23 * b.a12 + a.a33 * b.a13,
							a21: a.a11 * b.a21 + a.a21 * b.a22 + a.a31 * b.a23,
							a22: a.a12 * b.a21 + a.a22 * b.a22 + a.a32 * b.a23,
							a23: a.a13 * b.a21 + a.a23 * b.a22 + a.a33 * b.a23,
							a31: a.a11 * b.a31 + a.a21 * b.a32 + a.a31 * b.a33,
							a32: a.a12 * b.a31 + a.a22 * b.a32 + a.a32 * b.a33,
							a33: a.a13 * b.a31 + a.a23 * b.a32 + a.a33 * b.a33
						};
					}
					function extract(image, location) {
						var qToS = quadrilateralToSquare({
							x: 3.5,
							y: 3.5
						}, {
							x: location.dimension - 3.5,
							y: 3.5
						}, {
							x: location.dimension - 6.5,
							y: location.dimension - 6.5
						}, {
							x: 3.5,
							y: location.dimension - 3.5
						});
						var transform = times(squareToQuadrilateral(location.topLeft, location.topRight, location.alignmentPattern, location.bottomLeft), qToS);
						var matrix = BitMatrix_1.BitMatrix.createEmpty(location.dimension, location.dimension);
						var mappingFunction = function(x, y) {
							var denominator = transform.a13 * x + transform.a23 * y + transform.a33;
							return {
								x: (transform.a11 * x + transform.a21 * y + transform.a31) / denominator,
								y: (transform.a12 * x + transform.a22 * y + transform.a32) / denominator
							};
						};
						for (var y = 0; y < location.dimension; y++) for (var x = 0; x < location.dimension; x++) {
							var sourcePixel = mappingFunction(x + .5, y + .5);
							matrix.set(x, y, image.get(Math.floor(sourcePixel.x), Math.floor(sourcePixel.y)));
						}
						return {
							matrix,
							mappingFunction
						};
					}
					exports.extract = extract;
				}),
				(function(module, exports, __webpack_require__) {
					"use strict";
					Object.defineProperty(exports, "__esModule", { value: true });
					var MAX_FINDERPATTERNS_TO_SEARCH = 4;
					var MIN_QUAD_RATIO = .5;
					var MAX_QUAD_RATIO = 1.5;
					var distance = function(a, b) {
						return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
					};
					function sum(values) {
						return values.reduce(function(a, b) {
							return a + b;
						});
					}
					function reorderFinderPatterns(pattern1, pattern2, pattern3) {
						var _a, _b, _c, _d;
						var oneTwoDistance = distance(pattern1, pattern2);
						var twoThreeDistance = distance(pattern2, pattern3);
						var oneThreeDistance = distance(pattern1, pattern3);
						var bottomLeft;
						var topLeft;
						var topRight;
						if (twoThreeDistance >= oneTwoDistance && twoThreeDistance >= oneThreeDistance) _a = [
							pattern2,
							pattern1,
							pattern3
						], bottomLeft = _a[0], topLeft = _a[1], topRight = _a[2];
						else if (oneThreeDistance >= twoThreeDistance && oneThreeDistance >= oneTwoDistance) _b = [
							pattern1,
							pattern2,
							pattern3
						], bottomLeft = _b[0], topLeft = _b[1], topRight = _b[2];
						else _c = [
							pattern1,
							pattern3,
							pattern2
						], bottomLeft = _c[0], topLeft = _c[1], topRight = _c[2];
						if ((topRight.x - topLeft.x) * (bottomLeft.y - topLeft.y) - (topRight.y - topLeft.y) * (bottomLeft.x - topLeft.x) < 0) _d = [topRight, bottomLeft], bottomLeft = _d[0], topRight = _d[1];
						return {
							bottomLeft,
							topLeft,
							topRight
						};
					}
					function computeDimension(topLeft, topRight, bottomLeft, matrix) {
						var moduleSize = (sum(countBlackWhiteRun(topLeft, bottomLeft, matrix, 5)) / 7 + sum(countBlackWhiteRun(topLeft, topRight, matrix, 5)) / 7 + sum(countBlackWhiteRun(bottomLeft, topLeft, matrix, 5)) / 7 + sum(countBlackWhiteRun(topRight, topLeft, matrix, 5)) / 7) / 4;
						if (moduleSize < 1) throw new Error("Invalid module size");
						var topDimension = Math.round(distance(topLeft, topRight) / moduleSize);
						var sideDimension = Math.round(distance(topLeft, bottomLeft) / moduleSize);
						var dimension = Math.floor((topDimension + sideDimension) / 2) + 7;
						switch (dimension % 4) {
							case 0:
								dimension++;
								break;
							case 2: dimension--;
						}
						return {
							dimension,
							moduleSize
						};
					}
					function countBlackWhiteRunTowardsPoint(origin, end, matrix, length) {
						var switchPoints = [{
							x: Math.floor(origin.x),
							y: Math.floor(origin.y)
						}];
						var steep = Math.abs(end.y - origin.y) > Math.abs(end.x - origin.x);
						var fromX;
						var fromY;
						var toX;
						var toY;
						if (steep) {
							fromX = Math.floor(origin.y);
							fromY = Math.floor(origin.x);
							toX = Math.floor(end.y);
							toY = Math.floor(end.x);
						} else {
							fromX = Math.floor(origin.x);
							fromY = Math.floor(origin.y);
							toX = Math.floor(end.x);
							toY = Math.floor(end.y);
						}
						var dx = Math.abs(toX - fromX);
						var dy = Math.abs(toY - fromY);
						var error = Math.floor(-dx / 2);
						var xStep = fromX < toX ? 1 : -1;
						var yStep = fromY < toY ? 1 : -1;
						var currentPixel = true;
						for (var x = fromX, y = fromY; x !== toX + xStep; x += xStep) {
							var realX = steep ? y : x;
							var realY = steep ? x : y;
							if (matrix.get(realX, realY) !== currentPixel) {
								currentPixel = !currentPixel;
								switchPoints.push({
									x: realX,
									y: realY
								});
								if (switchPoints.length === length + 1) break;
							}
							error += dy;
							if (error > 0) {
								if (y === toY) break;
								y += yStep;
								error -= dx;
							}
						}
						var distances = [];
						for (var i = 0; i < length; i++) if (switchPoints[i] && switchPoints[i + 1]) distances.push(distance(switchPoints[i], switchPoints[i + 1]));
						else distances.push(0);
						return distances;
					}
					function countBlackWhiteRun(origin, end, matrix, length) {
						var _a;
						var rise = end.y - origin.y;
						var run = end.x - origin.x;
						var towardsEnd = countBlackWhiteRunTowardsPoint(origin, end, matrix, Math.ceil(length / 2));
						var awayFromEnd = countBlackWhiteRunTowardsPoint(origin, {
							x: origin.x - run,
							y: origin.y - rise
						}, matrix, Math.ceil(length / 2));
						var middleValue = towardsEnd.shift() + awayFromEnd.shift() - 1;
						return (_a = awayFromEnd.concat(middleValue)).concat.apply(_a, towardsEnd);
					}
					function scoreBlackWhiteRun(sequence, ratios) {
						var averageSize = sum(sequence) / sum(ratios);
						var error = 0;
						ratios.forEach(function(ratio, i) {
							error += Math.pow(sequence[i] - ratio * averageSize, 2);
						});
						return {
							averageSize,
							error
						};
					}
					function scorePattern(point, ratios, matrix) {
						try {
							var horizontalRun = countBlackWhiteRun(point, {
								x: -1,
								y: point.y
							}, matrix, ratios.length);
							var verticalRun = countBlackWhiteRun(point, {
								x: point.x,
								y: -1
							}, matrix, ratios.length);
							var topLeftBottomRightRun = countBlackWhiteRun(point, {
								x: Math.max(0, point.x - point.y) - 1,
								y: Math.max(0, point.y - point.x) - 1
							}, matrix, ratios.length);
							var bottomLeftTopRightRun = countBlackWhiteRun(point, {
								x: Math.min(matrix.width, point.x + point.y) + 1,
								y: Math.min(matrix.height, point.y + point.x) + 1
							}, matrix, ratios.length);
							var horzError = scoreBlackWhiteRun(horizontalRun, ratios);
							var vertError = scoreBlackWhiteRun(verticalRun, ratios);
							var diagDownError = scoreBlackWhiteRun(topLeftBottomRightRun, ratios);
							var diagUpError = scoreBlackWhiteRun(bottomLeftTopRightRun, ratios);
							var ratioError = Math.sqrt(horzError.error * horzError.error + vertError.error * vertError.error + diagDownError.error * diagDownError.error + diagUpError.error * diagUpError.error);
							var avgSize = (horzError.averageSize + vertError.averageSize + diagDownError.averageSize + diagUpError.averageSize) / 4;
							return ratioError + (Math.pow(horzError.averageSize - avgSize, 2) + Math.pow(vertError.averageSize - avgSize, 2) + Math.pow(diagDownError.averageSize - avgSize, 2) + Math.pow(diagUpError.averageSize - avgSize, 2)) / avgSize;
						} catch (_a) {
							return 1e400;
						}
					}
					function recenterLocation(matrix, p) {
						var leftX = Math.round(p.x);
						while (matrix.get(leftX, Math.round(p.y))) leftX--;
						var rightX = Math.round(p.x);
						while (matrix.get(rightX, Math.round(p.y))) rightX++;
						var x = (leftX + rightX) / 2;
						var topY = Math.round(p.y);
						while (matrix.get(Math.round(x), topY)) topY--;
						var bottomY = Math.round(p.y);
						while (matrix.get(Math.round(x), bottomY)) bottomY++;
						return {
							x,
							y: (topY + bottomY) / 2
						};
					}
					function locate(matrix) {
						var finderPatternQuads = [];
						var activeFinderPatternQuads = [];
						var alignmentPatternQuads = [];
						var activeAlignmentPatternQuads = [];
						var _loop_1 = function(y) {
							var length_1 = 0;
							var lastBit = false;
							var scans = [
								0,
								0,
								0,
								0,
								0
							];
							var _loop_2 = function(x) {
								var v = matrix.get(x, y);
								if (v === lastBit) length_1++;
								else {
									scans = [
										scans[1],
										scans[2],
										scans[3],
										scans[4],
										length_1
									];
									length_1 = 1;
									lastBit = v;
									var averageFinderPatternBlocksize = sum(scans) / 7;
									var validFinderPattern = Math.abs(scans[0] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && Math.abs(scans[1] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && Math.abs(scans[2] - 3 * averageFinderPatternBlocksize) < 3 * averageFinderPatternBlocksize && Math.abs(scans[3] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && Math.abs(scans[4] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && !v;
									var averageAlignmentPatternBlocksize = sum(scans.slice(-3)) / 3;
									var validAlignmentPattern = Math.abs(scans[2] - averageAlignmentPatternBlocksize) < averageAlignmentPatternBlocksize && Math.abs(scans[3] - averageAlignmentPatternBlocksize) < averageAlignmentPatternBlocksize && Math.abs(scans[4] - averageAlignmentPatternBlocksize) < averageAlignmentPatternBlocksize && v;
									if (validFinderPattern) {
										var endX_1 = x - scans[3] - scans[4];
										var startX_1 = endX_1 - scans[2];
										var line = {
											startX: startX_1,
											endX: endX_1,
											y
										};
										var matchingQuads = activeFinderPatternQuads.filter(function(q) {
											return startX_1 >= q.bottom.startX && startX_1 <= q.bottom.endX || endX_1 >= q.bottom.startX && startX_1 <= q.bottom.endX || startX_1 <= q.bottom.startX && endX_1 >= q.bottom.endX && scans[2] / (q.bottom.endX - q.bottom.startX) < MAX_QUAD_RATIO && scans[2] / (q.bottom.endX - q.bottom.startX) > MIN_QUAD_RATIO;
										});
										if (matchingQuads.length > 0) matchingQuads[0].bottom = line;
										else activeFinderPatternQuads.push({
											top: line,
											bottom: line
										});
									}
									if (validAlignmentPattern) {
										var endX_2 = x - scans[4];
										var startX_2 = endX_2 - scans[3];
										var line = {
											startX: startX_2,
											y,
											endX: endX_2
										};
										var matchingQuads = activeAlignmentPatternQuads.filter(function(q) {
											return startX_2 >= q.bottom.startX && startX_2 <= q.bottom.endX || endX_2 >= q.bottom.startX && startX_2 <= q.bottom.endX || startX_2 <= q.bottom.startX && endX_2 >= q.bottom.endX && scans[2] / (q.bottom.endX - q.bottom.startX) < MAX_QUAD_RATIO && scans[2] / (q.bottom.endX - q.bottom.startX) > MIN_QUAD_RATIO;
										});
										if (matchingQuads.length > 0) matchingQuads[0].bottom = line;
										else activeAlignmentPatternQuads.push({
											top: line,
											bottom: line
										});
									}
								}
							};
							for (var x = -1; x <= matrix.width; x++) _loop_2(x);
							finderPatternQuads.push.apply(finderPatternQuads, activeFinderPatternQuads.filter(function(q) {
								return q.bottom.y !== y && q.bottom.y - q.top.y >= 2;
							}));
							activeFinderPatternQuads = activeFinderPatternQuads.filter(function(q) {
								return q.bottom.y === y;
							});
							alignmentPatternQuads.push.apply(alignmentPatternQuads, activeAlignmentPatternQuads.filter(function(q) {
								return q.bottom.y !== y;
							}));
							activeAlignmentPatternQuads = activeAlignmentPatternQuads.filter(function(q) {
								return q.bottom.y === y;
							});
						};
						for (var y = 0; y <= matrix.height; y++) _loop_1(y);
						finderPatternQuads.push.apply(finderPatternQuads, activeFinderPatternQuads.filter(function(q) {
							return q.bottom.y - q.top.y >= 2;
						}));
						alignmentPatternQuads.push.apply(alignmentPatternQuads, activeAlignmentPatternQuads);
						var finderPatternGroups = finderPatternQuads.filter(function(q) {
							return q.bottom.y - q.top.y >= 2;
						}).map(function(q) {
							var x = (q.top.startX + q.top.endX + q.bottom.startX + q.bottom.endX) / 4;
							var y = (q.top.y + q.bottom.y + 1) / 2;
							if (!matrix.get(Math.round(x), Math.round(y))) return;
							var lengths = [
								q.top.endX - q.top.startX,
								q.bottom.endX - q.bottom.startX,
								q.bottom.y - q.top.y + 1
							];
							var size = sum(lengths) / lengths.length;
							return {
								score: scorePattern({
									x: Math.round(x),
									y: Math.round(y)
								}, [
									1,
									1,
									3,
									1,
									1
								], matrix),
								x,
								y,
								size
							};
						}).filter(function(q) {
							return !!q;
						}).sort(function(a, b) {
							return a.score - b.score;
						}).map(function(point, i, finderPatterns) {
							if (i > MAX_FINDERPATTERNS_TO_SEARCH) return null;
							var otherPoints = finderPatterns.filter(function(p, ii) {
								return i !== ii;
							}).map(function(p) {
								return {
									x: p.x,
									y: p.y,
									score: p.score + Math.pow(p.size - point.size, 2) / point.size,
									size: p.size
								};
							}).sort(function(a, b) {
								return a.score - b.score;
							});
							if (otherPoints.length < 2) return null;
							var score = point.score + otherPoints[0].score + otherPoints[1].score;
							return {
								points: [point].concat(otherPoints.slice(0, 2)),
								score
							};
						}).filter(function(q) {
							return !!q;
						}).sort(function(a, b) {
							return a.score - b.score;
						});
						if (finderPatternGroups.length === 0) return null;
						var _a = reorderFinderPatterns(finderPatternGroups[0].points[0], finderPatternGroups[0].points[1], finderPatternGroups[0].points[2]), topRight = _a.topRight, topLeft = _a.topLeft, bottomLeft = _a.bottomLeft;
						var alignment = findAlignmentPattern(matrix, alignmentPatternQuads, topRight, topLeft, bottomLeft);
						var result = [];
						if (alignment) result.push({
							alignmentPattern: {
								x: alignment.alignmentPattern.x,
								y: alignment.alignmentPattern.y
							},
							bottomLeft: {
								x: bottomLeft.x,
								y: bottomLeft.y
							},
							dimension: alignment.dimension,
							topLeft: {
								x: topLeft.x,
								y: topLeft.y
							},
							topRight: {
								x: topRight.x,
								y: topRight.y
							}
						});
						var midTopRight = recenterLocation(matrix, topRight);
						var midTopLeft = recenterLocation(matrix, topLeft);
						var midBottomLeft = recenterLocation(matrix, bottomLeft);
						var centeredAlignment = findAlignmentPattern(matrix, alignmentPatternQuads, midTopRight, midTopLeft, midBottomLeft);
						if (centeredAlignment) result.push({
							alignmentPattern: {
								x: centeredAlignment.alignmentPattern.x,
								y: centeredAlignment.alignmentPattern.y
							},
							bottomLeft: {
								x: midBottomLeft.x,
								y: midBottomLeft.y
							},
							topLeft: {
								x: midTopLeft.x,
								y: midTopLeft.y
							},
							topRight: {
								x: midTopRight.x,
								y: midTopRight.y
							},
							dimension: centeredAlignment.dimension
						});
						if (result.length === 0) return null;
						return result;
					}
					exports.locate = locate;
					function findAlignmentPattern(matrix, alignmentPatternQuads, topRight, topLeft, bottomLeft) {
						var _a;
						var dimension;
						var moduleSize;
						try {
							_a = computeDimension(topLeft, topRight, bottomLeft, matrix), dimension = _a.dimension, moduleSize = _a.moduleSize;
						} catch (e) {
							return null;
						}
						var bottomRightFinderPattern = {
							x: topRight.x - topLeft.x + bottomLeft.x,
							y: topRight.y - topLeft.y + bottomLeft.y
						};
						var modulesBetweenFinderPatterns = (distance(topLeft, bottomLeft) + distance(topLeft, topRight)) / 2 / moduleSize;
						var correctionToTopLeft = 1 - 3 / modulesBetweenFinderPatterns;
						var expectedAlignmentPattern = {
							x: topLeft.x + correctionToTopLeft * (bottomRightFinderPattern.x - topLeft.x),
							y: topLeft.y + correctionToTopLeft * (bottomRightFinderPattern.y - topLeft.y)
						};
						var alignmentPatterns = alignmentPatternQuads.map(function(q) {
							var x = (q.top.startX + q.top.endX + q.bottom.startX + q.bottom.endX) / 4;
							var y = (q.top.y + q.bottom.y + 1) / 2;
							if (!matrix.get(Math.floor(x), Math.floor(y))) return;
							var lengths = [
								q.top.endX - q.top.startX,
								q.bottom.endX - q.bottom.startX,
								q.bottom.y - q.top.y + 1
							];
							sum(lengths) / lengths.length;
							return {
								x,
								y,
								score: scorePattern({
									x: Math.floor(x),
									y: Math.floor(y)
								}, [
									1,
									1,
									1
								], matrix) + distance({
									x,
									y
								}, expectedAlignmentPattern)
							};
						}).filter(function(v) {
							return !!v;
						}).sort(function(a, b) {
							return a.score - b.score;
						});
						return {
							alignmentPattern: modulesBetweenFinderPatterns >= 15 && alignmentPatterns.length ? alignmentPatterns[0] : expectedAlignmentPattern,
							dimension
						};
					}
				})
			])["default"];
		});
	}))(), 1);
	var SCAN_EVERY_MS = 200;
	var REFRESH_MS = 6e4;
	var UI_STYLES = `
  #gdgqr-dock {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 99999;
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
  #gdgqr-dock * , #gdgqr-overlay * , #gdgqr-settings-backdrop * {
    box-sizing: border-box;
  }
  .gdgqr-dock-btn {
    padding: 11px 16px;
    border-radius: 10px;
    border: 0;
    cursor: pointer;
    font: 600 14px/1.2 system-ui, sans-serif;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: transform 0.1s ease, opacity 0.15s ease;
  }
  .gdgqr-dock-btn:hover { transform: translateY(-1px); }
  #gdgqr-open-btn { background: #1a73e8; color: #ffffff; }
  #gdgqr-dock-printer {
    background: #1f2937;
    color: #f9fafb;
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-size: 13px;
    padding: 10px 13px;
  }
  #gdgqr-dock-settings {
    background: #1f2937;
    color: #f9fafb;
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 10px 12px;
  }

  #gdgqr-overlay {
    position: fixed;
    inset: 0;
    z-index: 99998;
    background: rgba(10, 14, 23, 0.94);
    backdrop-filter: blur(6px);
    display: none;
    flex-direction: column;
    padding: 16px 20px;
    gap: 14px;
    color: #f8fafc;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    overflow-y: auto;
  }
  #gdgqr-topbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: min(1240px, 100%);
    margin: 0 auto;
    padding: 10px 14px;
    background: rgba(30, 41, 59, 0.85);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 12px;
  }
  .gdgqr-topbar-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  #gdgqr-printer-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 12px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid rgba(148, 163, 184, 0.25);
  }
  .gdgqr-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    display: inline-block;
    background: #94a3b8;
  }
  .gdgqr-dot.connected { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
  .gdgqr-dot.connecting, .gdgqr-dot.printing { background: #f59e0b; box-shadow: 0 0 8px #f59e0b; }
  .gdgqr-dot.error { background: #ef4444; box-shadow: 0 0 8px #ef4444; }

  .gdgqr-btn {
    padding: 8px 13px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.22);
    background: rgba(51, 65, 85, 0.85);
    color: #f8fafc;
    font: 600 13px/1.2 system-ui, sans-serif;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .gdgqr-btn:hover:not(:disabled) { background: rgba(71, 85, 105, 0.95); }
  .gdgqr-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .gdgqr-btn.primary { background: #1a73e8; border-color: #3b82f6; }
  .gdgqr-btn.primary:hover:not(:disabled) { background: #1557b0; }
  .gdgqr-btn.danger { background: #991b1b; border-color: #ef4444; }
  .gdgqr-btn.dryrun-on { background: #7c3aed; border-color: #a78bfa; color: #ffffff; }

  #gdgqr-workspace {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr);
    gap: 16px;
    width: min(1240px, 100%);
    margin: auto;
    align-items: start;
  }
  @media (max-width: 960px) {
    #gdgqr-workspace { grid-template-columns: 1fr; }
  }

  #gdgqr-scanner-card, #gdgqr-preview-card {
    background: rgba(30, 41, 59, 0.78);
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 14px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  #gdgqr-video-wrap {
    width: 100%;
    background: #020617;
    border-radius: 10px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 300px;
  }
  #gdgqr-overlay video {
    width: 100%;
    max-height: 54vh;
    object-fit: contain;
    display: block;
  }
  #gdgqr-status {
    width: 100%;
    padding: 18px 20px;
    border-radius: 11px;
    text-align: center;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.35;
    word-break: break-word;
  }
  #gdgqr-status.info { background: #334155; color: #f8fafc; }
  #gdgqr-status.ok   { background: #15803d; color: #ffffff; }
  #gdgqr-status.warn { background: #d97706; color: #ffffff; }
  #gdgqr-status.err  { background: #b91c1c; color: #ffffff; }

  .gdgqr-card-title {
    font-size: 14px;
    font-weight: 700;
    color: #e2e8f0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  #gdgqr-sticker-stage {
    background: repeating-conic-gradient(#1e293b 0% 25%, #0f172a 0% 50%) 50% / 16px 16px;
    border: 1px dashed rgba(148, 163, 184, 0.35);
    border-radius: 10px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 190px;
  }
  #gdgqr-preview-canvas {
    background: #ffffff;
    border-radius: 6px;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
    max-width: 100%;
    height: auto;
    image-rendering: pixelated;
  }
  #gdgqr-preview-empty {
    color: #94a3b8;
    font-size: 13px;
    text-align: center;
  }
  #gdgqr-preview-meta {
    font-size: 12px;
    color: #cbd5e1;
    line-height: 1.45;
    background: rgba(15, 23, 42, 0.65);
    padding: 8px 10px;
    border-radius: 8px;
  }

  #gdgqr-fontsize-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    background: rgba(15, 23, 42, 0.55);
    border: 1px solid rgba(148, 163, 184, 0.22);
    padding: 8px 10px;
    border-radius: 8px;
  }

  #gdgqr-test-box {
    border-top: 1px solid rgba(148, 163, 184, 0.2);
    padding-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .gdgqr-input-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .gdgqr-input, .gdgqr-select {
    width: 100%;
    padding: 7px 10px;
    border-radius: 7px;
    border: 1px solid rgba(148, 163, 184, 0.35);
    background: #0f172a;
    color: #f8fafc;
    font: 13px system-ui, sans-serif;
  }
  .gdgqr-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .gdgqr-chip {
    padding: 4px 8px;
    border-radius: 6px;
    border: 1px solid rgba(148, 163, 184, 0.28);
    background: rgba(15, 23, 42, 0.75);
    color: #cbd5e1;
    font-size: 11px;
    cursor: pointer;
  }
  .gdgqr-chip:hover { background: rgba(51, 65, 85, 0.9); color: #ffffff; }

  /* Settings modal */
  #gdgqr-settings-backdrop {
    position: fixed;
    inset: 0;
    z-index: 100000;
    background: rgba(2, 6, 23, 0.78);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    font-family: system-ui, -apple-system, sans-serif;
  }
  #gdgqr-settings-modal {
    width: min(540px, 100%);
    max-height: 90vh;
    overflow-y: auto;
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid rgba(148, 163, 184, 0.3);
    border-radius: 14px;
    padding: 20px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .gdgqr-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 13px;
  }
  .gdgqr-field label {
    font-weight: 600;
    color: #e2e8f0;
  }
  .gdgqr-field small {
    color: #94a3b8;
    font-size: 11.5px;
  }
  .gdgqr-check-field {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 13px;
    cursor: pointer;
  }
`;
	var CheckInDeskUi = class CheckInDeskUi {
		configManager;
		printer;
		coordinator;
		dockEl;
		overlayEl;
		videoEl;
		statusEl;
		printerDotEl;
		printerLabelEl;
		dockPrinterBtn;
		connectBtn;
		reprintBtn;
		dryRunBtn;
		previewCanvasEl;
		previewEmptyEl;
		previewMetaEl;
		overrideFontSizeSelect;
		resetFontSizeBtn;
		testFirstInput;
		testLastInput;
		settingsBackdropEl;
		frameCanvas = document.createElement("canvas");
		frameCtx = this.frameCanvas.getContext("2d", { willReadFrequently: true });
		barcodeDetector = typeof window !== "undefined" && "BarcodeDetector" in window && window.BarcodeDetector ? new window.BarcodeDetector({ formats: ["qr_code"] }) : null;
		audioCtx = null;
		stream = null;
		scanTimer = null;
		refreshTimer = null;
		pendingTimeouts = new Set();
		openSessionId = 0;
		scanBusy = false;
		mounted = false;
		disposed = false;
		unsubscribePrinter = null;
		unsubscribeConfig = null;
		keydownHandler = null;
		static stylesInjected = false;
		constructor(deps) {
			this.configManager = deps.configManager;
			this.printer = deps.printer;
			this.coordinator = deps.coordinator;
		}
		ensureStylesInjected() {
			if (CheckInDeskUi.stylesInjected && document.getElementById("gdgqr-styles")) return;
			if (typeof GM_addStyle === "function") try {
				const el = GM_addStyle(UI_STYLES);
				if (el) el.id = "gdgqr-styles";
				CheckInDeskUi.stylesInjected = true;
				return;
			} catch {}
			const styleEl = document.createElement("style");
			styleEl.id = "gdgqr-styles";
			styleEl.textContent = UI_STYLES;
			(document.head || document.documentElement).appendChild(styleEl);
			CheckInDeskUi.stylesInjected = true;
		}
		mount() {
			if (this.mounted || this.disposed) return;
			this.mounted = true;
			this.ensureStylesInjected();
			this.buildDock();
			this.buildOverlay();
			this.buildSettingsModal();
			this.unsubscribePrinter = this.printer.subscribe((snap) => this.syncPrinterState(snap));
			this.unsubscribeConfig = this.configManager.subscribe((cfg) => this.syncConfigState(cfg));
			this.syncConfigState(this.configManager.get());
			this.syncPrinterState(this.printer.getSnapshot());
			this.keydownHandler = (e) => {
				if (e.key === "Escape") {
					if (this.settingsBackdropEl.style.display === "flex") this.closeSettings();
					else if (this.overlayEl.style.display === "flex") this.closeScanner();
				}
			};
			document.addEventListener("keydown", this.keydownHandler);
		}
		unmount() {
			if (this.disposed) return;
			this.disposed = true;
			this.mounted = false;
			this.closeScanner();
			this.unsubscribePrinter?.();
			this.unsubscribePrinter = null;
			this.unsubscribeConfig?.();
			this.unsubscribeConfig = null;
			if (this.keydownHandler) {
				document.removeEventListener("keydown", this.keydownHandler);
				this.keydownHandler = null;
			}
			if (this.audioCtx) {
				const ctx = this.audioCtx;
				this.audioCtx = null;
				if (typeof ctx.close === "function") ctx.close().catch(() => void 0);
			}
			if (this.previewCanvasEl) {
				this.previewCanvasEl.width = 0;
				this.previewCanvasEl.height = 0;
			}
			this.dockEl?.remove();
			this.overlayEl?.remove();
			this.settingsBackdropEl?.remove();
		}
		buildDock() {
			const dock = document.createElement("div");
			dock.id = "gdgqr-dock";
			this.dockEl = dock;
			const openBtn = document.createElement("button");
			openBtn.id = "gdgqr-open-btn";
			openBtn.className = "gdgqr-dock-btn";
			openBtn.textContent = "📷 Skaner check-in";
			openBtn.addEventListener("click", () => void this.openScanner());
			this.dockPrinterBtn = document.createElement("button");
			this.dockPrinterBtn.id = "gdgqr-dock-printer";
			this.dockPrinterBtn.className = "gdgqr-dock-btn";
			this.dockPrinterBtn.title = "Połącz / rozłącz drukarkę Niimbot B1";
			this.dockPrinterBtn.addEventListener("click", () => void this.togglePrinterConnection());
			const settingsBtn = document.createElement("button");
			settingsBtn.id = "gdgqr-dock-settings";
			settingsBtn.className = "gdgqr-dock-btn";
			settingsBtn.textContent = "⚙️";
			settingsBtn.title = "Ustawienia drukarki Niimbot B1 i etykiety";
			settingsBtn.addEventListener("click", () => this.openSettings());
			dock.append(openBtn, this.dockPrinterBtn, settingsBtn);
			document.body.appendChild(dock);
		}
		buildOverlay() {
			this.overlayEl = document.createElement("div");
			this.overlayEl.id = "gdgqr-overlay";
			this.overlayEl.innerHTML = `
      <div id="gdgqr-topbar">
        <div class="gdgqr-topbar-group">
          <div id="gdgqr-printer-pill"><span class="gdgqr-dot"></span><span>Drukarka niepołączona</span></div>
          <button type="button" class="gdgqr-btn primary" id="gdgqr-connect-btn"></button>
          <button type="button" class="gdgqr-btn" id="gdgqr-reprint-btn" disabled>🖨️ Drukuj ponownie</button>
        </div>
        <div class="gdgqr-topbar-group">
          <button type="button" class="gdgqr-btn" id="gdgqr-dryrun-btn"></button>
          <button type="button" class="gdgqr-btn" id="gdgqr-settings-btn">⚙️ Ustawienia etykiety</button>
          <button type="button" class="gdgqr-btn" id="gdgqr-close-btn">✕ Zamknij (Esc)</button>
        </div>
      </div>

      <div id="gdgqr-workspace">
        <div id="gdgqr-scanner-card">
          <div class="gdgqr-card-title">
            <span>📷 Skaner biletów QR (Bevy)</span>
            <span style="font-size:12px;color:#94a3b8;font-weight:500">Auto check-in + wydruk identyfikatora</span>
          </div>
          <div id="gdgqr-video-wrap">
            <video playsinline muted></video>
          </div>
          <div id="gdgqr-status" class="info">Start…</div>
        </div>

        <div id="gdgqr-preview-card">
          <div class="gdgqr-card-title">
            <span>🏷️ Podgląd etykiety Niimbot B1</span>
            <span id="gdgqr-preview-dim-badge" style="font-size:12px;color:#94a3b8;font-weight:500">50×30 mm</span>
          </div>
          <div id="gdgqr-sticker-stage">
            <canvas id="gdgqr-preview-canvas" style="display:none"></canvas>
            <div id="gdgqr-preview-empty">Zeskanuj kod QR lub użyj pola testowego poniżej, aby zobaczyć podgląd 50×30 mm (1-bit).</div>
          </div>
          <div id="gdgqr-preview-meta">Oczekiwanie na pierwszego uczestnika…</div>

          <div id="gdgqr-fontsize-bar">
            <label for="gdgqr-override-fontsize" style="font-size:12px;font-weight:600;color:#cbd5e1;white-space:nowrap">
              🔤 Rozmiar czcionki:
            </label>
            <select id="gdgqr-override-fontsize" class="gdgqr-select" style="flex:1;min-width:155px"></select>
            <button type="button" class="gdgqr-btn" id="gdgqr-reset-fontsize-btn" disabled title="Przywróć domyślny rozmiar czcionki z ustawień">
              ↺ Domyślny
            </button>
          </div>

          <div id="gdgqr-test-box">
            <div style="font-size:12px;font-weight:600;color:#cbd5e1">🧪 Szybki test / podgląd bez skanowania QR:</div>
            <div class="gdgqr-chip-row">
              <button type="button" class="gdgqr-chip" data-first="Adam" data-last="Jóźwiak">Adam Jóźwiak</button>
              <button type="button" class="gdgqr-chip" data-first="Grzegorz" data-last="Brzęczyszczykiewicz">Grzegorz Brzęczyszczykiewicz</button>
              <button type="button" class="gdgqr-chip" data-first="Aleksandra" data-last="Kowalska-Nowakowska">Aleksandra Kowalska-Nowakowska</button>
            </div>
            <div class="gdgqr-input-row">
              <input type="text" class="gdgqr-input" id="gdgqr-test-first" placeholder="Imię (np. Adam)" value="Adam" />
              <input type="text" class="gdgqr-input" id="gdgqr-test-last" placeholder="Nazwisko (np. Jóźwiak)" value="Jóźwiak" />
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="gdgqr-btn" id="gdgqr-test-preview-btn">👁️ Podgląd (Dry-Run)</button>
              <button type="button" class="gdgqr-btn primary" id="gdgqr-test-print-btn">🖨️ Wydruk testowy</button>
            </div>
          </div>
        </div>
      </div>
    `;
			document.body.appendChild(this.overlayEl);
			this.videoEl = this.overlayEl.querySelector("video");
			this.statusEl = this.overlayEl.querySelector("#gdgqr-status");
			const pillSpans = this.overlayEl.querySelectorAll("#gdgqr-printer-pill > span");
			this.printerDotEl = pillSpans[0];
			this.printerLabelEl = pillSpans[1];
			this.connectBtn = this.overlayEl.querySelector("#gdgqr-connect-btn");
			this.reprintBtn = this.overlayEl.querySelector("#gdgqr-reprint-btn");
			this.dryRunBtn = this.overlayEl.querySelector("#gdgqr-dryrun-btn");
			this.previewCanvasEl = this.overlayEl.querySelector("#gdgqr-preview-canvas");
			this.previewEmptyEl = this.overlayEl.querySelector("#gdgqr-preview-empty");
			this.previewMetaEl = this.overlayEl.querySelector("#gdgqr-preview-meta");
			this.overrideFontSizeSelect = this.overlayEl.querySelector("#gdgqr-override-fontsize");
			this.resetFontSizeBtn = this.overlayEl.querySelector("#gdgqr-reset-fontsize-btn");
			this.testFirstInput = this.overlayEl.querySelector("#gdgqr-test-first");
			this.testLastInput = this.overlayEl.querySelector("#gdgqr-test-last");
			this.connectBtn.addEventListener("click", () => void this.togglePrinterConnection());
			this.reprintBtn.addEventListener("click", () => void this.handleManualReprint());
			this.dryRunBtn.addEventListener("click", () => {
				const next = !this.configManager.get().dryRun;
				this.configManager.update({ dryRun: next });
			});
			this.overlayEl.querySelector("#gdgqr-settings-btn").addEventListener("click", () => this.openSettings());
			this.overlayEl.querySelector("#gdgqr-close-btn").addEventListener("click", () => this.closeScanner());
			this.overrideFontSizeSelect.addEventListener("change", () => {
				const selected = sanitizeFontSizeOption(this.overrideFontSizeSelect.value);
				this.configManager.setFontSizeOverride(selected);
				const lastAttendee = this.printer.getSnapshot().lastAttendee;
				if (lastAttendee) this.printer.renderPreview(lastAttendee, this.configManager.getEffectiveConfig());
			});
			this.resetFontSizeBtn.addEventListener("click", () => {
				this.configManager.resetFontSizeOverride();
				const lastAttendee = this.printer.getSnapshot().lastAttendee;
				if (lastAttendee) this.printer.renderPreview(lastAttendee, this.configManager.getEffectiveConfig());
			});
			this.overlayEl.querySelectorAll(".gdgqr-chip").forEach((chip) => {
				chip.addEventListener("click", () => {
					this.testFirstInput.value = chip.dataset.first ?? "";
					this.testLastInput.value = chip.dataset.last ?? "";
					this.handleTestPreview();
				});
			});
			this.overlayEl.querySelector("#gdgqr-test-preview-btn").addEventListener("click", () => this.handleTestPreview());
			this.overlayEl.querySelector("#gdgqr-test-print-btn").addEventListener("click", () => void this.handleTestPrint());
		}
		buildSettingsModal() {
			this.settingsBackdropEl = document.createElement("div");
			this.settingsBackdropEl.id = "gdgqr-settings-backdrop";
			this.settingsBackdropEl.innerHTML = `
      <div id="gdgqr-settings-modal" role="dialog" aria-modal="true">
        <div class="gdgqr-card-title" style="font-size:16px">
          <span>⚙️ Ustawienia Niimbot B1 i etykiety</span>
          <button type="button" class="gdgqr-btn" id="gdgqr-cfg-close">✕</button>
        </div>

        <div class="gdgqr-field">
          <label for="gdgqr-cfg-transport">Transport połączenia</label>
          <select id="gdgqr-cfg-transport" class="gdgqr-select">
            <option value="serial">USB — Web Serial (Zalecane na zatłoczony event desk)</option>
            <option value="bluetooth">Bluetooth — Web Bluetooth (Tryb awaryjny)</option>
          </select>
          <small>USB gwarantuje brak zakłóceń 2.4 GHz, ładowanie baterii i brak pomyłek przy kilku drukarkach B1 obok siebie.</small>
        </div>

        <div class="gdgqr-field">
          <label>Szybki wybór rozmiaru etykiety</label>
          <div class="gdgqr-chip-row">
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="50" data-h="30">50×30 mm (Domyślna)</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="40" data-h="30">40×30 mm</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="50" data-h="50">50×50 mm</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="40" data-h="20">40×20 mm</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="30" data-h="20">30×20 mm</button>
          </div>
        </div>

        <div class="gdgqr-input-row">
          <div class="gdgqr-field">
            <label for="gdgqr-cfg-width">Szerokość (mm)</label>
            <input type="number" id="gdgqr-cfg-width" class="gdgqr-input" min="15" max="100" />
          </div>
          <div class="gdgqr-field">
            <label for="gdgqr-cfg-height">Wysokość (mm)</label>
            <input type="number" id="gdgqr-cfg-height" class="gdgqr-input" min="15" max="100" />
          </div>
        </div>

        <div class="gdgqr-input-row">
          <div class="gdgqr-field">
            <label for="gdgqr-cfg-dir">Kierunek druku</label>
            <select id="gdgqr-cfg-dir" class="gdgqr-select">
              <option value="top">top (Domyślny dla B1 — wzdłuż rolki)</option>
              <option value="left">left (Obrót 90° zgodnie z zegarem)</option>
            </select>
          </div>
          <div class="gdgqr-field">
            <label for="gdgqr-cfg-density">Gęstość druku (1–5)</label>
            <input type="number" id="gdgqr-cfg-density" class="gdgqr-input" min="1" max="5" />
          </div>
        </div>

        <div class="gdgqr-field">
          <label for="gdgqr-cfg-fontsize">Domyślny rozmiar czcionki na etykiecie</label>
          <select id="gdgqr-cfg-fontsize" class="gdgqr-select"></select>
          <small>„Auto” automatycznie dobiera rozmiar czcionki do długości imienia i nazwiska uczestnika. Możesz go tymczasowo nadpisać w sekcji druku.</small>
        </div>

        <div class="gdgqr-input-row">
          <div class="gdgqr-field">
            <label for="gdgqr-cfg-paper">Typ papieru (B1)</label>
            <select id="gdgqr-cfg-paper" class="gdgqr-select">
              <option value="${import_cjs.LabelType.WithGaps}">Z przerwami (WithGaps — standard)</option>
              <option value="${import_cjs.LabelType.Black}">Czarny znacznik (Black)</option>
              <option value="${import_cjs.LabelType.Transparent}">Przezroczysty (Transparent)</option>
              <option value="${import_cjs.LabelType.Continuous}">Ciągły (Continuous)</option>
            </select>
          </div>
          <div class="gdgqr-field">
            <label for="gdgqr-cfg-threshold">Próg czerni 1-bit (32–240)</label>
            <input type="number" id="gdgqr-cfg-threshold" class="gdgqr-input" min="32" max="240" />
          </div>
        </div>

        <label class="gdgqr-check-field">
          <input type="checkbox" id="gdgqr-cfg-autoprint" />
          <span>Automatycznie drukuj identyfikator po udanym check-in</span>
        </label>

        <label class="gdgqr-check-field">
          <input type="checkbox" id="gdgqr-cfg-dryrun" />
          <span>🧪 Tryb Dry-Run (generuj podgląd 50×30 mm bez wysyłania do drukarki)</span>
        </label>

        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:6px">
          <button type="button" class="gdgqr-btn" id="gdgqr-cfg-reset">Przywróć domyślne</button>
          <div style="display:flex;gap:8px">
            <button type="button" class="gdgqr-btn" id="gdgqr-cfg-cancel">Anuluj</button>
            <button type="button" class="gdgqr-btn primary" id="gdgqr-cfg-save">Zapisz ustawienia</button>
          </div>
        </div>
      </div>
    `;
			document.body.appendChild(this.settingsBackdropEl);
			const cfgFontSelect = this.settingsBackdropEl.querySelector("#gdgqr-cfg-fontsize");
			this.populateFontSizeOptions(cfgFontSelect, DEFAULT_CONFIG.defaultFontSize);
			this.settingsBackdropEl.addEventListener("click", (e) => {
				if (e.target === this.settingsBackdropEl) this.closeSettings();
			});
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-close").addEventListener("click", () => this.closeSettings());
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-cancel").addEventListener("click", () => this.closeSettings());
			this.settingsBackdropEl.querySelectorAll(".gdgqr-size-preset").forEach((btn) => {
				btn.addEventListener("click", () => {
					this.settingsBackdropEl.querySelector("#gdgqr-cfg-width").value = btn.dataset.w ?? "50";
					this.settingsBackdropEl.querySelector("#gdgqr-cfg-height").value = btn.dataset.h ?? "30";
				});
			});
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-reset").addEventListener("click", () => {
				this.populateSettingsForm(DEFAULT_CONFIG);
			});
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-save").addEventListener("click", () => {
				this.saveSettingsFromForm();
				this.closeSettings();
			});
		}
		populateFontSizeOptions(selectEl, selectedValue, markDefaultValue) {
			const values = ["auto", ...FONT_SIZE_PRESETS_PX];
			if (typeof selectedValue === "number" && !FONT_SIZE_PRESETS_PX.includes(selectedValue)) values.push(selectedValue);
			if (typeof markDefaultValue === "number" && !values.includes(markDefaultValue)) values.push(markDefaultValue);
			selectEl.innerHTML = "";
			for (const val of values) {
				const opt = document.createElement("option");
				opt.value = String(val);
				const baseLabel = val === "auto" ? "Auto (wg długości imienia i nazwiska)" : `${val} px`;
				opt.textContent = markDefaultValue !== void 0 && val === markDefaultValue ? `${baseLabel} — domyślny` : baseLabel;
				if (val === selectedValue) opt.selected = true;
				selectEl.appendChild(opt);
			}
		}
		populateSettingsForm(cfg) {
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-transport").value = cfg.transport;
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-width").value = String(cfg.labelWidthMm);
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-height").value = String(cfg.labelHeightMm);
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-dir").value = cfg.printDirection;
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-density").value = String(cfg.density);
			this.populateFontSizeOptions(this.settingsBackdropEl.querySelector("#gdgqr-cfg-fontsize"), cfg.defaultFontSize);
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-paper").value = String(cfg.labelType);
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-threshold").value = String(cfg.threshold);
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-autoprint").checked = cfg.autoPrint;
			this.settingsBackdropEl.querySelector("#gdgqr-cfg-dryrun").checked = cfg.dryRun;
		}
		saveSettingsFromForm() {
			const transport = this.settingsBackdropEl.querySelector("#gdgqr-cfg-transport").value;
			const labelWidthMm = Number(this.settingsBackdropEl.querySelector("#gdgqr-cfg-width").value);
			const labelHeightMm = Number(this.settingsBackdropEl.querySelector("#gdgqr-cfg-height").value);
			const printDirection = this.settingsBackdropEl.querySelector("#gdgqr-cfg-dir").value;
			const density = Number(this.settingsBackdropEl.querySelector("#gdgqr-cfg-density").value);
			const defaultFontSize = sanitizeFontSizeOption(this.settingsBackdropEl.querySelector("#gdgqr-cfg-fontsize").value);
			const labelType = Number(this.settingsBackdropEl.querySelector("#gdgqr-cfg-paper").value);
			const threshold = Number(this.settingsBackdropEl.querySelector("#gdgqr-cfg-threshold").value);
			const autoPrint = this.settingsBackdropEl.querySelector("#gdgqr-cfg-autoprint").checked;
			const dryRun = this.settingsBackdropEl.querySelector("#gdgqr-cfg-dryrun").checked;
			this.configManager.update({
				transport,
				labelWidthMm,
				labelHeightMm,
				printDirection,
				density,
				defaultFontSize,
				labelType,
				threshold,
				autoPrint,
				dryRun
			});
			const lastAttendee = this.printer.getSnapshot().lastAttendee;
			if (lastAttendee) this.printer.renderPreview(lastAttendee, this.configManager.getEffectiveConfig());
		}
		openSettings() {
			this.populateSettingsForm(this.configManager.get());
			this.settingsBackdropEl.style.display = "flex";
		}
		closeSettings() {
			this.settingsBackdropEl.style.display = "none";
		}
		syncConfigState(cfg) {
			const dimBadge = this.overlayEl?.querySelector("#gdgqr-preview-dim-badge");
			if (dimBadge) dimBadge.textContent = `${cfg.labelWidthMm}×${cfg.labelHeightMm} mm · kierunek: ${cfg.printDirection} · gęstość: ${cfg.density}`;
			if (this.dryRunBtn) {
				this.dryRunBtn.textContent = cfg.dryRun ? "🧪 Dry-Run: WŁĄCZONY" : "🧪 Dry-Run: wył.";
				this.dryRunBtn.classList.toggle("dryrun-on", cfg.dryRun);
			}
			if (this.overrideFontSizeSelect) {
				const effectiveFont = this.configManager.getEffectiveConfig().defaultFontSize;
				this.populateFontSizeOptions(this.overrideFontSizeSelect, effectiveFont, cfg.defaultFontSize);
			}
			if (this.resetFontSizeBtn) this.resetFontSizeBtn.disabled = !this.configManager.hasFontSizeOverride();
			this.syncPrinterState(this.printer.getSnapshot());
		}
		syncPrinterState(snap) {
			const cfg = this.configManager.get();
			const transportLabel = cfg.transport === "bluetooth" ? "BT" : "USB";
			let dotClass = "";
			let pillText = "Drukarka niepołączona";
			if (snap.status === "connected") {
				dotClass = "connected";
				const bat = snap.batteryPercent !== null ? ` · 🔋${snap.batteryPercent}%` : "";
				pillText = `${snap.deviceName ?? "Niimbot B1"}${bat}`;
			} else if (snap.status === "connecting") {
				dotClass = "connecting";
				pillText = `Łączenie (${transportLabel})…`;
			} else if (snap.status === "printing") {
				dotClass = "printing";
				pillText = `Drukowanie${snap.printProgressPercent !== null ? ` ${snap.printProgressPercent}%` : ""}…`;
			} else if (snap.status === "error") {
				dotClass = "error";
				pillText = `Błąd drukarki: ${snap.lastError ?? "nieznany"}`;
			} else if (snap.lastError) {
				dotClass = "error";
				pillText = snap.lastError;
			}
			if (this.printerDotEl && this.printerLabelEl) {
				this.printerDotEl.className = `gdgqr-dot ${dotClass}`.trim();
				this.printerLabelEl.textContent = pillText;
			}
			const isConnectedOrBusy = snap.status === "connected" || snap.status === "printing";
			if (this.connectBtn) {
				this.connectBtn.disabled = snap.status === "connecting" || snap.status === "printing";
				if (isConnectedOrBusy) {
					this.connectBtn.textContent = "🔌 Rozłącz drukarkę";
					this.connectBtn.classList.remove("primary");
					this.connectBtn.classList.add("danger");
				} else {
					this.connectBtn.textContent = `🔌 Połącz drukarkę (${transportLabel})`;
					this.connectBtn.classList.add("primary");
					this.connectBtn.classList.remove("danger");
				}
			}
			if (this.dockPrinterBtn) {
				if (cfg.dryRun && !isConnectedOrBusy) this.dockPrinterBtn.textContent = "🧪 B1: Dry-Run";
				else if (isConnectedOrBusy) this.dockPrinterBtn.textContent = "🟢 B1 połączona";
				else this.dockPrinterBtn.textContent = `⚪ Połącz B1 (${transportLabel})`;
			}
			if (this.reprintBtn) {
				const canReprint = Boolean(snap.lastAttendee) && snap.status !== "printing";
				this.reprintBtn.disabled = !canReprint;
				if (snap.lastAttendee) {
					const who = formatAttendeeDisplayName(snap.lastAttendee);
					this.reprintBtn.textContent = `🖨️ Drukuj ponownie (${who})`;
				} else this.reprintBtn.textContent = "🖨️ Drukuj ponownie";
			}
			if (snap.lastRendered && snap.lastAttendee) this.paintPreviewCanvas(snap.lastAttendee, snap.lastRendered, this.configManager.getEffectiveConfig());
		}
		paintPreviewCanvas(attendee, rendered, cfg) {
			const { canvas, dimensions, fontSizePx, fontSizeMode, lines } = rendered;
			this.previewCanvasEl.width = canvas.width;
			this.previewCanvasEl.height = canvas.height;
			const ctx = this.previewCanvasEl.getContext("2d");
			if (ctx) ctx.drawImage(canvas, 0, 0);
			this.previewCanvasEl.style.display = "block";
			this.previewEmptyEl.style.display = "none";
			const who = formatAttendeeDisplayName(attendee);
			const modeLabel = fontSizeMode === "auto" ? "auto wg długości" : "ręczny rozmiar";
			this.previewMetaEl.textContent = `Uczestnik: ${who} · Rozmiar: ${dimensions.widthMm}×${dimensions.heightMm} mm (${dimensions.widthPx}×${dimensions.heightPx} px @ 203 DPI, głowica: ${dimensions.printheadColsPx} px) · Czcionka: ${fontSizePx}px (${modeLabel}, ${lines.length} ${lines.length === 1 ? "linia" : "linie"})` + (cfg.dryRun ? " · [TRYB DRY-RUN]" : "");
		}
		async togglePrinterConnection() {
			if (this.printer.isConnected()) {
				await this.printer.disconnect();
				this.setStatus("🔌 Rozłączono drukarkę Niimbot B1.", "info");
				return;
			}
			try {
				if (await this.printer.connect(this.configManager.get().transport)) {
					const name = this.printer.getSnapshot().deviceName ?? "Niimbot B1";
					this.setStatus(`🟢 Połączono z drukarką: ${name}`, "ok");
					this.beep(980, 110);
				}
			} catch (err) {
				const msg = err instanceof Error ? err.message : String(err);
				this.setStatus(`❌ Nie udało się połączyć z drukarką: ${msg}`, "err");
				this.beep(220, 350);
			}
		}
		async handleManualReprint() {
			const cfg = this.configManager.getEffectiveConfig();
			try {
				const res = await this.printer.reprintLast(cfg);
				const who = formatAttendeeDisplayName(res.attendee);
				if (res.mode === "dry-run") this.setStatus(`🧪 [Dry-Run] Odświeżono podgląd etykiety: ${who}`, "info");
				else {
					this.setStatus(`🖨️ Wydrukowano ponownie etykietę: ${who}`, "ok");
					this.beep(880, 120);
				}
			} catch (err) {
				const msg = err instanceof Error ? err.message : String(err);
				this.setStatus(`❌ Błąd ponownego wydruku: ${msg}`, "err");
				this.beep(220, 350);
			}
		}
		buildTestAttendee() {
			return {
				id: 999999,
				firstName: this.testFirstInput.value.trim() || "Adam",
				lastName: this.testLastInput.value.trim() || "Jóźwiak"
			};
		}
		handleTestPreview() {
			const attendee = this.buildTestAttendee();
			const cfg = this.configManager.getEffectiveConfig();
			this.printer.renderPreview(attendee, cfg);
			this.setStatus(`🧪 Wygenerowano podgląd 1-bit (${cfg.labelWidthMm}×${cfg.labelHeightMm} mm): ${formatAttendeeDisplayName(attendee)}`, "info");
		}
		async handleTestPrint() {
			const attendee = this.buildTestAttendee();
			const cfg = this.configManager.getEffectiveConfig();
			try {
				const res = await this.printer.printAttendeeBadge(attendee, cfg);
				const who = formatAttendeeDisplayName(attendee);
				if (res.mode === "dry-run") this.setStatus(`🧪 [Tryb Dry-Run aktywny] Podgląd gotowy dla: ${who} (wyłącz Dry-Run, aby wysłać do drukarki)`, "warn");
				else {
					this.setStatus(`🖨️ Wydruk testowy zakończony: ${who}`, "ok");
					this.beep(880, 120);
				}
			} catch (err) {
				const msg = err instanceof Error ? err.message : String(err);
				this.setStatus(`❌ Błąd wydruku testowego: ${msg}`, "err");
				this.beep(220, 350);
			}
		}
		setStatus(text, kind) {
			if (!this.statusEl) return;
			this.statusEl.textContent = text;
			this.statusEl.className = kind;
		}
		ensureAudio() {
			if (this.disposed) return null;
			if (!this.audioCtx) {
				const Ctor = window.AudioContext ?? window.webkitAudioContext;
				if (Ctor) this.audioCtx = new Ctor();
			}
			if (this.audioCtx?.state === "suspended") this.audioCtx.resume().catch(() => void 0);
			return this.audioCtx;
		}
		scheduleTimeout(fn, delayMs) {
			if (this.disposed) return;
			const timerId = window.setTimeout(() => {
				this.pendingTimeouts.delete(timerId);
				if (!this.disposed) fn();
			}, delayMs);
			this.pendingTimeouts.add(timerId);
		}
		beep(freq, durationMs = 150) {
			const ctx = this.ensureAudio();
			if (!ctx) return;
			try {
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				osc.frequency.value = freq;
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.onended = () => {
					osc.onended = null;
					try {
						osc.disconnect();
					} catch {}
					try {
						gain.disconnect();
					} catch {}
				};
				const now = ctx.currentTime;
				osc.start(now);
				osc.stop(now + durationMs / 1e3);
			} catch {}
		}
		async decodeVideoFrame() {
			if (!this.frameCtx || this.videoEl.videoWidth === 0 || this.videoEl.videoHeight === 0) return null;
			const scale = Math.min(1, 960 / this.videoEl.videoWidth);
			this.frameCanvas.width = Math.round(this.videoEl.videoWidth * scale);
			this.frameCanvas.height = Math.round(this.videoEl.videoHeight * scale);
			this.frameCtx.drawImage(this.videoEl, 0, 0, this.frameCanvas.width, this.frameCanvas.height);
			const img = this.frameCtx.getImageData(0, 0, this.frameCanvas.width, this.frameCanvas.height);
			const qr = (0, import_jsQR.default)(img.data, img.width, img.height, { inversionAttempts: "attemptBoth" });
			if (qr?.data) return qr.data;
			if (this.barcodeDetector) try {
				const direct = await this.barcodeDetector.detect(this.frameCanvas);
				if (direct[0]?.rawValue) return direct[0].rawValue;
				const data = img.data;
				for (let i = 0; i < data.length; i += 4) {
					data[i] = 255 - data[i];
					data[i + 1] = 255 - data[i + 1];
					data[i + 2] = 255 - data[i + 2];
				}
				this.frameCtx.putImageData(img, 0, 0);
				const inverted = await this.barcodeDetector.detect(this.frameCanvas);
				if (inverted[0]?.rawValue) return inverted[0].rawValue;
			} catch {}
			return null;
		}
		presentScanOutcome(outcome) {
			switch (outcome.status) {
				case "ignored-empty":
				case "cooldown": return;
				case "not-found":
					this.setStatus(`❌ Nie znaleziono biletu: ${outcome.code}`, "err");
					this.beep(220, 400);
					return;
				case "wrong-event":
					this.setStatus(`❌ Bilet na inny event (${outcome.wrongEventId})`, "err");
					this.beep(220, 400);
					return;
				case "already-checked-in":
					this.setStatus(`⚠️ ${outcome.displayName} — już odznaczony (brak duplikatu wydruku)`, "warn");
					this.beep(440, 300);
					return;
				case "checkin-error":
					this.setStatus(`❌ Błąd check-in: ${outcome.errorMessage}`, "err");
					this.beep(220, 400);
					return;
				case "checked-in-printed": {
					const ticket = outcome.attendee.ticketTitle ? ` · ${outcome.attendee.ticketTitle}` : "";
					this.setStatus(`✅ ${outcome.displayName}${ticket} · 🖨️ Wydrukowano`, "ok");
					this.beep(880, 140);
					this.scheduleTimeout(() => this.beep(1320, 150), 120);
					return;
				}
				case "checked-in-dry-run": {
					const ticket = outcome.attendee.ticketTitle ? ` · ${outcome.attendee.ticketTitle}` : "";
					this.setStatus(`✅ ${outcome.displayName}${ticket} · 🧪 Podgląd Dry-Run`, "ok");
					this.beep(880, 140);
					this.scheduleTimeout(() => this.beep(1320, 150), 120);
					return;
				}
				case "checked-in-print-skipped": {
					const ticket = outcome.attendee.ticketTitle ? ` · ${outcome.attendee.ticketTitle}` : "";
					this.setStatus(`✅ ${outcome.displayName}${ticket} (auto-wydruk wyłączony)`, "ok");
					this.beep(880, 140);
					this.scheduleTimeout(() => this.beep(1320, 150), 120);
					return;
				}
				case "checked-in-print-error": {
					const hint = outcome.isNotConnected ? "Połącz drukarkę B1 i kliknij „Drukuj ponownie”" : `${outcome.errorMessage} — kliknij „Drukuj ponownie”`;
					this.setStatus(`✅ Odznaczono: ${outcome.displayName} · ⚠️ Brak wydruku (${hint})`, "warn");
					this.beep(880, 120);
					this.scheduleTimeout(() => this.beep(440, 260), 150);
					return;
				}
			}
		}
		async tick() {
			if (this.scanBusy || this.videoEl.readyState < 2) return;
			this.scanBusy = true;
			try {
				const rawCode = await this.decodeVideoFrame();
				if (rawCode) {
					console.info("[gdgqr] Zeskanowano QR:", rawCode);
					const outcome = await this.coordinator.handleScannedCode(rawCode);
					this.presentScanOutcome(outcome);
				}
			} finally {
				this.scanBusy = false;
			}
		}
		static stopMediaStream(mediaStream) {
			if (!mediaStream) return;
			mediaStream.getTracks().forEach((track) => {
				try {
					track.stop();
				} catch {}
			});
		}
		async openScanner() {
			if (this.disposed) return;
			const sessionId = ++this.openSessionId;
			this.stopTimers();
			CheckInDeskUi.stopMediaStream(this.stream);
			this.stream = null;
			this.videoEl.srcObject = null;
			this.overlayEl.style.display = "flex";
			this.ensureAudio();
			this.setStatus("Ładuję listę uczestników z Bevy…", "info");
			let acquiredStream = null;
			try {
				const count = await this.coordinator.loadAttendees();
				if (this.disposed || sessionId !== this.openSessionId) return;
				acquiredStream = await navigator.mediaDevices.getUserMedia({ video: {
					facingMode: "user",
					width: 1280,
					height: 720
				} });
				if (this.disposed || sessionId !== this.openSessionId) {
					CheckInDeskUi.stopMediaStream(acquiredStream);
					return;
				}
				this.stream = acquiredStream;
				this.videoEl.srcObject = acquiredStream;
				await this.videoEl.play();
				if (this.disposed || sessionId !== this.openSessionId) {
					CheckInDeskUi.stopMediaStream(acquiredStream);
					if (this.stream === acquiredStream) {
						this.stream = null;
						this.videoEl.srcObject = null;
					}
					return;
				}
				const printerHint = this.configManager.get().dryRun ? " · 🧪 Tryb Dry-Run" : this.printer.isConnected() ? " · 🟢 Drukarka B1 gotowa" : " · ⚪ Pamiętaj połączyć drukarkę B1";
				this.setStatus(`Gotowe — pokaż kod QR (${count} os.)${printerHint}`, "info");
				this.stopTimers();
				this.scanTimer = window.setInterval(() => void this.tick(), SCAN_EVERY_MS);
				this.refreshTimer = window.setInterval(() => void this.coordinator.loadAttendees().catch(() => void 0), REFRESH_MS);
			} catch (err) {
				CheckInDeskUi.stopMediaStream(acquiredStream);
				if (this.stream === acquiredStream) {
					this.stream = null;
					this.videoEl.srcObject = null;
				}
				if (!this.disposed && sessionId === this.openSessionId) {
					const msg = err instanceof Error ? err.message : String(err);
					this.setStatus(`❌ ${msg}`, "err");
				}
			}
		}
		stopTimers() {
			if (this.scanTimer !== null) {
				window.clearInterval(this.scanTimer);
				this.scanTimer = null;
			}
			if (this.refreshTimer !== null) {
				window.clearInterval(this.refreshTimer);
				this.refreshTimer = null;
			}
			for (const timerId of this.pendingTimeouts) window.clearTimeout(timerId);
			this.pendingTimeouts.clear();
		}
		closeScanner() {
			this.openSessionId++;
			this.stopTimers();
			CheckInDeskUi.stopMediaStream(this.stream);
			this.stream = null;
			if (this.videoEl) this.videoEl.srcObject = null;
			this.frameCanvas.width = 0;
			this.frameCanvas.height = 0;
			if (this.overlayEl) this.overlayEl.style.display = "none";
		}
	};
	var SPA_ROUTE_POLL_MS = 500;
	function registerMenuCommandsOnce(configManager) {
		if (typeof GM_registerMenuCommand !== "function") return;
		try {
			GM_registerMenuCommand("📷 Otwórz skaner GDG Check-in", () => {
				document.getElementById("gdgqr-open-btn")?.click();
			});
			GM_registerMenuCommand("⚙️ Ustawienia drukarki Niimbot B1", () => {
				document.getElementById("gdgqr-dock-settings")?.click();
			});
			GM_registerMenuCommand("🧪 Przełącz tryb Dry-Run", () => {
				const next = !configManager.get().dryRun;
				configManager.update({ dryRun: next });
			});
		} catch {}
	}
	function startDashboardController() {
		const configManager = new ConfigManager();
		const printer = new NiimbotPrinterController();
		const apiClient = new BevyApiClient();
		registerMenuCommandsOnce(configManager);
		let activeEventId = null;
		let activeUi = null;
		let lastPathname = "";
		const syncRoute = () => {
			if (!document.body) return;
			const pathname = window.location.pathname;
			const dockPresent = document.getElementById("gdgqr-dock") !== null;
			if (pathname === lastPathname && activeUi !== null && dockPresent) return;
			lastPathname = pathname;
			const nextEventId = extractEventIdFromPath(pathname);
			if (nextEventId === activeEventId && dockPresent) return;
			if (activeUi) {
				activeUi.unmount();
				activeUi = null;
				activeEventId = null;
			}
			if (nextEventId === null) return;
			const coordinator = new CheckInCoordinator({
				eventId: nextEventId,
				apiClient,
				configManager,
				printer
			});
			activeUi = new CheckInDeskUi({
				configManager,
				printer,
				coordinator
			});
			activeUi.mount();
			activeEventId = nextEventId;
			console.info(`[gdgqr] Aktywowano skaner check-in dla eventu #${nextEventId}`);
		};
		syncRoute();
		window.addEventListener("popstate", syncRoute);
		window.addEventListener("urlchange", syncRoute);
		const routePollTimer = window.setInterval(syncRoute, SPA_ROUTE_POLL_MS);
		window.addEventListener("pagehide", () => {
			window.clearInterval(routePollTimer);
			window.removeEventListener("popstate", syncRoute);
			window.removeEventListener("urlchange", syncRoute);
			if (activeUi) {
				activeUi.unmount();
				activeUi = null;
				activeEventId = null;
			}
			printer.disconnect();
		}, { once: true });
	}
	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startDashboardController, { once: true });
	else startDashboardController();
})();
