/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 74:
/***/ ((__unused_webpack_module, exports) => {


/*
 * This file contains internal convenience functions
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.literal = literal;
exports.getBit = getBit;
exports.uint8ArrayToDataView = uint8ArrayToDataView;
/** Convenience function to force the input to be of a certain type. */
function literal(o) {
    return o;
}
/** Get bit value in integer */
function getBit(integer, bitPosition) {
    return (integer & (1 << bitPosition)) === 0 ? 0 : 1;
}
function uint8ArrayToDataView(buffer) {
    return new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
}
//# sourceMappingURL=lib.js.map

/***/ }),

/***/ 253:
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(601), exports);
__exportStar(__webpack_require__(617), exports);
__exportStar(__webpack_require__(263), exports);
//# sourceMappingURL=index.js.map

/***/ }),

/***/ 263:
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


/* eslint-disable n/no-unsupported-features/node-builtins */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.requestAccess = requestAccess;
exports.getOpenedDevices = getOpenedDevices;
exports.setupShuttle = setupShuttle;
const core_1 = __webpack_require__(601);
const web_hid_wrapper_js_1 = __webpack_require__(617);
/** Prompts the user for which Shuttle device to select */
async function requestAccess() {
    return navigator.hid.requestDevice({
        filters: Object.values(core_1.PRODUCTS).map((product) => ({
            vendorId: product.vendorId,
            productId: product.productId,
        })),
    });
}
/**
 * Reopen previously selected devices.
 * The browser remembers what the user previously allowed your site to access, and this will open those without the request dialog
 */
async function getOpenedDevices() {
    return await navigator.hid.getDevices();
}
/** Sets up a connection to a HID device (the Shuttle device) */
async function setupShuttle(browserDevice) {
    var _a;
    if (!((_a = browserDevice === null || browserDevice === void 0 ? void 0 : browserDevice.collections) === null || _a === void 0 ? void 0 : _a.length))
        throw Error(`device collections is empty`);
    if (!browserDevice.productId)
        throw Error(`Device has no productId!`);
    if (!browserDevice.opened) {
        await browserDevice.open();
    }
    const deviceWrap = new web_hid_wrapper_js_1.WebHIDDevice(browserDevice);
    const shuttle = new core_1.Shuttle(deviceWrap, {
        product: browserDevice.productName,
        vendorId: browserDevice.vendorId,
        productId: browserDevice.productId,
        interface: null, // todo: Check what to use here (collection.usage?)
    }, undefined);
    // Wait for the device to initialize:
    await shuttle.init();
    return shuttle;
}
//# sourceMappingURL=methods.js.map

/***/ }),

/***/ 417:
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
//# sourceMappingURL=genericHIDDevice.js.map

/***/ }),

/***/ 497:
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
//# sourceMappingURL=api.js.map

/***/ }),

/***/ 593:
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PRODUCTS = exports.ProductModelId = exports.VENDOR_IDS = void 0;
/*
 * This file contains information about the various Shuttle devices
 */
// Note: This also includes 0x5f3 which is an OLD Contour Shuttle Pro v1 vendor id (really, an xkeys).
exports.VENDOR_IDS = [0x0b33, 0x5f3];
var ProductModelId;
(function (ProductModelId) {
    ProductModelId["ShuttleProV1"] = "shuttlepro_v1";
    ProductModelId["ShuttleProV1a"] = "shuttlepro_v1_older";
    ProductModelId["ShuttleXpress"] = "shuttlexpress";
    ProductModelId["ShuttleProV2"] = "shuttlepro_v2";
})(ProductModelId || (exports.ProductModelId = ProductModelId = {}));
exports.PRODUCTS = {
    [ProductModelId.ShuttleProV1]: {
        productModelId: ProductModelId.ShuttleProV1,
        name: 'ShuttlePro v1',
        vendorId: exports.VENDOR_IDS[0],
        productId: 0x0010,
        interface: 0,
        buttonBits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    },
    [ProductModelId.ShuttleProV1a]: {
        // S/N lower than 00100000 ? Found in S/N 0005xxxx
        productModelId: ProductModelId.ShuttleProV1,
        name: 'ShuttlePro v1',
        vendorId: exports.VENDOR_IDS[1],
        productId: 0x0240,
        interface: 0,
        buttonBits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    },
    [ProductModelId.ShuttleXpress]: {
        productModelId: ProductModelId.ShuttleXpress,
        name: 'ShuttleXpress',
        vendorId: exports.VENDOR_IDS[0],
        productId: 0x0020,
        interface: 0,
        buttonBits: [4, 5, 6, 7, 8],
    },
    [ProductModelId.ShuttleProV2]: {
        productModelId: ProductModelId.ShuttleProV2,
        name: 'ShuttlePro v2',
        vendorId: exports.VENDOR_IDS[0],
        productId: 0x0030,
        interface: 0,
        buttonBits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
    },
};
//# sourceMappingURL=products.js.map

/***/ }),

/***/ 601:
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(74), exports);
__exportStar(__webpack_require__(497), exports);
__exportStar(__webpack_require__(593), exports);
__exportStar(__webpack_require__(417), exports);
__exportStar(__webpack_require__(740), exports);
//# sourceMappingURL=index.js.map

/***/ }),

/***/ 617:
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


/* eslint-disable n/no-unsupported-features/node-builtins */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WebHIDDevice = void 0;
const eventemitter3_1 = __webpack_require__(646);
/**
 * The wrapped browser HIDDevice.
 * This translates it into the common format (@see CoreHIDDevice) defined by @shuttle-lib/core
 */
class WebHIDDevice extends eventemitter3_1.EventEmitter {
    constructor(device) {
        super();
        this._handleInputReport = this._handleInputReport.bind(this);
        this._handleError = this._handleError.bind(this);
        this._handleDisconnect = this._handleDisconnect.bind(this);
        this.device = device;
        this.device.addEventListener('inputreport', this._handleInputReport);
        this.device.addEventListener('error', this._handleError);
        navigator.hid.addEventListener('disconnect', this._handleDisconnect);
    }
    async close() {
        await this.device.close();
        this._cleanup();
    }
    write(data) {
        this.device.sendReport(data[0], new Uint8Array(data.slice(1))).catch((err) => {
            this.emit('error', err);
        });
    }
    _cleanup() {
        this.device.removeEventListener('inputreport', this._handleInputReport);
        this.device.removeEventListener('error', this._handleError);
        navigator.hid.removeEventListener('disconnect', this._handleDisconnect);
    }
    _handleInputReport(event) {
        const buf = new Uint8Array(event.data.buffer);
        this.emit('data', buf);
    }
    _handleError(error) {
        this.emit('error', error);
    }
    _handleDisconnect(event) {
        if (event.device === this.device) {
            this.emit('error', 'WebHID disconnected');
            this._cleanup();
        }
    }
}
exports.WebHIDDevice = WebHIDDevice;
//# sourceMappingURL=web-hid-wrapper.js.map

/***/ }),

/***/ 646:
/***/ ((module) => {



var has = Object.prototype.hasOwnProperty
  , prefix = '~';

/**
 * Constructor to create a storage for our `EE` objects.
 * An `Events` instance is a plain object whose properties are event names.
 *
 * @constructor
 * @private
 */
function Events() {}

//
// We try to not inherit from `Object.prototype`. In some engines creating an
// instance in this way is faster than calling `Object.create(null)` directly.
// If `Object.create(null)` is not supported we prefix the event names with a
// character to make sure that the built-in object properties are not
// overridden or used as an attack vector.
//
if (Object.create) {
  Events.prototype = Object.create(null);

  //
  // This hack is needed because the `__proto__` property is still inherited in
  // some old browsers like Android 4, iPhone 5.1, Opera 11 and Safari 5.
  //
  if (!new Events().__proto__) prefix = false;
}

/**
 * Representation of a single event listener.
 *
 * @param {Function} fn The listener function.
 * @param {*} context The context to invoke the listener with.
 * @param {Boolean} [once=false] Specify if the listener is a one-time listener.
 * @constructor
 * @private
 */
function EE(fn, context, once) {
  this.fn = fn;
  this.context = context;
  this.once = once || false;
}

/**
 * Add a listener for a given event.
 *
 * @param {EventEmitter} emitter Reference to the `EventEmitter` instance.
 * @param {(String|Symbol)} event The event name.
 * @param {Function} fn The listener function.
 * @param {*} context The context to invoke the listener with.
 * @param {Boolean} once Specify if the listener is a one-time listener.
 * @returns {EventEmitter}
 * @private
 */
function addListener(emitter, event, fn, context, once) {
  if (typeof fn !== 'function') {
    throw new TypeError('The listener must be a function');
  }

  var listener = new EE(fn, context || emitter, once)
    , evt = prefix ? prefix + event : event;

  if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
  else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
  else emitter._events[evt] = [emitter._events[evt], listener];

  return emitter;
}

/**
 * Clear event by name.
 *
 * @param {EventEmitter} emitter Reference to the `EventEmitter` instance.
 * @param {(String|Symbol)} evt The Event name.
 * @private
 */
function clearEvent(emitter, evt) {
  if (--emitter._eventsCount === 0) emitter._events = new Events();
  else delete emitter._events[evt];
}

/**
 * Minimal `EventEmitter` interface that is molded against the Node.js
 * `EventEmitter` interface.
 *
 * @constructor
 * @public
 */
function EventEmitter() {
  this._events = new Events();
  this._eventsCount = 0;
}

/**
 * Return an array listing the events for which the emitter has registered
 * listeners.
 *
 * @returns {Array}
 * @public
 */
EventEmitter.prototype.eventNames = function eventNames() {
  var names = []
    , events
    , name;

  if (this._eventsCount === 0) return names;

  for (name in (events = this._events)) {
    if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
  }

  if (Object.getOwnPropertySymbols) {
    return names.concat(Object.getOwnPropertySymbols(events));
  }

  return names;
};

/**
 * Return the listeners registered for a given event.
 *
 * @param {(String|Symbol)} event The event name.
 * @returns {Array} The registered listeners.
 * @public
 */
EventEmitter.prototype.listeners = function listeners(event) {
  var evt = prefix ? prefix + event : event
    , handlers = this._events[evt];

  if (!handlers) return [];
  if (handlers.fn) return [handlers.fn];

  for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
    ee[i] = handlers[i].fn;
  }

  return ee;
};

/**
 * Return the number of listeners listening to a given event.
 *
 * @param {(String|Symbol)} event The event name.
 * @returns {Number} The number of listeners.
 * @public
 */
EventEmitter.prototype.listenerCount = function listenerCount(event) {
  var evt = prefix ? prefix + event : event
    , listeners = this._events[evt];

  if (!listeners) return 0;
  if (listeners.fn) return 1;
  return listeners.length;
};

/**
 * Calls each of the listeners registered for a given event.
 *
 * @param {(String|Symbol)} event The event name.
 * @returns {Boolean} `true` if the event had listeners, else `false`.
 * @public
 */
EventEmitter.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
  var evt = prefix ? prefix + event : event;

  if (!this._events[evt]) return false;

  var listeners = this._events[evt]
    , len = arguments.length
    , args
    , i;

  if (listeners.fn) {
    if (listeners.once) this.removeListener(event, listeners.fn, undefined, true);

    switch (len) {
      case 1: return listeners.fn.call(listeners.context), true;
      case 2: return listeners.fn.call(listeners.context, a1), true;
      case 3: return listeners.fn.call(listeners.context, a1, a2), true;
      case 4: return listeners.fn.call(listeners.context, a1, a2, a3), true;
      case 5: return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
      case 6: return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
    }

    for (i = 1, args = new Array(len -1); i < len; i++) {
      args[i - 1] = arguments[i];
    }

    listeners.fn.apply(listeners.context, args);
  } else {
    var length = listeners.length
      , j;

    for (i = 0; i < length; i++) {
      if (listeners[i].once) this.removeListener(event, listeners[i].fn, undefined, true);

      switch (len) {
        case 1: listeners[i].fn.call(listeners[i].context); break;
        case 2: listeners[i].fn.call(listeners[i].context, a1); break;
        case 3: listeners[i].fn.call(listeners[i].context, a1, a2); break;
        case 4: listeners[i].fn.call(listeners[i].context, a1, a2, a3); break;
        default:
          if (!args) for (j = 1, args = new Array(len -1); j < len; j++) {
            args[j - 1] = arguments[j];
          }

          listeners[i].fn.apply(listeners[i].context, args);
      }
    }
  }

  return true;
};

/**
 * Add a listener for a given event.
 *
 * @param {(String|Symbol)} event The event name.
 * @param {Function} fn The listener function.
 * @param {*} [context=this] The context to invoke the listener with.
 * @returns {EventEmitter} `this`.
 * @public
 */
EventEmitter.prototype.on = function on(event, fn, context) {
  return addListener(this, event, fn, context, false);
};

/**
 * Add a one-time listener for a given event.
 *
 * @param {(String|Symbol)} event The event name.
 * @param {Function} fn The listener function.
 * @param {*} [context=this] The context to invoke the listener with.
 * @returns {EventEmitter} `this`.
 * @public
 */
EventEmitter.prototype.once = function once(event, fn, context) {
  return addListener(this, event, fn, context, true);
};

/**
 * Remove the listeners of a given event.
 *
 * @param {(String|Symbol)} event The event name.
 * @param {Function} fn Only remove the listeners that match this function.
 * @param {*} context Only remove the listeners that have this context.
 * @param {Boolean} once Only remove one-time listeners.
 * @returns {EventEmitter} `this`.
 * @public
 */
EventEmitter.prototype.removeListener = function removeListener(event, fn, context, once) {
  var evt = prefix ? prefix + event : event;

  if (!this._events[evt]) return this;
  if (!fn) {
    clearEvent(this, evt);
    return this;
  }

  var listeners = this._events[evt];

  if (listeners.fn) {
    if (
      listeners.fn === fn &&
      (!once || listeners.once) &&
      (!context || listeners.context === context)
    ) {
      clearEvent(this, evt);
    }
  } else {
    for (var i = 0, events = [], length = listeners.length; i < length; i++) {
      if (
        listeners[i].fn !== fn ||
        (once && !listeners[i].once) ||
        (context && listeners[i].context !== context)
      ) {
        events.push(listeners[i]);
      }
    }

    //
    // Reset the array, or remove it completely if we have no more listeners.
    //
    if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
    else clearEvent(this, evt);
  }

  return this;
};

/**
 * Remove all listeners, or those of the specified event.
 *
 * @param {(String|Symbol)} [event] The event name.
 * @returns {EventEmitter} `this`.
 * @public
 */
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

//
// Alias methods names because people roll like that.
//
EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
EventEmitter.prototype.addListener = EventEmitter.prototype.on;

//
// Expose the prefix.
//
EventEmitter.prefixed = prefix;

//
// Allow `EventEmitter` to be imported as module namespace.
//
EventEmitter.EventEmitter = EventEmitter;

//
// Expose the module.
//
if (true) {
  module.exports = EventEmitter;
}


/***/ }),

/***/ 740:
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Shuttle = void 0;
const eventemitter3_1 = __webpack_require__(646);
const products_js_1 = __webpack_require__(593);
const lib_js_1 = __webpack_require__(74);
class Shuttle extends eventemitter3_1.EventEmitter {
    /** Vendor ids for the Shuttle devices */
    static get vendorIds() {
        return products_js_1.VENDOR_IDS;
    }
    constructor(_device, _deviceInfo, _devicePath) {
        super();
        this._device = _device;
        this._deviceInfo = _deviceInfo;
        this._devicePath = _devicePath;
        this._buttonStates = new Map();
        this._shuttleState = 0;
        this._jogState = 0;
        this._initialized = false;
        this._disconnected = false;
        this.product = this._setupDevice(_deviceInfo);
    }
    _setupDevice(deviceInfo) {
        const findProduct = () => {
            for (const product of Object.values(products_js_1.PRODUCTS)) {
                if (product.vendorId === deviceInfo.vendorId &&
                    product.productId === deviceInfo.productId &&
                    (deviceInfo.interface === null || product.interface === deviceInfo.interface)) {
                    return {
                        product,
                        vendorId: deviceInfo.vendorId,
                        productId: deviceInfo.productId,
                        interface: product.interface,
                    };
                }
            }
            // else:
            throw new Error(`Unknown/Unsupported Shuttle device: "${deviceInfo.product}" (vendorId: "${deviceInfo.vendorId}", productId: "${deviceInfo.productId}", interface: "${deviceInfo.interface}").\nPlease report this as an issue on our github page!`);
        };
        const found = findProduct();
        for (let i = 0; i < found.product.buttonBits.length; i++) {
            if (!this._buttonStates.has(i))
                this._buttonStates.set(i, false);
        }
        this._device.on('data', (data) => {
            const dataView = (0, lib_js_1.uint8ArrayToDataView)(data);
            const shuttle = dataView.getInt8(0);
            if (shuttle !== this._shuttleState) {
                this._shuttleState = shuttle;
                this.emit('shuttle', shuttle);
            }
            const jog = dataView.getUint8(1);
            if (jog !== this._jogState) {
                let delta = jog - this._jogState;
                if (this._jogState > 250 && jog < 5) {
                    delta += 256; // fix overflow
                }
                else if (this._jogState < 5 && jog > 250) {
                    delta -= 256; // fix underflow
                }
                this._jogState = jog;
                this.emit('jog', delta, jog);
            }
            const buttons = dataView.getUint16(3, true);
            for (let i = 0; i < found.product.buttonBits.length; i++) {
                const button = Boolean((0, lib_js_1.getBit)(buttons, found.product.buttonBits[i]));
                if (button !== this._buttonStates.get(i)) {
                    this._buttonStates.set(i, button);
                    if (button)
                        this.emit('down', i);
                    else
                        this.emit('up', i);
                }
            }
        });
        this._device.on('error', (err) => {
            if ((err + '').match(/could not read from/)) {
                // The device has been disconnected
                this._triggerHandleDeviceDisconnected();
            }
            else if ((err + '').match(/WebHID disconnected/)) {
                this._triggerHandleDeviceDisconnected();
            }
            else {
                this.emit('error', err);
            }
        });
        return {
            ...found.product,
            productId: found.productId,
            vendorId: found.vendorId,
        };
    }
    /** Initialize the device. This ensures that the essential information from the device about its state has been received. */
    async init() {
        // Nothing to do here, but keeping this as a placeholder for future use.
        this._initialized = true;
    }
    /** Closes the device. Subsequent commands will raise errors. */
    async close() {
        await this._handleDeviceDisconnected();
    }
    /** Various information about the device and its capabilities */
    get info() {
        this.ensureInitialized();
        return (0, lib_js_1.literal)({
            productModelId: this.product.productModelId,
            name: this.product.name,
            vendorId: this.product.vendorId,
            productId: this.product.productId,
            interface: this.product.interface,
        });
    }
    /**
     * Returns an object with current Button states
     */
    getButtons() {
        return new Map(this._buttonStates); // Make a copy
    }
    _triggerHandleDeviceDisconnected() {
        this._handleDeviceDisconnected().catch((error) => {
            this.emit('error', error);
        });
    }
    /** (Internal function) Called when there has been detected that the device has been disconnected */
    async _handleDeviceDisconnected() {
        if (!this._disconnected) {
            this._disconnected = true;
            await this._device.close();
            this.emit('disconnected');
        }
    }
    get hidDevice() {
        return this._device;
    }
    get deviceInfo() {
        return this._deviceInfo;
    }
    get devicePath() {
        return this._devicePath;
    }
    /** Check that the .init() function has run, throw otherwise */
    ensureInitialized() {
        if (!this._initialized)
            throw new Error('Shuttle.init() must be run first!');
    }
}
exports.Shuttle = Shuttle;
//# sourceMappingURL=Shuttle.js.map

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it uses a non-standard name for the exports (exports).
(() => {
var exports = __webpack_exports__;
var __webpack_unused_export__;

__webpack_unused_export__ = ({ value: true });
const shuttle_webhid_1 = __webpack_require__(253);
function appendLog(str) {
    const logElm = document.getElementById('log');
    if (logElm) {
        logElm.textContent = `${str}\n${logElm.textContent}`;
    }
}
let currentShuttle = null;
async function openDevice(device) {
    const shuttle = await (0, shuttle_webhid_1.setupShuttle)(device);
    currentShuttle = shuttle;
    appendLog(`Connected to "${shuttle.info.name}"`);
    shuttle.on('error', (error) => {
        appendLog(`Error: ${error}`);
    });
    shuttle.on('disconnected', () => {
        appendLog(`disconnected`);
    });
    shuttle.on('down', (keyIndex) => {
        appendLog(`Button ${keyIndex} down`);
    });
    shuttle.on('up', (keyIndex) => {
        appendLog(`Button ${keyIndex} up`);
    });
    shuttle.on('jog', (delta, value) => {
        appendLog(`jog ${delta} ${value}`);
    });
    shuttle.on('shuttle', (value) => {
        appendLog(`shuttle ${value}`);
    });
}
window.addEventListener('load', () => {
    appendLog('Page loaded');
    // Attempt to open a previously selected device:
    (0, shuttle_webhid_1.getOpenedDevices)()
        .then((devices) => {
        if (devices.length > 0) {
            appendLog(`"${devices[0].productName}" already granted in a previous session`);
            console.log(devices[0]);
            openDevice(devices[0]).catch(console.error);
        }
    })
        .catch(console.error);
});
const consentButton = document.getElementById('consent-button');
consentButton === null || consentButton === void 0 ? void 0 : consentButton.addEventListener('click', () => {
    if (currentShuttle) {
        appendLog('Closing device');
        currentShuttle
            .close()
            .then(() => appendLog('Closed'))
            .catch(console.error);
        currentShuttle = null;
    }
    // Prompt for a device
    appendLog('Asking user for permissions...');
    (0, shuttle_webhid_1.requestAccess)()
        .then((devices) => {
        if (devices.length === 0) {
            appendLog('No device was selected');
            return;
        }
        appendLog(`Access granted to "${devices[0].productName}"`);
        openDevice(devices[0]).catch(console.error);
    })
        .catch((error) => {
        appendLog(`No device access granted: ${error}`);
    });
});
const closeButton = document.getElementById('close-button');
closeButton === null || closeButton === void 0 ? void 0 : closeButton.addEventListener('click', () => {
    if (currentShuttle) {
        appendLog('Closing device');
        currentShuttle
            .close()
            .then(() => appendLog('Closed'))
            .catch(console.error);
        currentShuttle = null;
    }
});

})();

/******/ })()
;
//# sourceMappingURL=main.map