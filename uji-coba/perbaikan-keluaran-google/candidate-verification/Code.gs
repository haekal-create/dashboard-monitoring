/* noble-hashes 2.4.0 — pinned MIT source.
The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.*/
const APN_NOBLE_ = (()=>{const mods=Object.create(null);const require=n=>{if(!Object.hasOwn(mods,n))throw Error("UNBUNDLED_MODULE");return mods[n];};
(function(exports,require){
"use strict";
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
Object.defineProperty(exports, "__esModule", { value: true });
exports.oidNist = exports.validateObject = exports.swap32IfBE = exports.swap8IfBE = exports.isLE = void 0;
exports.isBytes = isBytes;
exports.anumber = anumber;
exports.abool = abool;
exports.abytes = abytes;
exports.copyBytes = copyBytes;
exports.ahash = ahash;
exports.aexists = aexists;
exports.aoutput = aoutput;
exports.u8 = u8;
exports.u32 = u32;
exports.clean = clean;
exports.createView = createView;
exports.rotr = rotr;
exports.rotl = rotl;
exports.byteSwap = byteSwap;
exports.byteSwap32 = byteSwap32;
exports.bytesToHex = bytesToHex;
exports.hexToBytes = hexToBytes;
exports.nextTick = nextTick;
exports.asyncLoop = asyncLoop;
exports.utf8ToBytes = utf8ToBytes;
exports.kdfInputToBytes = kdfInputToBytes;
exports.concatBytes = concatBytes;
exports.checkOpts = checkOpts;
exports.createHasher = createHasher;
exports.randomBytes = randomBytes;
function isBytes(a) {
    return (a instanceof Uint8Array ||
        (ArrayBuffer.isView(a) &&
            a.constructor.name === 'Uint8Array' &&
            'BYTES_PER_ELEMENT' in a &&
            a.BYTES_PER_ELEMENT === 1));
}
const atitle = (title) => (title ? `"${title}" ` : '');
function anumber(n, title = '') {
    if (typeof n !== 'number')
        throw new TypeError(atitle(title) + 'expected number, got ' + typeof n);
    if (!Number.isSafeInteger(n) || n < 0)
        throw new RangeError(atitle(title) + 'expected integer >= 0, got ' + n);
    return n;
}
function abool(value, title = '') {
    if (typeof value !== 'boolean')
        throw new TypeError(atitle(title) + 'expected boolean, got type=' + typeof value);
    return value;
}
function abytes(value, length, title = '') {
    if (isBytes(value) && (length === undefined || value.length === length))
        return value;
    if (length !== undefined)
        anumber(length, 'length');
    const bytes = isBytes(value);
    const ofLen = length !== undefined ? ` of length ${length}` : '';
    const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
    const message = atitle(title) + 'expected Uint8Array' + ofLen + ', got ' + got;
    if (!bytes)
        throw new TypeError(message);
    throw new RangeError(message);
}
function copyBytes(bytes) {
    return Uint8Array.from(abytes(bytes));
}
function ahash(h) {
    if (typeof h !== 'function' || typeof h.create !== 'function')
        throw new TypeError('expected hash wrapped by utils.createHasher');
    anumber(h.outputLen);
    anumber(h.blockLen);
    if (h.outputLen < 1 || h.blockLen < 1)
        throw new Error('hash blockLen / outputLen must be >= 1');
}
const aobject = (value, label) => {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        throw new TypeError((label === 'object' ? '' : `"${label}" `) + 'expected object, got type=' + typeof value);
};
const aopts = (value, label) => {
    aobject(value, label);
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null)
        throw new TypeError(`"${label}" expected plain object`);
    if (Object.hasOwn(value, '__proto__'))
        throw new TypeError(`"${label}.__proto__" is not allowed`);
};
function aexists(instance, checkFinished = true) {
    if (instance.destroyed)
        throw new Error('hash was destroyed');
    if (checkFinished && instance.finished)
        throw new Error('digest() was already called');
}
function aoutput(out, instance) {
    abytes(out, undefined, 'output');
    const min = instance.outputLen;
    if (!(out.length >= min)) {
        throw new RangeError('"output" expected length >= ' + min);
    }
}
function u8(arr) {
    return new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
}
function u32(arr) {
    return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
function clean(...arrays) {
    for (let i = 0; i < arrays.length; i++) {
        arrays[i].fill(0);
    }
}
function createView(arr) {
    return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
    return (word << (32 - shift)) | (word >>> shift);
}
function rotl(word, shift) {
    return (word << shift) | ((word >>> (32 - shift)) >>> 0);
}
exports.isLE = (() => new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44)();
function byteSwap(word) {
    return (((word << 24) & 0xff000000) |
        ((word << 8) & 0xff0000) |
        ((word >>> 8) & 0xff00) |
        ((word >>> 24) & 0xff));
}
exports.swap8IfBE = exports.isLE
    ? (n) => n
    : (n) => byteSwap(n) >>> 0;
function byteSwap32(arr) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = byteSwap(arr[i]);
    }
    return arr;
}
exports.swap32IfBE = exports.isLE
    ? (u) => u
    : byteSwap32;
const hasHexBuiltin = (() => typeof Uint8Array.from([]).toHex === 'function' && typeof Uint8Array.fromHex === 'function')();
const hexes = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, '0'));
function bytesToHex(bytes) {
    abytes(bytes);
    if (hasHexBuiltin)
        return bytes.toHex();
    let hex = '';
    for (let i = 0; i < bytes.length; i++) {
        hex += hexes[bytes[i]];
    }
    return hex;
}
function asciiToBase16(ch) {
    return ch >= 48 && ch <= 57 ? ch - 48
        : ch >= 65 && ch <= 70 ? ch - (65 - 10)
            : ch >= 97 && ch <= 102 ? ch - (97 - 10)
                : undefined;
}
function hexToBytes(hex) {
    if (typeof hex !== 'string')
        throw new TypeError('hex string expected, got ' + typeof hex);
    if (hasHexBuiltin) {
        try {
            return Uint8Array.fromHex(hex);
        }
        catch (error) {
            if (error instanceof SyntaxError)
                throw new RangeError(error.message);
            throw error;
        }
    }
    const hl = hex.length;
    const al = hl / 2;
    if (hl % 2)
        throw new RangeError('hex string expected, got unpadded hex of length ' + hl);
    const array = new Uint8Array(al);
    for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
        const n1 = asciiToBase16(hex.charCodeAt(hi));
        const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
        if (n1 === undefined || n2 === undefined) {
            const char = hex[hi] + hex[hi + 1];
            throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
        }
        array[ai] = n1 * 16 + n2;
    }
    return array;
}
function nextTick(onReject) {
    const host = globalThis;
    if (typeof host.scheduler?.yield === 'function') {
        const promise = host.scheduler.yield();
        if (onReject)
            promise.catch(onReject);
        return promise;
    }
    return new Promise((resolve) => host.setTimeout(resolve, 0));
}
async function asyncLoop(iters, tick, cb, onReject) {
    anumber(iters, 'iters');
    anumber(tick, 'tick');
    if (typeof cb !== 'function')
        throw new TypeError('callback must be a function');
    let ts = Date.now();
    for (let i = 0; i < iters; i++) {
        cb(i);
        const diff = Date.now() - ts;
        if (diff >= 0 && diff < tick)
            continue;
        await nextTick(onReject);
        ts = Date.now();
    }
}
function utf8ToBytes(str) {
    if (typeof str !== 'string')
        throw new TypeError('string expected');
    const encoded = new TextEncoder().encode(str);
    try {
        return new Uint8Array(encoded);
    }
    finally {
        clean(encoded);
    }
}
function kdfInputToBytes(data, errorTitle = '') {
    if (typeof data === 'string')
        return utf8ToBytes(data);
    return abytes(data, undefined, errorTitle);
}
function concatBytes(...arrays) {
    let sum = 0;
    for (let i = 0; i < arrays.length; i++) {
        const a = arrays[i];
        abytes(a);
        sum += a.length;
    }
    const res = new Uint8Array(sum);
    for (let i = 0, pad = 0; i < arrays.length; i++) {
        const a = arrays[i];
        res.set(a, pad);
        pad += a.length;
    }
    return res;
}
const validateObject = (object, fields = {}, optFields = {}, title = 'object') => {
    aobject(object, title);
    aobject(fields, 'fields');
    aobject(optFields, 'optFields');
    function checkField(fieldName, expectedType, isOpt) {
        const label = title === 'object' ? `param "${String(fieldName)}"` : `"${title}.${String(fieldName)}"`;
        const val = object[fieldName];
        if (!Object.hasOwn(object, fieldName) &&
            (isOpt ? val !== undefined : expectedType !== 'function')) {
            throw new TypeError(`${label} is invalid: expected own property`);
        }
        if (isOpt && val === undefined)
            return;
        const current = typeof val;
        if (current !== expectedType || val === null)
            throw new TypeError(`${label} is invalid: expected ${expectedType}, got ${current}`);
    }
    const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
    iter(fields, false);
    iter(optFields, true);
};
exports.validateObject = validateObject;
function checkOpts(defaults, opts, title = 'opts') {
    aopts(defaults, 'defaults');
    if (opts !== undefined)
        aopts(opts, title);
    const merged = Object.assign(Object.create(null), defaults, opts);
    return merged;
}
function createHasher(hashCons, info = {}) {
    if (typeof hashCons !== 'function')
        throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
    info = checkOpts({}, info, 'info');
    const hashC = (msg, opts) => hashCons(opts)
        .update(msg)
        .digest();
    const tmp = hashCons(undefined);
    hashC.outputLen = tmp.outputLen;
    hashC.blockLen = tmp.blockLen;
    hashC.canXOF = tmp.canXOF;
    hashC.create = (opts) => hashCons(opts);
    Object.assign(hashC, info);
    return Object.freeze(hashC);
}
function randomBytes(bytesLength = 32) {
    anumber(bytesLength, 'bytesLength');
    const cr = typeof globalThis === 'object' ? globalThis.crypto : null;
    if (typeof cr?.getRandomValues !== 'function')
        throw new Error('crypto.getRandomValues must be defined');
    if (bytesLength > 65536)
        throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
    return cr.getRandomValues(new Uint8Array(bytesLength));
}
const oidNist = (suffix) => ({
    oid: Uint8Array.from([0x06, 0x09, 0x60, 0x86, 0x48, 0x01, 0x65, 0x03, 0x04, 0x02, suffix]),
});
exports.oidNist = oidNist;

})(mods["./utils.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toBig = exports.shrSL = exports.shrSH = exports.rotrSL = exports.rotrSH = exports.rotrBL = exports.rotrBH = exports.rotr32L = exports.rotr32H = exports.fromNumL = exports.fromNumH = exports.add5L = exports.add5H = exports.add4L = exports.add4H = exports.add3L = exports.add3H = void 0;
exports.add = add;
exports.fromBig = fromBig;
exports.setU64FromNum = setU64FromNum;
exports.split = split;
const U32_MASK64 = (() => BigInt(2 ** 32 - 1))();
const _32n = BigInt(32);
function fromBig(n, le = false) {
    if (le)
        return { h: Number(n & U32_MASK64), l: Number((n >> _32n) & U32_MASK64) };
    return { h: Number((n >> _32n) & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
}
function split(lst, le = false) {
    const len = lst.length;
    let Ah = new Uint32Array(len);
    let Al = new Uint32Array(len);
    for (let i = 0; i < len; i++) {
        const { h, l } = fromBig(lst[i], le);
        [Ah[i], Al[i]] = [h, l];
    }
    return [Ah, Al];
}
const toBig = (h, l) => (BigInt(h >>> 0) << _32n) | BigInt(l >>> 0);
exports.toBig = toBig;
const fromNumH = (n) => (n / 2 ** 32) | 0;
exports.fromNumH = fromNumH;
const fromNumL = (n) => n >>> 0;
exports.fromNumL = fromNumL;
function setU64FromNum(view, byteOffset, n, isLE) {
    const h = fromNumH(n);
    const l = fromNumL(n);
    view.setUint32(byteOffset, isLE ? l : h, isLE);
    view.setUint32(byteOffset + 4, isLE ? h : l, isLE);
}
const shrSH = (h, _l, s) => h >>> s;
exports.shrSH = shrSH;
const shrSL = (h, l, s) => (h << (32 - s)) | (l >>> s);
exports.shrSL = shrSL;
const rotrSH = (h, l, s) => (h >>> s) | (l << (32 - s));
exports.rotrSH = rotrSH;
const rotrSL = (h, l, s) => (h << (32 - s)) | (l >>> s);
exports.rotrSL = rotrSL;
const rotrBH = (h, l, s) => (h << (64 - s)) | (l >>> (s - 32));
exports.rotrBH = rotrBH;
const rotrBL = (h, l, s) => (h >>> (s - 32)) | (l << (64 - s));
exports.rotrBL = rotrBL;
const rotr32H = (_h, l) => l;
exports.rotr32H = rotr32H;
const rotr32L = (h, _l) => h;
exports.rotr32L = rotr32L;
function add(Ah, Al, Bh, Bl) {
    const l = (Al >>> 0) + (Bl >>> 0);
    return { h: (Ah + Bh + ((l / 2 ** 32) | 0)) | 0, l: l | 0 };
}
const add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
exports.add3L = add3L;
const add3H = (low, Ah, Bh, Ch) => (Ah + Bh + Ch + ((low / 2 ** 32) | 0)) | 0;
exports.add3H = add3H;
const add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
exports.add4L = add4L;
const add4H = (low, Ah, Bh, Ch, Dh) => (Ah + Bh + Ch + Dh + ((low / 2 ** 32) | 0)) | 0;
exports.add4H = add4H;
const add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
exports.add5L = add5L;
const add5H = (low, Ah, Bh, Ch, Dh, Eh) => (Ah + Bh + Ch + Dh + Eh + ((low / 2 ** 32) | 0)) | 0;
exports.add5H = add5H;

})(mods["./_u64.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SHA512_IV = exports.SHA384_IV = exports.SHA224_IV = exports.SHA256_IV = exports.HashMD = void 0;
exports.Chi = Chi;
exports.Maj = Maj;
const _u64_ts_1 = require("./_u64.ts");
const utils_ts_1 = require("./utils.ts");
function Chi(a, b, c) {
    return (a & b) ^ (~a & c);
}
function Maj(a, b, c) {
    return (a & b) ^ (a & c) ^ (b & c);
}
class HashMD {
    constructor(blockLen, outputLen, padOffset, isLE) {
        this.canXOF = false;
        this.finished = false;
        this.length = 0;
        this.pos = 0;
        this.destroyed = false;
        this.blockLen = blockLen;
        this.outputLen = outputLen;
        this.padOffset = padOffset;
        this.isLE = isLE;
        this.buffer = new Uint8Array(blockLen);
        this.view = (0, utils_ts_1.createView)(this.buffer);
    }
    update(data) {
        (0, utils_ts_1.aexists)(this);
        (0, utils_ts_1.abytes)(data);
        const { view, buffer, blockLen } = this;
        const len = data.length;
        let processed = false;
        for (let pos = 0; pos < len;) {
            const take = Math.min(blockLen - this.pos, len - pos);
            if (take === blockLen) {
                const dataView = (0, utils_ts_1.createView)(data);
                for (; blockLen <= len - pos; pos += blockLen)
                    this.process(dataView, pos);
                processed = true;
                continue;
            }
            buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
            this.pos += take;
            pos += take;
            if (this.pos === blockLen) {
                this.process(view, 0);
                this.pos = 0;
                processed = true;
            }
        }
        this.length += data.length;
        if (processed)
            this.roundClean();
        return this;
    }
    digestInto(out) {
        (0, utils_ts_1.aexists)(this);
        (0, utils_ts_1.aoutput)(out, this);
        this.finished = true;
        const { buffer, view, blockLen, isLE } = this;
        let { pos } = this;
        buffer[pos++] = 0b10000000;
        buffer.fill(0, pos);
        if (this.padOffset > blockLen - pos) {
            this.process(view, 0);
            buffer.fill(0);
        }
        (0, _u64_ts_1.setU64FromNum)(view, blockLen - 8, this.length * 8, isLE);
        this.process(view, 0);
        this.roundClean();
        const oview = out === buffer ? view : (0, utils_ts_1.createView)(out);
        const len = this.outputLen;
        const outLen = len / 4;
        const state = this.get();
        if (len % 4 || outLen > state.length)
            throw new Error('invalid outputLen');
        for (let i = 0; i < outLen; i++)
            oview.setUint32(4 * i, state[i], isLE);
    }
    digest() {
        const { buffer, outputLen } = this;
        this.digestInto(buffer);
        const res = buffer.slice(0, outputLen);
        this.destroy();
        return res;
    }
    _cloneIntoMeta(to) {
        const { buffer, length, finished, destroyed, pos } = this;
        to.destroyed = destroyed;
        to.finished = finished;
        to.length = length;
        to.pos = pos;
        if (pos)
            to.buffer.set(buffer);
        return to;
    }
    clone() {
        return this._cloneInto();
    }
}
exports.HashMD = HashMD;
exports.SHA256_IV = Uint32Array.from([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
]);
exports.SHA224_IV = Uint32Array.from([
    0xc1059ed8, 0x367cd507, 0x3070dd17, 0xf70e5939, 0xffc00b31, 0x68581511, 0x64f98fa7, 0xbefa4fa4,
]);
exports.SHA384_IV = Uint32Array.from([
    0xcbbb9d5d, 0xc1059ed8, 0x629a292a, 0x367cd507, 0x9159015a, 0x3070dd17, 0x152fecd8, 0xf70e5939,
    0x67332667, 0xffc00b31, 0x8eb44a87, 0x68581511, 0xdb0c2e0d, 0x64f98fa7, 0x47b5481d, 0xbefa4fa4,
]);
exports.SHA512_IV = Uint32Array.from([
    0x6a09e667, 0xf3bcc908, 0xbb67ae85, 0x84caa73b, 0x3c6ef372, 0xfe94f82b, 0xa54ff53a, 0x5f1d36f1,
    0x510e527f, 0xade682d1, 0x9b05688c, 0x2b3e6c1f, 0x1f83d9ab, 0xfb41bd6b, 0x5be0cd19, 0x137e2179,
]);

})(mods["./_md.ts"]={},require);
(function(exports,require){
"use strict";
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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.sha512_224 = exports.sha512_256 = exports.sha384 = exports.sha512 = exports.sha224 = exports.sha256 = exports._SHA512_256 = exports._SHA512_224 = exports._SHA384 = exports._SHA512 = exports._SHA224 = exports._SHA256 = void 0;
const _md_ts_1 = require("./_md.ts");
const u64 = __importStar(require("./_u64.ts"));
const utils_ts_1 = require("./utils.ts");
const SHA256_K = Uint32Array.from([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);
const SHA256_W = new Uint32Array(64);
class SHA2_32B extends _md_ts_1.HashMD {
    constructor(outputLen, IV) {
        super(64, outputLen, 8, false);
        this.A = 0;
        this.B = 0;
        this.C = 0;
        this.D = 0;
        this.E = 0;
        this.F = 0;
        this.G = 0;
        this.H = 0;
        this.A = IV[0] | 0;
        this.B = IV[1] | 0;
        this.C = IV[2] | 0;
        this.D = IV[3] | 0;
        this.E = IV[4] | 0;
        this.F = IV[5] | 0;
        this.G = IV[6] | 0;
        this.H = IV[7] | 0;
    }
    get() {
        const { A, B, C, D, E, F, G, H } = this;
        return [A, B, C, D, E, F, G, H];
    }
    set(A, B, C, D, E, F, G, H) {
        this.A = A | 0;
        this.B = B | 0;
        this.C = C | 0;
        this.D = D | 0;
        this.E = E | 0;
        this.F = F | 0;
        this.G = G | 0;
        this.H = H | 0;
    }
    _cloneInto(to) {
        (to || (to = new this.constructor())).set(...this.get());
        return this._cloneIntoMeta(to);
    }
    process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4)
            SHA256_W[i] = view.getUint32(offset, false);
        for (let i = 16; i < 64; i++) {
            const W15 = SHA256_W[i - 15];
            const W2 = SHA256_W[i - 2];
            const s0 = (0, utils_ts_1.rotr)(W15, 7) ^ (0, utils_ts_1.rotr)(W15, 18) ^ (W15 >>> 3);
            const s1 = (0, utils_ts_1.rotr)(W2, 17) ^ (0, utils_ts_1.rotr)(W2, 19) ^ (W2 >>> 10);
            SHA256_W[i] = (s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16]) | 0;
        }
        let { A, B, C, D, E, F, G, H } = this;
        for (let i = 0; i < 64; i++) {
            const sigma1 = (0, utils_ts_1.rotr)(E, 6) ^ (0, utils_ts_1.rotr)(E, 11) ^ (0, utils_ts_1.rotr)(E, 25);
            const T1 = (H + sigma1 + (0, _md_ts_1.Chi)(E, F, G) + SHA256_K[i] + SHA256_W[i]) | 0;
            const sigma0 = (0, utils_ts_1.rotr)(A, 2) ^ (0, utils_ts_1.rotr)(A, 13) ^ (0, utils_ts_1.rotr)(A, 22);
            const T2 = (sigma0 + (0, _md_ts_1.Maj)(A, B, C)) | 0;
            H = G;
            G = F;
            F = E;
            E = (D + T1) | 0;
            D = C;
            C = B;
            B = A;
            A = (T1 + T2) | 0;
        }
        A = (A + this.A) | 0;
        B = (B + this.B) | 0;
        C = (C + this.C) | 0;
        D = (D + this.D) | 0;
        E = (E + this.E) | 0;
        F = (F + this.F) | 0;
        G = (G + this.G) | 0;
        H = (H + this.H) | 0;
        this.set(A, B, C, D, E, F, G, H);
    }
    roundClean() {
        (0, utils_ts_1.clean)(SHA256_W);
    }
    destroy() {
        this.destroyed = true;
        this.set(0, 0, 0, 0, 0, 0, 0, 0);
        (0, utils_ts_1.clean)(this.buffer);
    }
}
class _SHA256 extends SHA2_32B {
    constructor() {
        super(32, _md_ts_1.SHA256_IV);
    }
}
exports._SHA256 = _SHA256;
class _SHA224 extends SHA2_32B {
    constructor() {
        super(28, _md_ts_1.SHA224_IV);
    }
}
exports._SHA224 = _SHA224;
const K512 = (() => u64.split([
    '0x428a2f98d728ae22', '0x7137449123ef65cd', '0xb5c0fbcfec4d3b2f', '0xe9b5dba58189dbbc',
    '0x3956c25bf348b538', '0x59f111f1b605d019', '0x923f82a4af194f9b', '0xab1c5ed5da6d8118',
    '0xd807aa98a3030242', '0x12835b0145706fbe', '0x243185be4ee4b28c', '0x550c7dc3d5ffb4e2',
    '0x72be5d74f27b896f', '0x80deb1fe3b1696b1', '0x9bdc06a725c71235', '0xc19bf174cf692694',
    '0xe49b69c19ef14ad2', '0xefbe4786384f25e3', '0x0fc19dc68b8cd5b5', '0x240ca1cc77ac9c65',
    '0x2de92c6f592b0275', '0x4a7484aa6ea6e483', '0x5cb0a9dcbd41fbd4', '0x76f988da831153b5',
    '0x983e5152ee66dfab', '0xa831c66d2db43210', '0xb00327c898fb213f', '0xbf597fc7beef0ee4',
    '0xc6e00bf33da88fc2', '0xd5a79147930aa725', '0x06ca6351e003826f', '0x142929670a0e6e70',
    '0x27b70a8546d22ffc', '0x2e1b21385c26c926', '0x4d2c6dfc5ac42aed', '0x53380d139d95b3df',
    '0x650a73548baf63de', '0x766a0abb3c77b2a8', '0x81c2c92e47edaee6', '0x92722c851482353b',
    '0xa2bfe8a14cf10364', '0xa81a664bbc423001', '0xc24b8b70d0f89791', '0xc76c51a30654be30',
    '0xd192e819d6ef5218', '0xd69906245565a910', '0xf40e35855771202a', '0x106aa07032bbd1b8',
    '0x19a4c116b8d2d0c8', '0x1e376c085141ab53', '0x2748774cdf8eeb99', '0x34b0bcb5e19b48a8',
    '0x391c0cb3c5c95a63', '0x4ed8aa4ae3418acb', '0x5b9cca4f7763e373', '0x682e6ff3d6b2b8a3',
    '0x748f82ee5defb2fc', '0x78a5636f43172f60', '0x84c87814a1f0ab72', '0x8cc702081a6439ec',
    '0x90befffa23631e28', '0xa4506cebde82bde9', '0xbef9a3f7b2c67915', '0xc67178f2e372532b',
    '0xca273eceea26619c', '0xd186b8c721c0c207', '0xeada7dd6cde0eb1e', '0xf57d4f7fee6ed178',
    '0x06f067aa72176fba', '0x0a637dc5a2c898a6', '0x113f9804bef90dae', '0x1b710b35131c471b',
    '0x28db77f523047d84', '0x32caab7b40c72493', '0x3c9ebe0a15c9bebc', '0x431d67c49c100d4c',
    '0x4cc5d4becb3e42b6', '0x597f299cfc657e2a', '0x5fcb6fab3ad6faec', '0x6c44198c4a475817'
].map(n => BigInt(n))))();
const SHA512_Kh = (() => K512[0])();
const SHA512_Kl = (() => K512[1])();
const SHA512_W_H = new Uint32Array(80);
const SHA512_W_L = new Uint32Array(80);
class SHA2_64B extends _md_ts_1.HashMD {
    constructor(outputLen, IV) {
        super(128, outputLen, 16, false);
        this.Ah = 0;
        this.Al = 0;
        this.Bh = 0;
        this.Bl = 0;
        this.Ch = 0;
        this.Cl = 0;
        this.Dh = 0;
        this.Dl = 0;
        this.Eh = 0;
        this.El = 0;
        this.Fh = 0;
        this.Fl = 0;
        this.Gh = 0;
        this.Gl = 0;
        this.Hh = 0;
        this.Hl = 0;
        this.Ah = IV[0] | 0;
        this.Al = IV[1] | 0;
        this.Bh = IV[2] | 0;
        this.Bl = IV[3] | 0;
        this.Ch = IV[4] | 0;
        this.Cl = IV[5] | 0;
        this.Dh = IV[6] | 0;
        this.Dl = IV[7] | 0;
        this.Eh = IV[8] | 0;
        this.El = IV[9] | 0;
        this.Fh = IV[10] | 0;
        this.Fl = IV[11] | 0;
        this.Gh = IV[12] | 0;
        this.Gl = IV[13] | 0;
        this.Hh = IV[14] | 0;
        this.Hl = IV[15] | 0;
    }
    get() {
        const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
        return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
    }
    set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
        this.Ah = Ah | 0;
        this.Al = Al | 0;
        this.Bh = Bh | 0;
        this.Bl = Bl | 0;
        this.Ch = Ch | 0;
        this.Cl = Cl | 0;
        this.Dh = Dh | 0;
        this.Dl = Dl | 0;
        this.Eh = Eh | 0;
        this.El = El | 0;
        this.Fh = Fh | 0;
        this.Fl = Fl | 0;
        this.Gh = Gh | 0;
        this.Gl = Gl | 0;
        this.Hh = Hh | 0;
        this.Hl = Hl | 0;
    }
    _cloneInto(to) {
        (to || (to = new this.constructor())).set(...this.get());
        return this._cloneIntoMeta(to);
    }
    process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4) {
            SHA512_W_H[i] = view.getUint32(offset);
            SHA512_W_L[i] = view.getUint32((offset += 4));
        }
        for (let i = 16; i < 80; i++) {
            const W15h = SHA512_W_H[i - 15] | 0;
            const W15l = SHA512_W_L[i - 15] | 0;
            const s0h = u64.rotrSH(W15h, W15l, 1) ^ u64.rotrSH(W15h, W15l, 8) ^ u64.shrSH(W15h, W15l, 7);
            const s0l = u64.rotrSL(W15h, W15l, 1) ^ u64.rotrSL(W15h, W15l, 8) ^ u64.shrSL(W15h, W15l, 7);
            const W2h = SHA512_W_H[i - 2] | 0;
            const W2l = SHA512_W_L[i - 2] | 0;
            const s1h = u64.rotrSH(W2h, W2l, 19) ^ u64.rotrBH(W2h, W2l, 61) ^ u64.shrSH(W2h, W2l, 6);
            const s1l = u64.rotrSL(W2h, W2l, 19) ^ u64.rotrBL(W2h, W2l, 61) ^ u64.shrSL(W2h, W2l, 6);
            const SUMl = u64.add4L(s0l, s1l, SHA512_W_L[i - 7], SHA512_W_L[i - 16]);
            const SUMh = u64.add4H(SUMl, s0h, s1h, SHA512_W_H[i - 7], SHA512_W_H[i - 16]);
            SHA512_W_H[i] = SUMh | 0;
            SHA512_W_L[i] = SUMl | 0;
        }
        let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
        for (let i = 0; i < 80; i++) {
            const sigma1h = u64.rotrSH(Eh, El, 14) ^ u64.rotrSH(Eh, El, 18) ^ u64.rotrBH(Eh, El, 41);
            const sigma1l = u64.rotrSL(Eh, El, 14) ^ u64.rotrSL(Eh, El, 18) ^ u64.rotrBL(Eh, El, 41);
            const CHIh = (Eh & Fh) ^ (~Eh & Gh);
            const CHIl = (El & Fl) ^ (~El & Gl);
            const T1ll = u64.add5L(Hl, sigma1l, CHIl, SHA512_Kl[i], SHA512_W_L[i]);
            const T1h = u64.add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i], SHA512_W_H[i]);
            const T1l = T1ll | 0;
            const sigma0h = u64.rotrSH(Ah, Al, 28) ^ u64.rotrBH(Ah, Al, 34) ^ u64.rotrBH(Ah, Al, 39);
            const sigma0l = u64.rotrSL(Ah, Al, 28) ^ u64.rotrBL(Ah, Al, 34) ^ u64.rotrBL(Ah, Al, 39);
            const MAJh = (Ah & Bh) ^ (Ah & Ch) ^ (Bh & Ch);
            const MAJl = (Al & Bl) ^ (Al & Cl) ^ (Bl & Cl);
            Hh = Gh | 0;
            Hl = Gl | 0;
            Gh = Fh | 0;
            Gl = Fl | 0;
            Fh = Eh | 0;
            Fl = El | 0;
            ({ h: Eh, l: El } = u64.add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
            Dh = Ch | 0;
            Dl = Cl | 0;
            Ch = Bh | 0;
            Cl = Bl | 0;
            Bh = Ah | 0;
            Bl = Al | 0;
            const All = u64.add3L(T1l, sigma0l, MAJl);
            Ah = u64.add3H(All, T1h, sigma0h, MAJh);
            Al = All | 0;
        }
        ({ h: Ah, l: Al } = u64.add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
        ({ h: Bh, l: Bl } = u64.add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
        ({ h: Ch, l: Cl } = u64.add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
        ({ h: Dh, l: Dl } = u64.add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
        ({ h: Eh, l: El } = u64.add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
        ({ h: Fh, l: Fl } = u64.add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
        ({ h: Gh, l: Gl } = u64.add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
        ({ h: Hh, l: Hl } = u64.add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
        this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
    }
    roundClean() {
        (0, utils_ts_1.clean)(SHA512_W_H, SHA512_W_L);
    }
    destroy() {
        this.destroyed = true;
        (0, utils_ts_1.clean)(this.buffer);
        this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    }
}
class _SHA512 extends SHA2_64B {
    constructor() {
        super(64, _md_ts_1.SHA512_IV);
    }
}
exports._SHA512 = _SHA512;
class _SHA384 extends SHA2_64B {
    constructor() {
        super(48, _md_ts_1.SHA384_IV);
    }
}
exports._SHA384 = _SHA384;
const T224_IV = Uint32Array.from([
    0x8c3d37c8, 0x19544da2, 0x73e19966, 0x89dcd4d6, 0x1dfab7ae, 0x32ff9c82, 0x679dd514, 0x582f9fcf,
    0x0f6d2b69, 0x7bd44da8, 0x77e36f73, 0x04c48942, 0x3f9d85a8, 0x6a1d36c8, 0x1112e6ad, 0x91d692a1,
]);
const T256_IV = Uint32Array.from([
    0x22312194, 0xfc2bf72c, 0x9f555fa3, 0xc84c64c2, 0x2393b86b, 0x6f53b151, 0x96387719, 0x5940eabd,
    0x96283ee2, 0xa88effe3, 0xbe5e1e25, 0x53863992, 0x2b0199fc, 0x2c85b8aa, 0x0eb72ddc, 0x81c52ca2,
]);
class _SHA512_224 extends SHA2_64B {
    constructor() {
        super(28, T224_IV);
    }
}
exports._SHA512_224 = _SHA512_224;
class _SHA512_256 extends SHA2_64B {
    constructor() {
        super(32, T256_IV);
    }
}
exports._SHA512_256 = _SHA512_256;
exports.sha256 = (0, utils_ts_1.createHasher)(() => new _SHA256(), (0, utils_ts_1.oidNist)(0x01));
exports.sha224 = (0, utils_ts_1.createHasher)(() => new _SHA224(), (0, utils_ts_1.oidNist)(0x04));
exports.sha512 = (0, utils_ts_1.createHasher)(() => new _SHA512(), (0, utils_ts_1.oidNist)(0x03));
exports.sha384 = (0, utils_ts_1.createHasher)(() => new _SHA384(), (0, utils_ts_1.oidNist)(0x02));
exports.sha512_256 = (0, utils_ts_1.createHasher)(() => new _SHA512_256(), (0, utils_ts_1.oidNist)(0x06));
exports.sha512_224 = (0, utils_ts_1.createHasher)(() => new _SHA512_224(), (0, utils_ts_1.oidNist)(0x05));

})(mods["./sha2.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hmac = exports._HMAC = void 0;
const utils_ts_1 = require("./utils.ts");
class _HMAC {
    constructor(hash, key) {
        this.canXOF = false;
        this.finished = false;
        this.destroyed = false;
        (0, utils_ts_1.ahash)(hash);
        (0, utils_ts_1.abytes)(key, undefined, 'key');
        this.iHash = hash.create();
        if (typeof this.iHash.update !== 'function')
            throw new Error('expected Hash instance');
        this.blockLen = this.iHash.blockLen;
        this.outputLen = this.iHash.outputLen;
        const blockLen = this.blockLen;
        const pad = new Uint8Array(blockLen);
        pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
        for (let i = 0; i < pad.length; i++)
            pad[i] ^= 0x36;
        this.iHash.update(pad);
        this.oHash = hash.create();
        for (let i = 0; i < pad.length; i++)
            pad[i] ^= 0x36 ^ 0x5c;
        this.oHash.update(pad);
        (0, utils_ts_1.clean)(pad);
    }
    update(buf) {
        (0, utils_ts_1.aexists)(this);
        this.iHash.update(buf);
        return this;
    }
    digestInto(out) {
        (0, utils_ts_1.aexists)(this);
        (0, utils_ts_1.aoutput)(out, this);
        this.finished = true;
        const buf = out.subarray(0, this.outputLen);
        this.iHash.digestInto(buf);
        this.oHash.update(buf);
        this.oHash.digestInto(buf);
        this.destroy();
    }
    digest() {
        const out = new Uint8Array(this.oHash.outputLen);
        this.digestInto(out);
        return out;
    }
    _cloneInto(to) {
        to || (to = Object.create(Object.getPrototypeOf(this), {}));
        const { oHash, iHash, finished, destroyed, blockLen, outputLen, canXOF } = this;
        to = to;
        to.finished = finished;
        to.destroyed = destroyed;
        to.blockLen = blockLen;
        to.outputLen = outputLen;
        to.canXOF = canXOF;
        to.oHash = oHash._cloneInto(to.oHash);
        to.iHash = iHash._cloneInto(to.iHash);
        return to;
    }
    clone() {
        return this._cloneInto();
    }
    destroy() {
        this.destroyed = true;
        this.oHash.destroy();
        this.iHash.destroy();
    }
}
exports._HMAC = _HMAC;
exports.hmac = (() => {
    const hmac_ = ((hash, key, message) => new _HMAC(hash, key).update(message).digest());
    hmac_.create = (hash, key) => new _HMAC(hash, key);
    return hmac_;
})();

})(mods["./hmac.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pbkdf2 = pbkdf2;
exports.pbkdf2Async = pbkdf2Async;
const hmac_ts_1 = require("./hmac.ts");
const utils_ts_1 = require("./utils.ts");
function pbkdf2Init(hash, _password, _salt, _opts) {
    (0, utils_ts_1.ahash)(hash);
    const opts = (0, utils_ts_1.checkOpts)({ dkLen: 32, asyncTick: 10 }, _opts);
    const { c, dkLen, asyncTick } = opts;
    (0, utils_ts_1.anumber)(c, 'c');
    (0, utils_ts_1.anumber)(dkLen, 'dkLen');
    (0, utils_ts_1.anumber)(asyncTick, 'asyncTick');
    if (c < 1)
        throw new Error('"c" (iterations) must be >= 1');
    if (dkLen < 1)
        throw new Error('"dkLen" must be >= 1');
    if (dkLen > (2 ** 32 - 1) * hash.outputLen)
        throw new Error('derived key too long');
    const p = (0, utils_ts_1.kdfInputToBytes)(_password, 'password');
    try {
        const s = (0, utils_ts_1.kdfInputToBytes)(_salt, 'salt');
        try {
            const DK = new Uint8Array(dkLen);
            const { iHash, oHash, outputLen } = hmac_ts_1.hmac.create(hash, p);
            const u = new Uint8Array(outputLen);
            const eng = pbkdf2Engine(iHash, oHash, s, u);
            return { c, dkLen, asyncTick, DK, outputLen, eng };
        }
        finally {
            if (typeof _salt === 'string')
                (0, utils_ts_1.clean)(s);
        }
    }
    finally {
        if (typeof _password === 'string')
            (0, utils_ts_1.clean)(p);
    }
}
function pbkdf2Engine(iHash, oHash, salt, u) {
    const counter = new Uint8Array(4);
    const view = (0, utils_ts_1.createView)(counter);
    const salted = iHash._cloneInto().update(salt);
    const work = oHash._cloneInto();
    const iClone = iHash._cloneInto;
    const oClone = oHash._cloneInto;
    return {
        u1: (ti, Ti) => {
            view.setInt32(0, ti, false);
            salted._cloneInto(work).update(counter).digestInto(u);
            oHash._cloneInto(work).update(u).digestInto(u);
            Ti.set(u.subarray(0, Ti.length));
        },
        rounds: (c, Ti) => {
            for (let ui = 1; ui < c; ui++) {
                iClone.call(iHash, work).update(u).digestInto(u);
                oClone.call(oHash, work).update(u).digestInto(u);
                for (let i = 0; i < Ti.length; i++)
                    Ti[i] ^= u[i];
            }
        },
        output: (DK) => {
            iHash.destroy();
            oHash.destroy();
            salted.destroy();
            work.destroy();
            (0, utils_ts_1.clean)(u);
            return DK;
        },
    };
}
function pbkdf2(hash, password, salt, opts) {
    const { c, dkLen, DK, outputLen, eng } = pbkdf2Init(hash, password, salt, opts);
    for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += outputLen) {
        const Ti = DK.subarray(pos, pos + outputLen);
        eng.u1(ti, Ti);
        eng.rounds(c, Ti);
    }
    return eng.output(DK);
}
async function pbkdf2Async(hash, password, salt, opts) {
    const { c, dkLen, asyncTick, DK, outputLen, eng } = pbkdf2Init(hash, password, salt, opts);
    const abort = () => {
        eng.output(DK);
        (0, utils_ts_1.clean)(DK);
    };
    for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += outputLen) {
        const Ti = DK.subarray(pos, pos + outputLen);
        eng.u1(ti, Ti);
        await (0, utils_ts_1.asyncLoop)(c - 1, asyncTick, () => {
            eng.rounds(2, Ti);
        }, abort);
    }
    return eng.output(DK);
}

})(mods["./pbkdf2.ts"]={},require);
return Object.freeze({sha256:mods["./sha2.ts"].sha256,hmac:mods["./hmac.ts"].hmac,pbkdf2:mods["./pbkdf2.ts"].pbkdf2});})();
/** PRD v2.8. Helpers are private RPC names; no client-supplied sheet/range. */
const U_ = Object.freeze({
    fail(code, field) {
        const e = new Error(code);
        e.safeCode = code;
        if (field)
            e.field = field;
        throw e;
    },
    assert(v, code, field) {
        if (!v)
            this.fail(code, field);
    },
    object(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); },
    keys(v, allowed, required) {
        this.assert(this.object(v), 'INVALID_REQUEST');
        this.assert(Object.keys(v).every(k => allowed.includes(k)), 'INVALID_REQUEST');
        (required || allowed).forEach(k => this.assert(Object.hasOwn(v, k), 'INVALID_REQUEST', k));
    },
    text(v, max, field) { this.assert(typeof v === 'string' && v.trim().length > 0 && [...v].length <= max && !/[\u0000-\u001f\u007f]/.test(v), 'INVALID_FIELD', field); return v; },
    id(v) { return this.text(v, 100, 'id'); },
    canonical(v) {
        if (v === null || typeof v === 'string' || typeof v === 'boolean')
            return JSON.stringify(v);
        if (typeof v === 'number') {
            this.assert(Number.isFinite(v), 'INVALID_REQUEST');
            return JSON.stringify(v);
        }
        if (Array.isArray(v))
            return '[' + v.map(x => this.canonical(x)).join(',') + ']';
        this.assert(this.object(v), 'INVALID_REQUEST');
        return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + this.canonical(v[k])).join(',') + '}';
    },
    day(s) { this.assert(typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s), 'INVALID_DATE'); const ms = Date.parse(s + 'T00:00:00Z'); this.assert(Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === s, 'INVALID_DATE'); return ms / 86400000 + 25569; },
    date(n) { this.assert(Number.isInteger(n), 'INTEGRITY_ERROR'); return new Date((n - 25569) * 86400000).toISOString().slice(0, 10); },
    today(now) { return Math.floor((now + 7 * 3600000) / 86400000) + 25569; },
    serial(now) { return now / 86400000 + 25569 + 7 / 24; },
    integer(v) { this.assert(Number.isSafeInteger(v) && v >= 1, 'INVALID_VERSION'); return v; },
    color(v) { this.assert(typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v), 'INVALID_COLOR', 'color'); return v.toUpperCase(); },
    one(rows, key, value, optional) {
        const found = rows.filter(r => r[key] === value);
        this.assert(found.length <= 1, 'INTEGRITY_ERROR');
        if (!found.length && !optional)
            this.fail('NOT_FOUND');
        return found[0] || null;
    },
    unique(rows, keys) { const seen = new Set(); rows.forEach(r => { const k = this.canonical(keys.map(x => r[x])); this.assert(!seen.has(k), 'INTEGRITY_ERROR'); seen.add(k); }); },
    status(v) { this.assert(['Aktif', 'Nonaktif'].includes(v), 'INVALID_STATUS'); return v; },
    password(v, confirmation, contexts) {
        this.assert(typeof v === 'string' && [...v].length >= 8 && [...v].length <= 64 && !/[\uD800-\uDFFF]/u.test(v.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')), 'PASSWORD_POLICY', 'password');
        this.assert(v === confirmation, 'PASSWORD_CONFIRMATION', 'confirmation');
        const simple = v.toLowerCase(), folded = simple.replace(/[^a-z0-9]/g, '');
        const dictionary = ['password', 'password1', 'password123', '12345678', '123456789', '1234567890', 'qwertyui', 'qwerty123', 'admin123', 'admin1234', 'administrator', 'iloveyou', 'welcome1', 'letmein1', 'agrinas', 'agrinaspalma', 'apn12345', '1223334444'];
        this.assert(!dictionary.includes(simple) && !/^(.)\1+$/u.test(v) && !/^(0123456789|1234567890|9876543210|qwertyuiop|abcdefghij)/.test(simple), 'PASSWORD_WEAK', 'password');
        (contexts || []).filter(x => typeof x === 'string' && x.length >= 4).forEach(x => this.assert(folded !== x.toLowerCase().replace(/[^a-z0-9]/g, ''), 'PASSWORD_WEAK', 'password'));
        return v;
    }
});

/** Exact DT-1 schema; no column additions to reports or relations. */
const Schema_ = (() => {
    const m = 'VERSION|CREATED_AT|CREATED_BY|UPDATED_AT|UPDATED_BY';
    const defs = [
        ['DATA_MONITORING_ALAT_BERAT', 'RECORD ID|NO|TANGGAL|NAMA KEBUN|RINCIAN|JENIS ALAT|TYPE UNIT|TAHUN PEROLEHAN|NO. MESIN|NO. RANGKA|KONDISI|NILAI METER (KM/HM/JAM)|LITER|FAKTOR KONSUMSI BBM|SATUAN|OPERASI/TIDAK OPERASI|OPERATOR INTI|PEMBANTU OPERATOR|SIO/SIM|URAIAN PEKERJAAN|KETERANGAN RUSAK|URAIAN KEGIATAN UNIT|KODE KEBUN|KODE REGIONAL|KODE CRO|STATUS PENGINPUT ALAT BERAT|AKTOR INPUT|TIMESTAMP INPUT|TIMESTAMP UPDATE'],
        ['RELASI_LAPORAN_ASET', 'RECORD_ID|ID_MASTER_ALAT'], ['META_LAPORAN', 'RECORD_ID|VERSION'],
        ['HASIL_KIRIMAN', 'REQUEST_ID|ACTION|ACTOR_ACCESS_ID|SCOPE_KEY|TARGET_ID|BASE_VERSION|PAYLOAD_HASH|OUTCOME|RESULT_VERSION|RESULT_JSON|EVENT_ID|TX_ID|RESOLVED_AT_MS'],
        ['MASTER_CRO', 'KODE_CRO|NOMOR_CRO|' + m], ['MASTER_REGIONAL', 'KODE_REGIONAL|NAMA_REGIONAL|KODE_CRO|STATUS_WILAYAH|AUTH_EPOCH|' + m], ['MASTER_KEBUN', 'KODE_KEBUN|NAMA_KEBUN|KODE_REGIONAL|STATUS_WILAYAH|AUTH_EPOCH|' + m],
        ['MASTER_RINCIAN_ALAT', 'NAMA_RINCIAN|JENIS_ALAT|WARNA_HEX|URUTAN_DALAM_JENIS|' + m], ['MASTER_DROPDOWN', 'GRUP|NILAI|URUTAN'],
        ['MASTER_ALAT_KEBUN', 'ID_MASTER_ALAT|KODE_KEBUN|RINCIAN|TYPE_UNIT|TYPE_KEY|BERLAKU_MULAI|TANGGAL_PENGHAPUSAN|' + m],
        ['ACCESS_KEBUN', 'ACCESS_ID|KODE_KEBUN|STATUS_AKSES|PASSWORD_HASH|PASSWORD_SALT|KDF_ALGORITHM|KDF_PARAMS_JSON|CREDENTIAL_REV|AUTH_EPOCH|' + m], ['ACCESS_GLOBAL', 'ACCESS_ID|ROLE|STATUS_AKSES|PASSWORD_HASH|PASSWORD_SALT|KDF_ALGORITHM|KDF_PARAMS_JSON|CREDENTIAL_REV|AUTH_EPOCH|' + m],
        ['SESSIONS', 'SESSION_ID|ACCESS_ID|MODE|CREDENTIAL_REV_AT_ISSUE|ACCESS_EPOCH_AT_ISSUE|REGIONAL_EPOCH_AT_ISSUE|KEBUN_EPOCH_AT_ISSUE|ISSUED_AT_MS|LAST_ACTIVITY_AT_MS|ABSOLUTE_EXPIRES_AT_MS|IDLE_LIMIT_MS|REVOKED_AT_MS|TOKEN_DIGEST|LOGOUT_CAP_DIGEST|LOGOUT_EVENT_ID'],
        ['LOGIN_LIMIT', 'ACCESS_ID|FAILURE_COUNT|BLOCKED_UNTIL_MS|VERSION|UPDATED_AT_MS'], ['BUKTI_AKSES_PRIVAT', 'REQUEST_ID|ACTOR_ACCESS_ID|TARGET_ACCESS_ID|SECRET_REQUEST_MAC|CREATED_AT_MS'],
        ['ACTIVITY_LOG', 'EVENT_ID|EVENT_AT_MS|TANGGAL|JAM|ACTOR_ACCESS_ID|ACTOR_LABEL|ROLE|ACTOR_VERIFIED|TARGET_KEBUN|ACTIVITY|MODULE|TARGET_ID|REQUEST_ID|OUTCOME|DETAIL_JSON'], ['VERSI_SUMBER', 'DOMAIN|REVISION|UPDATED_AT_MS'], ['META_SISTEM', 'KEY|VALUE_JSON']
    ];
    return Object.freeze(defs.map((d, i) => Object.freeze({ name: d[0], id: 100 + i, headers: d[1].split('|') })));
})();
const Kinds_ = ['MESIN', 'ALAT BERAT', 'ALAT ANGKUT', 'ALAT LANGSIR', 'KENDARAAN OPERASIONAL'];
const Groups_ = [['GENSET', 'MESIN LAS', 'MESIN KOMPRESOR', 'POMPA AIR', 'GERINDA'], ['EXCAVATOR', 'GRADER', 'VIBRO ROLLER', 'BULLDOZER', 'BACKHOE LOADER', 'CRAWLER'], ['DUMP TRUCK', 'BAK BESI', 'BAK KAYU'], ['BADANG', 'TRAKTOR', 'MINI TRAKTOR'], ['SINGLE CABIN', 'DOUBLE CABIN', 'SUV', 'MPV', 'MINI BUS', 'AMBULANCE']];
const RegionNames_ = [['Sumut', 'Aceh'], ['Riau 1'], ['Riau 2', 'Riau 3'], ['Riau 4'], ['Babel', 'Jambi', 'Sumbar', 'Sumsel'], ['Kalbar'], ['Kalsel', 'Kaltim', 'Kaltara'], ['Kalteng 1'], ['Kalteng 2'], ['Sulawesi']];

/** Repository creates typed cell operations; no raw range exposed to RPC. */
function Repo_(p) {
    const schema = name => { const s = Schema_.find(s => s.name === name); U_.assert(s, 'INTEGRITY_ERROR'); return s; };
    const cell = v => v === null || v === undefined ? {} : { userEnteredValue: typeof v === 'number' ? { numberValue: v } : typeof v === 'boolean' ? { boolValue: v } : { stringValue: String(v) } };
    const operation = (name, index, row) => ({ updateCells: { start: { sheetId: schema(name).id, rowIndex: index, columnIndex: 0 }, rows: [{ values: schema(name).headers.map(k => cell(row[k])) }], fields: 'userEnteredValue' } });
    function load(names) {
        if (p.verifySchema)
            p.verifySchema();
        const tables = p.read(names), data = {};
        names.forEach(name => {
            const s = schema(name), rows = tables[name];
            U_.assert(rows && U_.canonical(rows[0]) === U_.canonical(s.headers), 'INTEGRITY_ERROR');
            data[name] = rows.slice(1).map((r, i) => { U_.assert(typeof r[0] === 'string' && r[0].length > 0 && r.length <= s.headers.length && r.some(v => v !== null && v !== ''), 'INTEGRITY_ERROR'); const o = {}; s.headers.forEach((k, c) => o[k] = r[c] === undefined || r[c] === '' ? null : r[c]); Object.defineProperty(o, '_row', { value: i + 1 }); return o; });
            if (!['MASTER_DROPDOWN', 'BUKTI_AKSES_PRIVAT'].includes(name))
                U_.unique(data[name], [s.headers[0]]);
        });
        const requests = [];
        data.put = (name, row) => { U_.assert(Number.isInteger(row._row), 'INTEGRITY_ERROR'); requests.push(operation(name, row._row, row)); };
        data.add = (name, row) => {
            const s = schema(name);
            requests.push({ appendCells: { sheetId: s.id, rows: [{ values: s.headers.map(k => cell(row[k])) }], fields: 'userEnteredValue' } });
            if (data[name])
                data[name].push(row);
        };
        data.requests = requests;
        return data;
    }
    const meta = (db, key) => {
        const r = U_.one(db.META_SISTEM, 'KEY', key);
        try {
            return JSON.parse(r.VALUE_JSON);
        }
        catch (e) {
            U_.fail('INTEGRITY_ERROR');
        }
    };
    const setMeta = (db, key, value) => { const r = U_.one(db.META_SISTEM, 'KEY', key); r.VALUE_JSON = JSON.stringify(value); db.put('META_SISTEM', r); };
    function resolveFence() {
        const raw = p.props.get('WRITE_FENCE_JSON');
        if (!raw)
            return;
        let f;
        try {
            f = JSON.parse(raw);
        }
        catch (e) {
            U_.fail('COMMIT_UNKNOWN');
        }
        const db = load(['META_SISTEM']);
        U_.assert(meta(db, 'LAST_COMMIT_TX_ID') === f.txId, 'COMMIT_UNKNOWN');
        p.props.remove('WRITE_FENCE_JSON');
        U_.assert(!p.props.get('WRITE_FENCE_JSON'), 'COMMIT_UNKNOWN');
    }
    function dispatch(requests, tx) {
        U_.assert(!p.props.get('WRITE_FENCE_JSON'), 'COMMIT_UNKNOWN');
        const raw = JSON.stringify({ txId: tx, phase: 'DISPATCH_POSSIBLE', at: p.now() });
        p.props.set('WRITE_FENCE_JSON', raw);
        U_.assert(p.props.get('WRITE_FENCE_JSON') === raw, 'COMMIT_UNKNOWN');
        try {
            p.batch(requests);
            U_.assert(meta(load(['META_SISTEM']), 'LAST_COMMIT_TX_ID') === tx, 'COMMIT_UNKNOWN');
            p.props.remove('WRITE_FENCE_JSON');
            U_.assert(!p.props.get('WRITE_FENCE_JSON'), 'COMMIT_UNKNOWN');
        }
        catch (e) {
            U_.fail('COMMIT_UNKNOWN');
        }
    }
    function locked(fn) { return p.lock(() => { resolveFence(); return fn(); }); }
    return { schema, cell, load, meta, setMeta, resolveFence, dispatch, locked };
}

/** DT-2 pinned primitive adapter + persistent HMAC-DRBG, not Math.random/UUID entropy. */
function Crypto_(p) {
    const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
    const bytes = h => { U_.assert(typeof h === 'string' && /^(?:[a-f0-9]{2})+$/i.test(h), 'CRYPTO_CONFIG'); return Uint8Array.from(h.match(/../g), x => parseInt(x, 16)); };
    const hash = s => hex(p.crypto.sha(p.utf8(s)));
    const mac = (key, text) => hex(p.crypto.hmac(bytes(key), p.utf8(text)));
    function equal(a, b) {
        if (typeof a !== 'string' || typeof b !== 'string')
            return false;
        let diff = a.length ^ b.length;
        for (let i = 0; i < Math.max(a.length, b.length); i++)
            diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
        return diff === 0;
    }
    const join = (...bs) => { const out = new Uint8Array(bs.reduce((n, b) => n + b.length, 0)); let i = 0; bs.forEach(b => { out.set(b, i); i += b.length; }); return out; };
    const hm = (key, v) => p.crypto.hmac(key, v);
    function update(s, input) {
        let K = bytes(s.K), V = bytes(s.V);
        K = hm(K, join(V, new Uint8Array([0]), input));
        V = hm(K, V);
        if (input.length) {
            K = hm(K, join(V, new Uint8Array([1]), input));
            V = hm(K, V);
        }
        return { K: hex(K), V: hex(V) };
    }
    function validate(s) { U_.assert(s && /^[a-f0-9]{64}$/.test(s.K) && /^[a-f0-9]{64}$/.test(s.V) && Number.isSafeInteger(s.version) && s.version >= 1 && Number.isSafeInteger(s.counter) && s.counter >= 1 && s.counter <= 281474976710656, 'RNG_UNAVAILABLE'); return s; }
    function read() {
        let s;
        try {
            s = JSON.parse(p.props.get('RNG_STATE'));
        }
        catch (e) {
            U_.fail('RNG_UNAVAILABLE');
        }
        return validate(s);
    }
    function head(s) { return U_.canonical({ version: s.version, digest: hash(U_.canonical(s)) }); }
    function resolve() {
        const f = p.props.get('RNG_FENCE');
        if (!f)
            return;
        let proof;
        try {
            proof = JSON.parse(f);
        }
        catch (e) {
            U_.fail('RNG_UNAVAILABLE');
        }
        const s = read();
        U_.assert(s.version === proof.version && hash(U_.canonical(s)) === proof.digest, 'RNG_UNAVAILABLE');
        p.props.set('RNG_HEAD', head(s));
        U_.assert(p.props.get('RNG_HEAD') === head(s), 'RNG_UNAVAILABLE');
        p.props.remove('RNG_FENCE');
        U_.assert(!p.props.get('RNG_FENCE'), 'RNG_UNAVAILABLE');
    }
    function persist(s) { validate(s); const raw = U_.canonical(s), f = U_.canonical({ version: s.version, digest: hash(raw) }); p.props.set('RNG_FENCE', f); U_.assert(p.props.get('RNG_FENCE') === f, 'RNG_UNAVAILABLE'); p.props.set('RNG_STATE', raw); U_.assert(p.props.get('RNG_STATE') === raw, 'RNG_UNAVAILABLE'); p.props.set('RNG_HEAD', head(s)); U_.assert(p.props.get('RNG_HEAD') === head(s), 'RNG_UNAVAILABLE'); p.props.remove('RNG_FENCE'); U_.assert(!p.props.get('RNG_FENCE'), 'RNG_UNAVAILABLE'); }
    // Caller must own the same ScriptLock as all database writers.
    function randomLocked(n) {
        U_.assert(Number.isInteger(n) && n >= 16 && n <= 64, 'CRYPTO_CONFIG');
        resolve();
        const s = read();
        U_.assert(p.props.get('RNG_HEAD') === head(s), 'RNG_UNAVAILABLE');
        U_.assert(s.counter < 281474976710656, 'RNG_RESEED_REQUIRED');
        let v = bytes(s.V), out = new Uint8Array(0);
        while (out.length < n) {
            v = hm(bytes(s.K), v);
            out = join(out, v);
        }
        const next = Object.assign(update({ K: s.K, V: hex(v) }, new Uint8Array(0)), { version: s.version + 1, counter: s.counter + 1 });
        persist(next);
        return hex(out.slice(0, n));
    }
    function initializeLocked(entropy, nonce) { U_.assert(!p.props.get('RNG_STATE') && !p.props.get('RNG_FENCE') && !p.props.get('RNG_HEAD'), 'RNG_ALREADY_EXISTS'); U_.assert(/^[a-f0-9]{64}$/i.test(entropy) && /^[a-f0-9]{32}$/i.test(nonce), 'CRYPTO_CONFIG'); const seed = join(bytes(entropy), bytes(nonce)); const next = Object.assign(update({ K: '00'.repeat(32), V: '01'.repeat(32) }, seed), { version: 1, counter: 1 }); persist(next); seed.fill(0); }
    function derive(password, salt) {
        const pw = p.utf8(password), s = bytes(salt);
        let out;
        try {
            out = p.crypto.kdf(pw, s, 600000, 32);
            return hex(out);
        }
        finally {
            pw.fill(0);
            s.fill(0);
            if (out)
                out.fill(0);
        }
    }
    function credential(password, salt) { return { PASSWORD_HASH: derive(password, salt), PASSWORD_SALT: salt, KDF_ALGORITHM: 'PBKDF2-HMAC-SHA256', KDF_PARAMS_JSON: '{"c":600000,"dkLen":32,"library":"noble-hashes-2.4.0"}' }; }
    function verify(password, a) { U_.assert(a.KDF_ALGORITHM === 'PBKDF2-HMAC-SHA256' && a.KDF_PARAMS_JSON === '{"c":600000,"dkLen":32,"library":"noble-hashes-2.4.0"}' && /^[a-f0-9]{32}$/.test(a.PASSWORD_SALT) && /^[a-f0-9]{64}$/.test(a.PASSWORD_HASH), 'INTEGRITY_ERROR'); return equal(derive(password, a.PASSWORD_SALT), a.PASSWORD_HASH); }
    ['sessionKey', 'requestKey'].forEach(k => U_.assert(/^[a-f0-9]{64}$/.test(p.config[k]), 'CRYPTO_CONFIG'));
    U_.assert(!equal(p.config.sessionKey, p.config.requestKey), 'CRYPTO_CONFIG');
    return { hex, bytes, hash, mac, equal, randomLocked, initializeLocked, credential, verify };
}

/** Current persistent authorization, never claims supplied by the client. */
function Auth_(p, repo, c) {
    const names = ['SESSIONS', 'ACCESS_GLOBAL', 'ACCESS_KEBUN', 'MASTER_KEBUN', 'MASTER_REGIONAL'];
    function access(db, id) { const a = U_.one(db.ACCESS_GLOBAL, 'ACCESS_ID', id, true) || U_.one(db.ACCESS_KEBUN, 'ACCESS_ID', id, true); U_.assert(a, 'SESSION_INVALID'); return a; }
    function context(db, a) {
        if (a.ROLE) {
            U_.assert(['Admin', 'Viewer'].includes(a.ROLE), 'INTEGRITY_ERROR');
            return { a, role: a.ROLE, kebun: null, regional: null };
        }
        const k = U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', a.KODE_KEBUN), r = U_.one(db.MASTER_REGIONAL, 'KODE_REGIONAL', k.KODE_REGIONAL);
        return { a, role: 'User Kebun', kebun: k, regional: r };
    }
    function active(ctx) {
        U_.assert(ctx.a.STATUS_AKSES === 'Aktif', 'ACCESS_INACTIVE');
        if (ctx.kebun) {
            U_.assert(ctx.regional.STATUS_WILAYAH === 'Aktif', 'REGIONAL_INACTIVE');
            U_.assert(ctx.kebun.STATUS_WILAYAH === 'Aktif', 'KEBUN_INACTIVE');
        }
    }
    function proof(s, kind) { return kind + '.' + U_.canonical([s.SESSION_ID, s.ACCESS_ID, s.MODE, s.CREDENTIAL_REV_AT_ISSUE, s.ACCESS_EPOCH_AT_ISSUE, s.REGIONAL_EPOCH_AT_ISSUE, s.KEBUN_EPOCH_AT_ISSUE, s.ISSUED_AT_MS, s.ABSOLUTE_EXPIRES_AT_MS, s.IDLE_LIMIT_MS]); }
    function token(s, kind) { return s.SESSION_ID + '.' + c.mac(p.config.sessionKey, proof(s, kind)); }
    function fromToken(db, raw, kind) { U_.assert(typeof raw === 'string' && raw.length <= 180, 'SESSION_INVALID'); const id = raw.split('.')[0], s = U_.one(db.SESSIONS, 'SESSION_ID', id, true); U_.assert(s && c.equal(raw, token(s, kind)) && c.equal(c.hash(raw), kind === 'session' ? s.TOKEN_DIGEST : s.LOGOUT_CAP_DIGEST), 'SESSION_INVALID'); return s; }
    function guard(db, raw, roles) {
        const s = fromToken(db, raw, 'session'), now = p.now();
        U_.assert(s.REVOKED_AT_MS === null && now < Math.min(s.ABSOLUTE_EXPIRES_AT_MS, s.LAST_ACTIVITY_AT_MS + s.IDLE_LIMIT_MS), 'SESSION_EXPIRED');
        const ctx = context(db, access(db, s.ACCESS_ID));
        active(ctx);
        U_.assert(s.CREDENTIAL_REV_AT_ISSUE === ctx.a.CREDENTIAL_REV && s.ACCESS_EPOCH_AT_ISSUE === ctx.a.AUTH_EPOCH && s.REGIONAL_EPOCH_AT_ISSUE === (ctx.regional ? ctx.regional.AUTH_EPOCH : null) && s.KEBUN_EPOCH_AT_ISSUE === (ctx.kebun ? ctx.kebun.AUTH_EPOCH : null), 'SESSION_REVOKED');
        U_.assert(!roles || roles.includes(ctx.role), 'FORBIDDEN');
        return Object.assign(ctx, { session: s, label: ctx.role === 'User Kebun' ? 'User Kebun — ' + ctx.kebun.KODE_KEBUN : ctx.role });
    }
    function issue(db, ctx, remember) { const now = p.now(); const s = { SESSION_ID: p.uuid(), ACCESS_ID: ctx.a.ACCESS_ID, MODE: remember ? 'REMEMBER' : 'NORMAL', CREDENTIAL_REV_AT_ISSUE: ctx.a.CREDENTIAL_REV, ACCESS_EPOCH_AT_ISSUE: ctx.a.AUTH_EPOCH, REGIONAL_EPOCH_AT_ISSUE: ctx.regional ? ctx.regional.AUTH_EPOCH : null, KEBUN_EPOCH_AT_ISSUE: ctx.kebun ? ctx.kebun.AUTH_EPOCH : null, ISSUED_AT_MS: now, LAST_ACTIVITY_AT_MS: now, ABSOLUTE_EXPIRES_AT_MS: now + (remember ? 7 * 86400000 : 8 * 3600000), IDLE_LIMIT_MS: remember ? 86400000 : 1800000, REVOKED_AT_MS: null, LOGOUT_EVENT_ID: null }; s.TOKEN_DIGEST = c.hash(token(s, 'session')); s.LOGOUT_CAP_DIGEST = c.hash(token(s, 'logout')); db.add('SESSIONS', s); return s; }
    const publicSession = (s, ctx) => ({ accessId: ctx.a.ACCESS_ID, sessionToken: token(s, 'session'), logoutCapability: token(s, 'logout'), role: ctx.role, kebun: ctx.kebun ? { code: ctx.kebun.KODE_KEBUN, name: ctx.kebun.NAMA_KEBUN } : null, absoluteExpiresAt: s.ABSOLUTE_EXPIRES_AT_MS, idleLimitMs: s.IDLE_LIMIT_MS });
    return { names, access, context, active, guard, issue, publicSession, fromToken };
}

/** Atomic witness, receipts and sanitized append-only audit. */
function Mutation_(p, repo, c) {
    const names = ['HASIL_KIRIMAN', 'BUKTI_AKSES_PRIVAT', 'META_SISTEM', 'VERSI_SUMBER'];
    function ready(db) { U_.assert(repo.meta(db, 'SETUP_STATE') === 'READY' && repo.meta(db, 'SCHEMA_VERSION') === 'APN28-DT3', 'NOT_READY'); }
    function audit(db, ctx, action, target, requestId, outcome, detail, event, targetKebun) { const now = p.now(); db.add('ACTIVITY_LOG', { EVENT_ID: event || p.uuid(), EVENT_AT_MS: now, TANGGAL: U_.today(now), JAM: new Date(now + 7 * 3600000).toISOString().slice(11, 19), ACTOR_ACCESS_ID: ctx ? ctx.a.ACCESS_ID : null, ACTOR_LABEL: ctx ? ctx.label : null, ROLE: ctx ? ctx.role : null, ACTOR_VERIFIED: !!ctx, TARGET_KEBUN: targetKebun !== undefined ? targetKebun : (ctx && ctx.kebun ? ctx.kebun.KODE_KEBUN : null), ACTIVITY: action, MODULE: action.split('_')[0], TARGET_ID: target, REQUEST_ID: requestId, OUTCOME: outcome, DETAIL_JSON: U_.canonical(detail || {}) }); }
    function finish(db, domains) { const tx = p.uuid(), now = p.now(); new Set(domains).forEach(domain => { const r = U_.one(db.VERSI_SUMBER, 'DOMAIN', domain); U_.assert(Number.isSafeInteger(r.REVISION) && r.REVISION >= 0, 'INTEGRITY_ERROR'); r.REVISION++; r.UPDATED_AT_MS = now; db.put('VERSI_SUMBER', r); }); db.requests.filter(r => r.appendCells && r.appendCells.sheetId === 103).forEach(r => r.appendCells.rows.forEach(row => row.values[11] = { userEnteredValue: { stringValue: tx } })); repo.setMeta(db, 'LAST_COMMIT_TX_ID', tx); repo.dispatch(db.requests, tx); }
    function publicPayload(payload) {
        const out = {};
        Object.keys(payload).forEach(k => {
            if (!['password', 'confirmation', 'oldPassword'].includes(k))
                out[k] = payload[k];
        });
        return out;
    }
    function identity(e, actor) { return c.hash(U_.canonical([1, actor, e.action, e.targetId, e.expectedVersion, publicPayload(e.payload)])); }
    function secretMac(e, actor) { return c.mac(p.config.requestKey, U_.canonical([1, actor, e.action, e.targetId, e.expectedVersion, e.payload])); }
    function prior(db, e, actor, hash, secret) {
        const row = U_.one(db.HASIL_KIRIMAN, 'REQUEST_ID', e.requestId, true);
        if (!row)
            return null;
        U_.assert(row.ACTOR_ACCESS_ID === actor && row.ACTION === e.action && row.PAYLOAD_HASH === hash, 'REQUEST_REUSE_MISMATCH');
        const b = U_.one(db.BUKTI_AKSES_PRIVAT, 'REQUEST_ID', e.requestId, true);
        U_.assert(!secret || (b && c.equal(b.SECRET_REQUEST_MAC, secret)), 'REQUEST_REUSE_MISMATCH');
        return Object.assign(JSON.parse(row.RESULT_JSON), { replayed: true });
    }
    function receipt(db, e, ctx, result, hash, secret, outcome) {
        const event = p.uuid(), value = Object.assign({ requestId: e.requestId, outcome: outcome || 'COMMITTED', replayed: false, committedAt: new Date(p.now()).toISOString() }, result);
        db.add('HASIL_KIRIMAN', { REQUEST_ID: e.requestId, ACTION: e.action, ACTOR_ACCESS_ID: ctx ? ctx.a.ACCESS_ID : null, SCOPE_KEY: U_.canonical(ctx ? [ctx.a.ACCESS_ID, ctx.kebun ? ctx.kebun.KODE_KEBUN : null] : []), TARGET_ID: e.targetId, BASE_VERSION: e.expectedVersion, PAYLOAD_HASH: hash, OUTCOME: value.outcome, RESULT_VERSION: result.version || null, RESULT_JSON: U_.canonical(value), EVENT_ID: event, TX_ID: null, RESOLVED_AT_MS: p.now() });
        if (secret)
            db.add('BUKTI_AKSES_PRIVAT', { REQUEST_ID: e.requestId, ACTOR_ACCESS_ID: ctx ? ctx.a.ACCESS_ID : null, TARGET_ACCESS_ID: result.accessId || null, SECRET_REQUEST_MAC: secret, CREATED_AT_MS: p.now() });
        return { value, event };
    }
    return { names, ready, audit, finish, identity, secretMac, prior, receipt, publicPayload };
}

/** Explicit action whitelist. No operational report mutation or generic CRUD. */
function Masters_(p, repo, c, auth) {
    const names = ['MASTER_CRO', 'MASTER_REGIONAL', 'MASTER_KEBUN', 'MASTER_RINCIAN_ALAT', 'MASTER_ALAT_KEBUN', 'ACCESS_KEBUN', 'ACCESS_GLOBAL', 'SESSIONS', 'LOGIN_LIMIT'];
    const spec = {
        CRO_CREATE: ['code'], REGIONAL_CREATE: ['code', 'name', 'cro'], REGIONAL_RENAME: ['name'], REGIONAL_SET_STATUS: ['status'],
        KEBUN_CREATE: ['code', 'name', 'regional', 'password', 'confirmation'], KEBUN_RENAME: ['name'], KEBUN_SET_STATUS: ['status'], KEBUN_ACCESS_SET_STATUS: ['status'], KEBUN_RESET_PASSWORD: ['password', 'confirmation'],
        RINCIAN_CREATE: ['name', 'kind', 'color'], RINCIAN_SET_COLOR: ['color'],
        ASSET_CREATE: ['kebun', 'rincian', 'type', 'start'], ASSET_CORRECT: ['type', 'start'], ASSET_SCHEDULE_DELETE: ['end'], ASSET_RESCHEDULE_DELETE: ['end'], ASSET_CANCEL_DELETE: [],
        VIEWER_CREATE: ['password', 'confirmation'], VIEWER_RESET_PASSWORD: ['password', 'confirmation'], ADMIN_CHANGE_PASSWORD: ['oldPassword', 'password', 'confirmation']
    };
    const credentialActions = ['KEBUN_CREATE', 'KEBUN_RESET_PASSWORD', 'VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'];
    function validate(e) { U_.assert(Object.hasOwn(spec, e.action), 'ACTION_NOT_ALLOWED'); U_.keys(e.payload, spec[e.action]); const create = e.action.endsWith('_CREATE'); U_.assert(create ? e.expectedVersion === null : Number.isSafeInteger(e.expectedVersion) && e.expectedVersion >= 1, 'INVALID_VERSION'); }
    function stamp(row, ctx, isNew) {
        const now = U_.serial(p.now());
        if (isNew) {
            row.VERSION = 1;
            row.CREATED_AT = now;
            row.CREATED_BY = ctx.a.ACCESS_ID;
        }
        else
            row.VERSION++;
        row.UPDATED_AT = now;
        row.UPDATED_BY = ctx.a.ACCESS_ID;
        return row;
    }
    function existing(db, table, key, id, e) { const row = U_.one(db[table], key, id); U_.assert(row.VERSION === e.expectedVersion, 'VERSION_CONFLICT'); return row; }
    function unique(db, table, key, value, except) { U_.assert(!db[table].some(r => r !== except && r[key] === value), 'DUPLICATE'); }
    function credentialAccess(ctx, role, kebun, prepared) { return Object.assign({ ACCESS_ID: p.uuid(), ROLE: role, KODE_KEBUN: kebun, STATUS_AKSES: 'Aktif', CREDENTIAL_REV: 1, AUTH_EPOCH: 1 }, prepared); }
    function invalidate(db, a) { a.CREDENTIAL_REV++; a.AUTH_EPOCH++; db.SESSIONS.filter(s => s.ACCESS_ID === a.ACCESS_ID && s.REVOKED_AT_MS === null).forEach(s => { s.REVOKED_AT_MS = p.now(); db.put('SESSIONS', s); }); }
    function linked(db, asset) {
        const reports = db.DATA_MONITORING_ALAT_BERAT, rels = db.RELASI_LAPORAN_ASET, metas = db.META_LAPORAN;
        U_.assert(reports && rels && metas, 'INTEGRITY_ERROR');
        U_.unique(rels, ['RECORD_ID']);
        U_.assert(reports.length === rels.length && reports.length === metas.length, 'INTEGRITY_ERROR');
        reports.forEach(r => { const rel = U_.one(rels, 'RECORD_ID', r['RECORD ID']), a = U_.one(db.MASTER_ALAT_KEBUN, 'ID_MASTER_ALAT', rel.ID_MASTER_ALAT); U_.one(metas, 'RECORD_ID', r['RECORD ID']); U_.assert(a.KODE_KEBUN === r['KODE KEBUN'] && a.RINCIAN === r.RINCIAN && Number.isInteger(r.TANGGAL), 'INTEGRITY_ERROR'); });
        return reports.filter(r => U_.one(rels, 'RECORD_ID', r['RECORD ID']).ID_MASTER_ALAT === asset.ID_MASTER_ALAT);
    }
    function assetAudit(row) {
        return { id: row.ID_MASTER_ALAT, kebun: row.KODE_KEBUN, rincian: row.RINCIAN, type: row.TYPE_UNIT, start: U_.date(row.BERLAKU_MULAI), end: row.TANGGAL_PENGHAPUSAN === null ? null : U_.date(row.TANGGAL_PENGHAPUSAN) };
    }
    function apply(db, e, ctx, prepared) {
        validate(e);
        const v = e.payload, act = e.action;
        let row, table, key, result = {}, detail = {};
        if (act === 'CRO_CREATE') {
            U_.text(v.code, Number.MAX_SAFE_INTEGER, 'code');
            unique(db, 'MASTER_CRO', 'KODE_CRO', v.code);
            const match = /^CRO ?([1-9][0-9]*)$/i.exec(v.code), number = match ? Number(match[1]) : (p.config.croNumbers || {})[v.code];
            U_.assert(Number.isSafeInteger(number) && number >= 1, 'OFFICIAL_CRO_NUMBER_REQUIRED');
            unique(db, 'MASTER_CRO', 'NOMOR_CRO', number);
            row = stamp({ KODE_CRO: v.code, NOMOR_CRO: number }, ctx, true);
            table = 'MASTER_CRO';
            key = 'KODE_CRO';
            db.add(table, row);
        }
        else if (act === 'REGIONAL_CREATE' || act === 'KEBUN_CREATE') {
            const isK = act === 'KEBUN_CREATE';
            table = isK ? 'MASTER_KEBUN' : 'MASTER_REGIONAL';
            key = isK ? 'KODE_KEBUN' : 'KODE_REGIONAL';
            U_.text(v.code, Number.MAX_SAFE_INTEGER, 'code');
            U_.text(v.name, Number.MAX_SAFE_INTEGER, 'name');
            unique(db, table, key, v.code);
            U_.one(db[isK ? 'MASTER_REGIONAL' : 'MASTER_CRO'], isK ? 'KODE_REGIONAL' : 'KODE_CRO', isK ? v.regional : v.cro);
            row = stamp({ [key]: v.code, [isK ? 'NAMA_KEBUN' : 'NAMA_REGIONAL']: v.name, [isK ? 'KODE_REGIONAL' : 'KODE_CRO']: isK ? v.regional : v.cro, STATUS_WILAYAH: 'Aktif', AUTH_EPOCH: 1 }, ctx, true);
            db.add(table, row);
            if (isK) {
                U_.assert(prepared, 'INTEGRITY_ERROR');
                unique(db, 'ACCESS_KEBUN', 'KODE_KEBUN', v.code);
                const a = stamp(credentialAccess(ctx, null, v.code, prepared), ctx, true);
                db.add('ACCESS_KEBUN', a);
                db.add('LOGIN_LIMIT', { ACCESS_ID: a.ACCESS_ID, FAILURE_COUNT: 0, BLOCKED_UNTIL_MS: null, VERSION: 1, UPDATED_AT_MS: p.now() });
                result.accessId = a.ACCESS_ID;
            }
        }
        else if (['REGIONAL_RENAME', 'KEBUN_RENAME', 'REGIONAL_SET_STATUS', 'KEBUN_SET_STATUS'].includes(act)) {
            const isK = act.startsWith('KEBUN');
            table = isK ? 'MASTER_KEBUN' : 'MASTER_REGIONAL';
            key = isK ? 'KODE_KEBUN' : 'KODE_REGIONAL';
            row = existing(db, table, key, e.targetId, e);
            if (act.endsWith('RENAME')) {
                U_.text(v.name, Number.MAX_SAFE_INTEGER, 'name');
                row[isK ? 'NAMA_KEBUN' : 'NAMA_REGIONAL'] = v.name;
            }
            else {
                row.STATUS_WILAYAH = U_.status(v.status);
                if (v.status === 'Nonaktif')
                    row.AUTH_EPOCH++;
            }
            stamp(row, ctx);
            db.put(table, row);
        }
        else if (act === 'KEBUN_ACCESS_SET_STATUS') {
            table = 'ACCESS_KEBUN';
            key = 'ACCESS_ID';
            row = existing(db, table, key, e.targetId, e);
            row.STATUS_AKSES = U_.status(v.status);
            if (v.status === 'Nonaktif')
                row.AUTH_EPOCH++;
            stamp(row, ctx);
            db.put(table, row);
        }
        else if (['KEBUN_RESET_PASSWORD', 'VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'].includes(act)) {
            U_.assert(prepared, 'INTEGRITY_ERROR');
            table = act === 'KEBUN_RESET_PASSWORD' ? 'ACCESS_KEBUN' : 'ACCESS_GLOBAL';
            key = 'ACCESS_ID';
            U_.unique(db.ACCESS_GLOBAL, ['ROLE']);
            if (act === 'VIEWER_CREATE') {
                U_.assert(!db.ACCESS_GLOBAL.some(a => a.ROLE === 'Viewer'), 'ALREADY_EXISTS');
                row = stamp(credentialAccess(ctx, 'Viewer', null, prepared), ctx, true);
                db.add(table, row);
                db.add('LOGIN_LIMIT', { ACCESS_ID: row.ACCESS_ID, FAILURE_COUNT: 0, BLOCKED_UNTIL_MS: null, VERSION: 1, UPDATED_AT_MS: p.now() });
            }
            else {
                row = existing(db, table, key, e.targetId, e);
                U_.assert(act === 'KEBUN_RESET_PASSWORD' || row.ROLE === (act === 'ADMIN_CHANGE_PASSWORD' ? 'Admin' : 'Viewer'), 'FORBIDDEN');
                U_.assert(act !== 'ADMIN_CHANGE_PASSWORD' || row.ACCESS_ID === ctx.a.ACCESS_ID, 'FORBIDDEN');
                invalidate(db, row);
                Object.assign(row, prepared);
                stamp(row, ctx);
                db.put(table, row);
            }
            result.accessId = row.ACCESS_ID;
        }
        else if (act === 'RINCIAN_CREATE' || act === 'RINCIAN_SET_COLOR') {
            table = 'MASTER_RINCIAN_ALAT';
            key = 'NAMA_RINCIAN';
            const color = U_.color(v.color);
            row = act === 'RINCIAN_CREATE' ? null : existing(db, table, key, e.targetId, e);
            U_.assert(!db[table].some(r => r !== row && r.WARNA_HEX.toUpperCase() === color), 'DUPLICATE_COLOR');
            if (!row) {
                U_.text(v.name, 100, 'name');
                U_.assert(Kinds_.includes(v.kind), 'INVALID_KIND');
                unique(db, table, key, v.name);
                const order = Math.max(0, ...db[table].filter(r => r.JENIS_ALAT === v.kind).map(r => r.URUTAN_DALAM_JENIS)) + 1;
                row = stamp({ NAMA_RINCIAN: v.name, JENIS_ALAT: v.kind, WARNA_HEX: color, URUTAN_DALAM_JENIS: order }, ctx, true);
                db.add(table, row);
                detail = { name: v.name, kind: v.kind, color };
            }
            else {
                detail = { before: row.WARNA_HEX, after: color };
                row.WARNA_HEX = color;
                stamp(row, ctx);
                db.put(table, row);
            }
        }
        else if (act.startsWith('ASSET_')) {
            table = 'MASTER_ALAT_KEBUN';
            key = 'ID_MASTER_ALAT';
            const today = U_.today(p.now());
            let start, end, type;
            if (act === 'ASSET_CREATE') {
                U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', v.kebun);
                U_.one(db.MASTER_RINCIAN_ALAT, 'NAMA_RINCIAN', v.rincian);
                row = { ID_MASTER_ALAT: p.uuid(), KODE_KEBUN: v.kebun, RINCIAN: v.rincian, TANGGAL_PENGHAPUSAN: null };
            }
            else {
                row = existing(db, table, key, e.targetId, e);
                U_.assert(row.TANGGAL_PENGHAPUSAN === null || today < row.TANGGAL_PENGHAPUSAN, 'ASSET_DELETE_EFFECTIVE');
            }
            const before = act === 'ASSET_CREATE' ? null : assetAudit(row);
            if (act === 'ASSET_CREATE' || act === 'ASSET_CORRECT') {
                U_.text(v.type, 100, 'type');
                type = v.type.trim();
                const tk = type.toUpperCase();
                U_.assert(!db[table].some(a => a !== row && a.KODE_KEBUN === row.KODE_KEBUN && a.RINCIAN === row.RINCIAN && a.TYPE_KEY === tk), 'DUPLICATE_TYPE');
                start = U_.day(v.start);
                if (act === 'ASSET_CORRECT') {
                    U_.assert(row.TANGGAL_PENGHAPUSAN === null || start < row.TANGGAL_PENGHAPUSAN, 'EMPTY_ASSET_RANGE');
                    U_.assert(linked(db, row).every(r => r.TANGGAL >= start), 'LINKED_REPORT_RANGE');
                }
                Object.assign(row, { TYPE_UNIT: type, TYPE_KEY: tk, BERLAKU_MULAI: start });
            }
            else {
                U_.assert(act === 'ASSET_SCHEDULE_DELETE' ? row.TANGGAL_PENGHAPUSAN === null : row.TANGGAL_PENGHAPUSAN !== null, 'INVALID_DELETE_STATE');
                const reports = linked(db, row);
                if (act === 'ASSET_CANCEL_DELETE') {
                    U_.assert(reports.every(r => r.TANGGAL >= row.BERLAKU_MULAI), 'LINKED_REPORT_RANGE');
                    row.TANGGAL_PENGHAPUSAN = null;
                }
                else {
                    end = U_.day(v.end);
                    U_.assert(end > today && end > row.BERLAKU_MULAI, 'INVALID_DELETE_DATE');
                    U_.assert(reports.every(r => r.TANGGAL < end), 'LINKED_REPORT_RANGE');
                    row.TANGGAL_PENGHAPUSAN = end;
                }
            }
            detail = { before, after: assetAudit(row) };
            stamp(row, ctx, act === 'ASSET_CREATE');
            if (act === 'ASSET_CREATE')
                db.add(table, row);
            else
                db.put(table, row);
        }
        else
            U_.fail('ACTION_NOT_ALLOWED');
        return { result: Object.assign({ targetId: row[key], version: row.VERSION }, result), detail, targetKebun: row.KODE_KEBUN || null, domains: [act.startsWith('ASSET') ? 'ASET' : act.startsWith('RINCIAN') ? 'RINCIAN' : 'WILAYAH'] };
    }
    return { names, spec, credentialActions, validate, apply };
}

/** Server-side report payload validation; does not grant access or write sheets. */
function ReportValidation_() {
    const fields = ['tanggal','rincian','assetId','expectedTypeLabel','tahunPerolehan','noMesin','noRangka','kondisi','nilaiMeter','faktorKonsumsi','satuan','statusOperasional','operatorInti','pembantuOperator','sioSim','uraianPekerjaan','keteranganRusak','uraianKegiatan','statusPenginput'];
    function number(raw, field) {
        U_.assert(typeof raw === 'string' && /^[0-9]+(?:,[0-9]{1,2})?$/.test(raw), 'INVALID_FIELD', field);
        const parts = raw.split(','), cents = BigInt(parts[0]) * BigInt(100) + BigInt((parts[1] || '').padEnd(2,'0'));
        U_.assert(cents <= BigInt(Number.MAX_SAFE_INTEGER), 'INVALID_FIELD', field);
        const value = Number(cents)/100;
        U_.assert(Number.isFinite(value) && BigInt(Math.round(value*100)) === cents, 'INVALID_FIELD', field);
        return {cents,value};
    }
    function validate(v, today) {
        U_.keys(v, fields);
        const date=U_.day(v.tanggal); U_.assert(date<=today,'FUTURE_DATE','tanggal');
        U_.id(v.assetId); U_.text(v.rincian,100,'rincian'); U_.text(v.expectedTypeLabel,100,'expectedTypeLabel');
        U_.assert(['Baik','Rusak Ringan','Rusak Sedang','Rusak Berat'].includes(v.kondisi),'INVALID_FIELD','kondisi');
        U_.assert(['KM','HM','JAM'].includes(v.satuan),'INVALID_FIELD','satuan');
        U_.assert(['OPERASI','TIDAK OPERASI','STANDBY'].includes(v.statusOperasional),'INVALID_FIELD','statusOperasional');
        U_.assert(['Progres','Selesai'].includes(v.statusPenginput),'INVALID_FIELD','statusPenginput');
        const limits={noMesin:100,noRangka:100,operatorInti:100,pembantuOperator:100,sioSim:100,uraianPekerjaan:1000,keteranganRusak:2000,uraianKegiatan:3000};
        for(const field of Object.keys(limits)) U_.assert(v[field]===null || typeof v[field]==='string' && [...v[field]].length<=limits[field], 'INVALID_FIELD',field);
        U_.assert(v.kondisi==='Baik' || typeof v.keteranganRusak==='string' && v.keteranganRusak.trim().length>0,'INVALID_FIELD','keteranganRusak');
        U_.assert(v.tahunPerolehan===null || typeof v.tahunPerolehan==='string' && /^[1-9][0-9]{3}$/.test(v.tahunPerolehan) && Number(v.tahunPerolehan)<=Number(v.tanggal.slice(0,4)),'INVALID_FIELD','tahunPerolehan');
        const meter=number(v.nilaiMeter,'nilaiMeter'),factor=number(v.faktorKonsumsi,'faktorKonsumsi');
        const product=meter.cents*factor.cents;
        U_.assert(product<=BigInt(Number.MAX_SAFE_INTEGER),'INVALID_FIELD','faktorKonsumsi');
        const cents=(product+BigInt(50))/BigInt(100), liter=Number(cents)/100;
        U_.assert(Number.isFinite(liter) && BigInt(Math.round(liter*100))===cents,'INVALID_FIELD','faktorKonsumsi');
        return {date,meter:meter.value,factor:factor.value,liter};
    }
    return {validate};
}

/** User-only reports and verified list descriptors. All source work is under the shared writer lock. */
function Reports_(p, repo, c, auth, mut) {
    const names = [...new Set([...auth.names, ...mut.names, 'DATA_MONITORING_ALAT_BERAT', 'RELASI_LAPORAN_ASET', 'META_LAPORAN', 'MASTER_ALAT_KEBUN', 'MASTER_RINCIAN_ALAT'])];
    const H = Schema_[0].headers;
    const fields = {tanggal:2,rincian:4,expectedTypeLabel:6,tahunPerolehan:7,noMesin:8,noRangka:9,kondisi:10,nilaiMeter:11,faktorKonsumsi:13,satuan:14,statusOperasional:15,operatorInti:16,pembantuOperator:17,sioSim:18,uraianPekerjaan:19,keteranganRusak:20,uraianKegiatan:21,statusPenginput:25};
    function load(e) {
        const db=repo.load(names); mut.ready(db);
        const ctx=auth.guard(db,e.sessionToken,['User Kebun']);
        const reports=db.DATA_MONITORING_ALAT_BERAT;
        U_.assert(reports.length===db.RELASI_LAPORAN_ASET.length && reports.length===db.META_LAPORAN.length,'INTEGRITY_ERROR');
        reports.forEach(r=>{ const id=r[H[0]],rel=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',id),meta=U_.one(db.META_LAPORAN,'RECORD_ID',id),asset=U_.one(db.MASTER_ALAT_KEBUN,'ID_MASTER_ALAT',rel.ID_MASTER_ALAT);U_.integer(meta.VERSION);U_.assert(asset.KODE_KEBUN===r[H[22]] && asset.RINCIAN===r[H[4]],'INTEGRITY_ERROR'); });
        return {db,ctx};
    }
    function owned(db,ctx,id) { U_.id(id); const r=U_.one(db.DATA_MONITORING_ALAT_BERAT,H[0],id,true);U_.assert(r&&r[H[22]]===ctx.kebun.KODE_KEBUN,'NOT_FOUND');return r; }
    function dto(db,r) {
        const out={}; Object.keys(fields).forEach(k=>out[k]=r[H[fields[k]]]);
        out.tanggal=U_.date(out.tanggal);
        for(const k of ['nilaiMeter','faktorKonsumsi'])out[k]=out[k].toFixed(2).replace('.',',');
        if(out.tahunPerolehan!==null)out.tahunPerolehan=String(out.tahunPerolehan);
        out.assetId=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',r[H[0]]).ID_MASTER_ALAT;
        return {recordId:r[H[0]],version:U_.one(db.META_LAPORAN,'RECORD_ID',r[H[0]]).VERSION,payload:out,kebunName:r[H[3]],kind:r[H[5]],liter:r[H[12]],inputAt:new Date((r[H[27]]-25569-7/24)*86400000).toISOString()};
    }
    function get(e) { U_.keys(e.payload,['recordId']);return repo.locked(()=>{const {db,ctx}=load(e);return dto(db,owned(db,ctx,e.payload.recordId));}); }
    function attempt(e) { return repo.locked(()=>{
        const {db,ctx}=load(e);U_.assert(['REPORT_CREATE','REPORT_UPDATE','REPORT_DELETE'].includes(e.action),'ACTION_NOT_ALLOWED');U_.id(e.requestId);
        const create=e.action==='REPORT_CREATE',del=e.action==='REPORT_DELETE';
        U_.assert(create?e.targetId===null&&e.expectedVersion===null:typeof e.targetId==='string'&&Number.isSafeInteger(e.expectedVersion)&&e.expectedVersion>0,'INVALID_REQUEST');
        const hash=mut.identity(e,ctx.a.ACCESS_ID),prior=mut.prior(db,e,ctx.a.ACCESS_ID,hash,null);
        if(prior)return prior;
        const old=create?null:owned(db,ctx,e.targetId),meta=old?U_.one(db.META_LAPORAN,'RECORD_ID',e.targetId):null;
        if(meta)U_.assert(meta.VERSION===e.expectedVersion,'VERSION_CONFLICT');
        const confirm=del?'HAPUS':e.payload.statusPenginput==='Selesai'?'SELESAI':null;
        if(confirm){ U_.keys(e.confirmation,['kind','payloadDigest']);U_.assert(e.confirmation.kind===confirm && e.confirmation.payloadDigest===hash,'CONFIRMATION_REQUIRED'); }
        const describe=r=>r?{recordId:r[H[0]],kebun:r[H[22]],tanggal:U_.date(r[H[2]]),rincian:r[H[4]],type:r[H[6]],status:r[H[25]],liter:r[H[12]]}:null;
        const before=describe(old),oldValues=old?H.map(k=>old[k]):null;let after=null,changedFields=[];
        const id=create?p.uuid():e.targetId,version=create?1:meta.VERSION+1;let liter=null;
        if(del){U_.keys(e.payload,[]);for(const [name,row] of [['DATA_MONITORING_ALAT_BERAT',old],['RELASI_LAPORAN_ASET',U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',id)],['META_LAPORAN',meta]])db.requests.push({deleteDimension:{range:{sheetId:Schema_.find(s=>s.name===name).id,dimension:'ROWS',startIndex:row._row,endIndex:row._row+1}}});}
        else {
            const v=e.payload,x=ReportValidation_().validate(v,U_.today(p.now())),a=U_.one(db.MASTER_ALAT_KEBUN,'ID_MASTER_ALAT',v.assetId,true);
            U_.assert(a&&a.KODE_KEBUN===ctx.kebun.KODE_KEBUN && a.RINCIAN===v.rincian,'ASSET_OUT_OF_RANGE','assetId');
            U_.assert(a.BERLAKU_MULAI<=x.date&&(!a.TANGGAL_PENGHAPUSAN||x.date<a.TANGGAL_PENGHAPUSAN),'ASSET_OUT_OF_RANGE','assetId');
            U_.assert(a.TYPE_UNIT===v.expectedTypeLabel,'ASSET_SELECTION_CHANGED','assetId');
            const detail=U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',v.rincian),r=old||Object.fromEntries(H.map(k=>[k,null]));
            for(const k of Object.keys(fields))r[H[fields[k]]]=v[k];
            r[H[2]]=x.date;r[H[5]]=detail.JENIS_ALAT;r[H[6]]=a.TYPE_UNIT;r[H[11]]=x.meter;r[H[13]]=x.factor;r[H[12]]=liter=x.liter;
            r[H[7]]=v.tahunPerolehan===null?null:Number(v.tahunPerolehan);
            if(create){r[H[0]]=id;r[H[3]]=ctx.kebun.NAMA_KEBUN;r[H[22]]=ctx.kebun.KODE_KEBUN;r[H[23]]=ctx.regional.KODE_REGIONAL;r[H[24]]=ctx.regional.KODE_CRO;r[H[26]]=ctx.label;r[H[27]]=U_.serial(p.now());}
            r[H[28]]=U_.serial(p.now());after=describe(r);changedFields=oldValues?H.filter((k,i)=>i!==28&&U_.canonical(oldValues[i])!==U_.canonical(r[k])):[];
            if(create){db.add('DATA_MONITORING_ALAT_BERAT',r);db.add('RELASI_LAPORAN_ASET',{RECORD_ID:id,ID_MASTER_ALAT:a.ID_MASTER_ALAT});db.add('META_LAPORAN',{RECORD_ID:id,VERSION:version});}
            else {db.put('DATA_MONITORING_ALAT_BERAT',r);const rel=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',id);rel.ID_MASTER_ALAT=a.ID_MASTER_ALAT;db.put('RELASI_LAPORAN_ASET',rel);meta.VERSION=version;db.put('META_LAPORAN',meta);}
        }
        const receipt=mut.receipt(db,e,ctx,{recordId:id,committedVersion:version,version,liter},hash,null);
        mut.audit(db,ctx,e.action,id,e.requestId,'Berhasil',{previousVersion:meta?e.expectedVersion:null,version,before,after,changedFields},receipt.event);
        mut.finish(db,['LAPORAN','LOG']);return receipt.value;
    }); }
    function mutate(e) {
        try { return attempt(e); }
        catch (err) {
            if (!['INVALID_FIELD','FUTURE_DATE','ASSET_OUT_OF_RANGE','ASSET_SELECTION_CHANGED','CONFIRMATION_REQUIRED','VERSION_CONFLICT','INVALID_DATE'].includes(err.safeCode)) throw err;
            // Discard the rejected plan; only a safe rejection receipt/audit may commit.
            return repo.locked(()=>{const {db,ctx}=load(e);U_.id(e.requestId);
                const hash=mut.identity(e,ctx.a.ACCESS_ID),prior=mut.prior(db,e,ctx.a.ACCESS_ID,hash,null);if(prior)return prior;
                const r=mut.receipt(db,e,ctx,{code:err.safeCode,field:err.field||null},hash,null,'REJECTED_NO_COMMIT');
                mut.audit(db,ctx,e.action,e.targetId,e.requestId,'Ditolak',{code:err.safeCode},r.event);mut.finish(db,['LOG']);return r.value;
            });
        }
    }
    function filters(view,f) {
        U_.assert(['USER_MONITORING','USER_REKAP'].includes(view),'FORBIDDEN');
        U_.keys(f,view==='USER_MONITORING'?['status','date','month']:['date','month','year']);
        U_.assert(typeof f.date==='string'&&typeof f.month==='string','INVALID_FILTER');
        if(f.date)U_.day(f.date);
        if(view==='USER_MONITORING'){U_.assert(/^\d{4}-(0[1-9]|1[0-2])$/.test(f.month)&&['Semua','Progres','Selesai'].includes(f.status),'INVALID_FILTER');if(f.date)U_.assert(f.date.startsWith(f.month),'INVALID_FILTER');}
        else {U_.assert(typeof f.year==='string'&&/^[1-9]\d{3}$/.test(f.year)&&(!f.month||/^(0[1-9]|1[0-2])$/.test(f.month)),'INVALID_FILTER');if(f.date)U_.assert(f.date.startsWith(f.year)&&(!f.month||f.date.slice(5,7)===f.month),'INVALID_FILTER');}
        return f;
    }
    function project(db,ctx,view,f) {
        let rows=db.DATA_MONITORING_ALAT_BERAT.filter(r=>r[H[22]]===ctx.kebun.KODE_KEBUN);
        const day=U_.today(p.now()),ym=U_.date(day).slice(0,7),cards={today:rows.filter(r=>Math.floor(r[H[27]])===day).length,month:rows.filter(r=>U_.date(Math.floor(r[H[27]])).startsWith(ym)).length};
        rows=rows.filter(r=>{const d=U_.date(r[H[2]]);return (!f.date||d===f.date)&&(view==='USER_MONITORING'?d.startsWith(f.month)&&(f.status==='Semua'||r[H[25]]===f.status):d.startsWith(f.year)&&(!f.month||d.slice(5,7)===f.month));});
        const order=r=>{const d=U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',r[H[4]]);return Kinds_.indexOf(d.JENIS_ALAT)*1000000+d.URUTAN_DALAM_JENIS;};
        rows.sort((a,b)=>view==='USER_MONITORING'?b[H[27]]-a[H[27]]||a[H[0]].localeCompare(b[H[0]]):a[H[2]]-b[H[2]]||order(a)-order(b)||a[H[27]]-b[H[27]]||a[H[0]].localeCompare(b[H[0]]));
        return {rows:rows.map(r=>dto(db,r)),cards};
    }
    function revisions(db){return db.VERSI_SUMBER.filter(r=>['LAPORAN','WILAYAH','RINCIAN','REFERENSI'].includes(r.DOMAIN)).map(r=>[r.DOMAIN,r.REVISION]);}
    function pageResult(d,all,page){U_.assert(Number.isInteger(page)&&page>=1&&page<=Math.max(1,Math.ceil(all.rows.length/d.pageSize)),'INVALID_PAGE');return {...d,rows:all.rows.slice((page-1)*d.pageSize,page*d.pageSize),summary:all.cards,totalCount:all.rows.length,page,columns:d.view==='USER_MONITORING'?['Tanggal','Rincian','Type Unit','Status Penginput','Aksi']:['Tanggal','Kebun','Rincian','Jenis Alat','Type Unit','Kondisi','Nilai Meter','Estimasi Kebutuhan BBM','Faktor Konsumsi BBM','Status Operasional','Operator Inti','Status Penginput']};}
    function view(e,paging){return repo.locked(()=>{
        const {db,ctx}=load(e);U_.assert(p.cache,'RESULT_UNAVAILABLE');let d;
        if(paging){U_.keys(e.payload,['resultId','page']);U_.id(e.payload.resultId);const raw=p.cache.get('report:'+e.payload.resultId);U_.assert(raw,'RESULT_UNAVAILABLE');try{d=JSON.parse(raw);}catch(_){U_.fail('RESULT_UNAVAILABLE');}U_.assert(d.owner===ctx.a.ACCESS_ID&&d.session===ctx.session.SESSION_ID&&d.scope===ctx.kebun.KODE_KEBUN,'FORBIDDEN');U_.assert(p.now()<d.expiresAt&&d.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');U_.assert(U_.canonical(d.revisions)===U_.canonical(revisions(db)),'RESULT_STALE');}
        else {U_.keys(e.payload,['view','filters','pageSize']);filters(e.payload.view,e.payload.filters);U_.assert(Number.isInteger(e.payload.pageSize)&&e.payload.pageSize>=1&&e.payload.pageSize<=100,'INVALID_PAGE');d={resultId:p.uuid(),view:e.payload.view,filters:e.payload.filters,pageSize:e.payload.pageSize,owner:ctx.a.ACCESS_ID,session:ctx.session.SESSION_ID,scope:ctx.kebun.KODE_KEBUN,revisions:revisions(db),fetchedAt:new Date(p.now()).toISOString(),expiresAt:Math.min(p.now()+600000,ctx.session.ABSOLUTE_EXPIRES_AT_MS,ctx.session.LAST_ACTIVITY_AT_MS+ctx.session.IDLE_LIMIT_MS),asOfDate:U_.date(U_.today(p.now()))};}
        const all=project(db,ctx,d.view,d.filters),digest=c.hash(U_.canonical(all));
        if(paging)U_.assert(d.digest===digest,'RESULT_STALE');else {d.digest=digest;d.contextHash=c.hash(U_.canonical([d.view,d.filters,d.scope,d.revisions]));p.cache.set('report:'+d.resultId,JSON.stringify(d),600);}
        const result=pageResult(d,all,paging?e.payload.page:1);delete result.owner;delete result.session;delete result.scope;delete result.digest;return result;
    });}
    return {get,mutate,load:e=>view(e,false),page:e=>view(e,true)};
}

/** Checksummed ASCII chunks; manifest published last, eviction fails closed. */
function CachePacket_(p,c) {
    const ascii=x=>JSON.stringify(x).replace(/[\u007f-\uffff]/g,ch=>'\\u'+ch.charCodeAt(0).toString(16).padStart(4,'0'));
    function put(key,value,ttl,max=2097152){const text=ascii(value);if(text.length>max)return false;const chunks=[];for(let i=0;i<text.length;i+=48000)chunks.push(text.slice(i,i+48000));
        chunks.forEach((s,i)=>p.cache.set(key+':'+i,s,ttl));const m={count:chunks.length,hash:c.hash(text),parts:chunks.map(s=>c.hash(s))};p.cache.set(key+':manifest',JSON.stringify(m),ttl);return true;}
    function get(key){const raw=p.cache.get(key+':manifest');U_.assert(raw,'RESULT_UNAVAILABLE');let m;try{m=JSON.parse(raw);}catch(_){U_.fail('RESULT_UNAVAILABLE');}U_.assert(Number.isInteger(m.count)&&m.count>0&&m.count<=100,'RESULT_UNAVAILABLE');const chunks=Array.from({length:m.count},(_,i)=>{const s=p.cache.get(key+':'+i);U_.assert(typeof s==='string'&&c.hash(s)===m.parts[i],'RESULT_UNAVAILABLE');return s;});const text=chunks.join('');U_.assert(c.hash(text)===m.hash,'RESULT_UNAVAILABLE');try{return JSON.parse(text);}catch(_){U_.fail('RESULT_UNAVAILABLE');}}
    return {put,get};
}

/** Typed export model and OOXML/print rendering; never consumes client figures or HTML. */
function ReportRenderer_() {
    const titles={EXECUTIVE:'Executive Dashboard',ALAT_DASHBOARD:'Dashboard Monitoring Alat',ALAT_DATA:'Data Monitoring Alat',ALAT_REKAP:'Rekap Monitoring Alat',BBM_DASHBOARD:'Dashboard BBM',BBM_REKAP:'Rekap BBM'};
    const xml=v=>{const text=String(v??'');U_.assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)&&!/[\uD800-\uDFFF]/u.test(text),'DATA_UNAVAILABLE');return text.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));};
    const number=(value,unit='')=>({value,type:'decimal',unit});
    function model(r){const sections=[],add=(title,headers,rows)=>sections.push({title,headers,rows});let s=r.summary;
        if(r.view==='EXECUTIVE'){add('Total Estimasi Kebutuhan BBM',['Ukuran','Liter'],[['Estimasi Kebutuhan BBM',number(s.totalLiter)]]);add('Jumlah Aset Saat Ini',['Jenis Alat','Jumlah Aset'],s.assetsByKind.map(x=>[x.label,x.value]));add('Jumlah Laporan Selesai per Kondisi',['Kondisi','Jumlah Laporan'],s.conditions.map(x=>[x.label,x.value]));}
        else if(r.view==='ALAT_DASHBOARD'){add('Jumlah Aset Saat Ini per Rincian',['Rincian','Jumlah Aset'],s.assetsByDetail.map(x=>[x.label,x.value]));add('Matriks Kondisi',r.columns.slice(0,-1),r.rows.map(x=>x.cells.slice(0,-1)));add('Subtotal per Jenis',['Jenis','Jumlah Laporan Selesai','Baik','Rusak Ringan','Rusak Sedang','Rusak Berat'],s.subtotals.map(x=>[x.kind,x.values.reduce((n,v)=>n+v,0),...x.values]));}
        else if(r.view==='BBM_DASHBOARD'){add('Estimasi Kebutuhan BBM',['Ukuran','Nilai'],[['Total Estimasi Kebutuhan BBM',number(s.totalLiter,'Liter')],['Laporan Selesai dengan estimasi lebih dari 0 Liter',s.contributingReports]]);for(const ch of r.charts)add(ch.title,['Kategori','Estimasi Kebutuhan BBM (Liter)'],ch.data.map(x=>[x.label,number(x.value)]));}
        else {const data=r.view==='ALAT_DATA';add(titles[r.view],data?r.columns.slice(0,-1):r.columns,r.rows.map(x=>(data?x.cells.slice(0,-1):x.cells).map((v,i)=>((r.view==='ALAT_REKAP'&&i===1)||(r.view!=='ALAT_REKAP'&&i===0))?{value:U_.day(v),type:'date'}:v)));}
        return {view:r.view,title:titles[r.view],filters:r.filters,filterLabel:Object.entries(r.filters).map(([k,v])=>({year:'Tahun',month:'Bulan',quarter:'Kuartal',date:'Tanggal operasional',cro:'CRO',regional:'Regional',kebun:'Kebun',kind:'Jenis Alat',rincian:'Rincian',condition:'Kondisi',operation:'Status Operasional',status:'Status Penginput'}[k]||k)+' = '+(v||'Semua')).join('; '),fetchedAt:r.fetchedAt,fetchedLabel:new Date(Date.parse(r.fetchedAt)+7*3600000).toISOString().slice(0,19).replace('T',' ')+' WIB',asOfDate:r.asOfDate,status:r.view==='ALAT_DATA'?'Progres/Selesai sesuai filter':'Laporan Selesai',sections,charts:r.charts,sourceRows:r.totalCount};
    }
    function column(n){let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;}
    function xlsx(m){const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',head='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',parts={},formats=['0.00','dd/mm/yyyy'];
        for(const s of m.sections)for(const row of s.rows)for(const v of row)if(v&&typeof v==='object'&&v.type==='decimal'&&v.unit){const f='0.00 "'+v.unit.replace(/["\\]/g,'')+'"';if(!formats.includes(f))formats.push(f);}
        const cell=(v,i,row,header=false)=>{let style=header?1:0;if(v&&typeof v==='object'){style=2+formats.indexOf(v.type==='date'?'dd/mm/yyyy':v.unit?'0.00 "'+v.unit.replace(/["\\]/g,'')+'"':'0.00');v=v.value;}const ref=column(i)+row;if(v===null||v===undefined)return `<c r="${ref}" s="${style}"/>`;if(typeof v==='number'){U_.assert(Number.isFinite(v),'DATA_UNAVAILABLE');return `<c r="${ref}" s="${style}"><v>${v}</v></c>`;}return `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xml(v)}</t></is></c>`;};
        m.sections.forEach((s,index)=>{const rows=[[m.title],[m.filterLabel],[m.status+'; Waktu hasil '+m.fetchedLabel+(['EXECUTIVE','ALAT_DASHBOARD'].includes(m.view)?'; Aset posisi '+m.asOfDate:'')+'; Liter = Estimasi Kebutuhan BBM'],s.headers,...s.rows],last=column(s.headers.length-1),n=index+1;
            parts['xl/worksheets/sheet'+n+'.xml']=head+`<worksheet xmlns="${ns}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${s.headers.map((v,i)=>`<col min="${i+1}" max="${i+1}" width="${/Uraian|Keterangan/i.test(v)?120:24}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((row,i)=>`<row r="${i+1}"${i<3?' ht="'+Math.min(240,Math.max(32,Math.ceil(String(row[0]).length/(s.headers.length*20))*16+10))+'" customHeight="1"':''}>${row.map((v,c)=>cell(v,c,i+1,i===0||i===3)).join('')}</row>`).join('')}</sheetData><autoFilter ref="A4:${last}${rows.length}"/><mergeCells count="3">${[1,2,3].map(i=>`<mergeCell ref="A${i}:${last}${i}"/>`).join('')}</mergeCells><pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup orientation="landscape" paperSize="8"/></worksheet>`;});
        parts['[Content_Types].xml']=head+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${m.sections.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`;
        parts['_rels/.rels']=head+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
        parts['xl/workbook.xml']=head+`<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets>${m.sections.map((s,i)=>`<sheet name="${xml((i+1)+' '+s.title.slice(0,26))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`;
        parts['xl/_rels/workbook.xml.rels']=head+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${m.sections.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${rel}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${m.sections.length+1}" Type="${rel}/styles" Target="styles.xml"/></Relationships>`;
        parts['xl/styles.xml']=head+`<styleSheet xmlns="${ns}"><numFmts count="${formats.length}">${formats.map((f,i)=>`<numFmt numFmtId="${164+i}" formatCode="${xml(f)}"/>`).join('')}</numFmts><fonts count="2"><font><sz val="11"/><name val="Poppins"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Poppins"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1B5E20"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="${2+formats.length}"><xf fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1"/></xf>${formats.map((_,i)=>`<xf numFmtId="${164+i}" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>`).join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
        return parts;
    }
    function display(v){if(v===null||v===undefined)return '';if(typeof v==='object')return v.type==='date'?U_.date(v.value).split('-').reverse().join('/'):v.value.toFixed(2).replace('.',',')+(v.unit?' '+v.unit:'');return String(v);}
    function print(m){let logoUsed=false;const intro=()=>`${!logoUsed&&m.logo?`<img alt="Logo PT Agrinas Palma Nusantara" src="${xml((logoUsed=true,m.logo))}" style="height:55px;width:auto;background:white">`:""}<h1>${xml(m.title)}</h1><p>${xml(m.filterLabel)}<br>${xml(m.status)}. Waktu hasil: ${xml(m.fetchedLabel)}<br>${['EXECUTIVE','ALAT_DASHBOARD'].includes(m.view)?'Aset posisi '+xml(m.asOfDate)+'. ':''}Liter: Estimasi Kebutuhan BBM.</p>`;
        const weight=(s,i)=>/Keterangan|Uraian/.test(s.headers[i])?40:/Tanggal|Nama Kebun/.test(s.headers[i])?12:s.headers[i]==='No'?6:/Type Unit/.test(s.headers[i])?10:8;
        const table=(s,rows,cols)=>`<table><colgroup>${cols.map(i=>`<col style="width:${(weight(s,i)/cols.reduce((n,j)=>n+weight(s,j),0)*100).toFixed(3)}%">`).join('')}</colgroup><thead><tr>${cols.map(i=>`<th>${xml(s.headers[i])}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${cols.map(i=>`<td>${xml(display(row[i]))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
        let content='';for(const s of m.sections){if(m.view==='ALAT_REKAP'){
            const groups=[[0,1,2,3,4,5,6,7,8],[0,1,2,5,9,10,11,12,13,14,15],[0,1,2,5,16,17,18,19,20,21,22]];
            for(const row of s.rows)groups.forEach((cols,g)=>{const max=900,parts=Math.max(1,...cols.map(i=>Math.ceil([...display(row[i])].length/max)));for(let part=0;part<parts;part++){const fragment=row.map(v=>{const text=display(v),points=[...text];return points.length>max?points.slice(part*max,(part+1)*max).join(''):v;});content+=`<section>${intro()}<h2>Laporan No ${row[0]} — blok ${g+1}/3, bagian ${part+1}/${parts}</h2>${table(s,[fragment],cols)}</section>`;}});
            if(!s.rows.length)content+=`<section>${intro()}<h2>${xml(s.title)}</h2>${table(s,[],s.headers.map((_,i)=>i))}<p>Tidak ada catatan.</p></section>`;
        }else {const cols=s.headers.map((_,i)=>i),max=700;const expanded=[];for(const row of s.rows){const count=Math.max(1,...row.map(v=>Math.ceil([...display(v)].length/max)));for(let part=0;part<count;part++)expanded.push(row.map(v=>{const text=display(v),points=[...text];return points.length>max?points.slice(part*max,(part+1)*max).join(''):v;}));}for(let i=0;i<Math.max(1,expanded.length);i+=12)content+=`<section>${intro()}<h2>${xml(s.title)}${expanded.length>12?' — lanjutan '+(i/12+1):''}</h2>${table(s,expanded.slice(i,i+12),cols)}</section>`;}}
        // SVG marks remain visible when the PDF/print engine suppresses CSS backgrounds.
        const colors=['#1B5E20','#92400E','#C2410C','#B91C1C'];for(const ch of m.charts){const max=Math.max(1,...ch.data.map(d=>d.values?d.values.reduce((n,v)=>n+v,0):d.value));if(ch.kind==='line'){content+=`<section>${intro()}<h2>${xml(ch.title)}</h2><svg class="line-chart" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 300"><path d="M30 10V260H870" fill="none" stroke="#475569"/><polyline points="${ch.data.map((d,i)=>`${30+i*830/Math.max(1,ch.data.length-1)},${260-d.value/max*230}`).join(' ')}" fill="none" stroke="#1B5E20" stroke-width="3"/></svg>${table({headers:['Bulan','Liter']},ch.data.map(d=>[d.label,number(d.value)]),[0,1])}</section>`;}
          else for(let i=0;i<Math.max(1,ch.data.length);i+=12)content+=`<section>${intro()}<h2>${xml(ch.title)}</h2><p>Mulai dari 0; satuan ${xml(ch.unit)}${ch.legend?' · '+ch.legend.map(xml).join(' / '):''}</p>${ch.data.slice(i,i+12).map(d=>{const ns=d.values||[d.value];return `<div class="chart"><strong>${xml(d.label)}</strong> — ${xml(ns.map((n,j)=>(ch.legend?ch.legend[j]+': ':'')+n.toFixed(ch.unit==='Liter'?2:0).replace('.',',')).join(' / '))} ${xml(ch.unit)}<svg class="bar-track" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 14" preserveAspectRatio="none" aria-hidden="true">${ns.map((n,j)=>{const offset=ns.slice(0,j).reduce((sum,v)=>sum+v,0),color=d.values?colors[j]:/^#[0-9a-f]{6}$/i.test(d.color)?d.color:colors[['Baik','Rusak Ringan','Rusak Sedang','Rusak Berat'].indexOf(d.label)]||'#1B5E20';return `<rect x="${offset/max*900}" y="0" width="${n/max*900}" height="14" fill="${color}"/>`;}).join('')}</svg></div>`;}).join('')}</section>`;}
        return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');@page{size:A3 landscape;margin:12mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font:10pt Poppins,sans-serif;line-height:1.4;color:#1E293B}h1{font-size:17pt;color:#1B5E20}h2{font-size:12pt}p{font-size:9pt}section{page-break-after:always}section:last-child{page-break-after:auto}table{width:100%;border-collapse:collapse;table-layout:fixed}thead{display:table-header-group}th,td{border:1px solid #CBD5E1;vertical-align:top;padding:5px;white-space:pre-wrap;overflow-wrap:anywhere;word-wrap:break-word}th{background:#E8F5E9;color:#1B5E20}tr{page-break-inside:avoid}.chart{margin:12px 0}.bar-track{display:block;width:100%;height:14px}.line-chart{width:70%;height:230px}</style></head><body>${content}</body></html>`;
    }
    return {model,xlsx,print};
}

/** Read-only Admin/Viewer projections. No report mutation or export facade. */
function Monitoring_(p, repo, c, auth, mut) {
    const views=['EXECUTIVE','ALAT_DASHBOARD','ALAT_DATA','ALAT_REKAP','BBM_DASHBOARD','BBM_REKAP'];
    const H=Schema_[0].headers,conditions=['Baik','Rusak Ringan','Rusak Sedang','Rusak Berat'];
    const base=['year','month','quarter','date','cro','regional','kebun'];
    const tables=[...new Set([...auth.names,'META_SISTEM','VERSI_SUMBER','MASTER_CRO','MASTER_RINCIAN_ALAT','MASTER_ALAT_KEBUN','DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN'])];
    const compare=(a,b)=>a===b?0:a<b?-1:1;
    function load(e){const access=repo.load([...auth.names,'META_SISTEM']);mut.ready(access);const ctx=auth.guard(access,e.sessionToken,['Admin','Viewer']);const db=repo.load(tables);
        U_.assert(db.DATA_MONITORING_ALAT_BERAT.length===db.RELASI_LAPORAN_ASET.length&&db.DATA_MONITORING_ALAT_BERAT.length===db.META_LAPORAN.length,'INTEGRITY_ERROR');
        db.MASTER_CRO.forEach(x=>U_.integer(x.NOMOR_CRO));
        db.MASTER_RINCIAN_ALAT.forEach(x=>{U_.assert(Kinds_.includes(x.JENIS_ALAT)&&/^#[0-9a-f]{6}$/i.test(x.WARNA_HEX),'INTEGRITY_ERROR');U_.integer(x.URUTAN_DALAM_JENIS);});
        db.MASTER_ALAT_KEBUN.forEach(a=>{U_.date(a.BERLAKU_MULAI);if(a.TANGGAL_PENGHAPUSAN!==null){U_.date(a.TANGGAL_PENGHAPUSAN);U_.assert(a.TANGGAL_PENGHAPUSAN>a.BERLAKU_MULAI,'INTEGRITY_ERROR');}U_.one(db.MASTER_KEBUN,'KODE_KEBUN',a.KODE_KEBUN);U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',a.RINCIAN);});
        for(const r of db.DATA_MONITORING_ALAT_BERAT){const rel=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',r[H[0]]),a=U_.one(db.MASTER_ALAT_KEBUN,'ID_MASTER_ALAT',rel.ID_MASTER_ALAT),k=U_.one(db.MASTER_KEBUN,'KODE_KEBUN',r[H[22]]),region=U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',r[H[23]]),detail=U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',r[H[4]]);U_.integer(U_.one(db.META_LAPORAN,'RECORD_ID',r[H[0]]).VERSION);
            U_.assert(a.KODE_KEBUN===r[H[22]]&&a.RINCIAN===r[H[4]]&&k.KODE_REGIONAL===r[H[23]]&&region.KODE_CRO===r[H[24]]&&detail.JENIS_ALAT===r[H[5]]&&conditions.includes(r[H[10]])&&['Progres','Selesai'].includes(r[H[25]])&&Number.isFinite(r[H[27]])&&Number.isFinite(r[H[28]]),'INTEGRITY_ERROR');U_.date(r[H[2]]);cents(r[H[11]]);cents(r[H[12]]);cents(r[H[13]]);}
        return {db,ctx};
    }
    function cents(n){U_.assert(typeof n==='number'&&Number.isFinite(n)&&n>=0&&Number.isSafeInteger(Math.round(n*100))&&Math.round(n*100)/100===n,'INTEGRITY_ERROR');return BigInt(Math.round(n*100));}
    function decimal(n){U_.assert(n<=BigInt(Number.MAX_SAFE_INTEGER),'DATA_UNAVAILABLE');const out=Number(n)/100;U_.assert(BigInt(Math.round(out*100))===n,'DATA_UNAVAILABLE');return out;}
    function sum(rows){return decimal(rows.reduce((n,r)=>n+cents(r[H[12]]),BigInt(0)));}
    function orderedDetails(db){return db.MASTER_RINCIAN_ALAT.slice().sort((a,b)=>Kinds_.indexOf(a.JENIS_ALAT)-Kinds_.indexOf(b.JENIS_ALAT)||a.URUTAN_DALAM_JENIS-b.URUTAN_DALAM_JENIS||compare(a.NAMA_RINCIAN,b.NAMA_RINCIAN));}
    function referenceData(db){return {today:U_.date(U_.today(p.now())),kinds:Kinds_,conditions,cro:db.MASTER_CRO.slice().sort((a,b)=>a.NOMOR_CRO-b.NOMOR_CRO).map(x=>({code:x.KODE_CRO,number:x.NOMOR_CRO})),regional:db.MASTER_REGIONAL.map(x=>({code:x.KODE_REGIONAL,name:x.NAMA_REGIONAL,cro:x.KODE_CRO})),kebun:db.MASTER_KEBUN.map(x=>({code:x.KODE_KEBUN,name:x.NAMA_KEBUN,regional:x.KODE_REGIONAL})),details:orderedDetails(db).map(x=>({name:x.NAMA_RINCIAN,kind:x.JENIS_ALAT,color:x.WARNA_HEX}))};}
    function references(e){U_.keys(e.payload,[]);return repo.locked(()=>{const {db}=load(e);return referenceData(db);});}
    function validate(db,view,f){U_.assert(views.includes(view),'FORBIDDEN');const extra=view==='EXECUTIVE'?[]:view==='ALAT_DATA'?['kind','rincian','condition','operation','status']:view.startsWith('ALAT_')?['kind','rincian']:['kind'];U_.keys(f,base.concat(extra));
        U_.assert(Object.values(f).every(v=>typeof v==='string')&&/^[1-9]\d{3}$/.test(f.year)&&(!f.month||/^(0[1-9]|1[0-2])$/.test(f.month))&&(!f.quarter||/^[1-4]$/.test(f.quarter))&&!(f.month&&f.quarter),'INVALID_FILTER');
        if(f.date){U_.day(f.date);U_.assert(f.date.startsWith(f.year)&&(!f.month||f.date.slice(5,7)===f.month)&&(!f.quarter||Math.ceil(Number(f.date.slice(5,7))/3)===Number(f.quarter)),'INVALID_FILTER');}
        const cro=f.cro&&U_.one(db.MASTER_CRO,'KODE_CRO',f.cro,true),region=f.regional&&U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',f.regional,true),estate=f.kebun&&U_.one(db.MASTER_KEBUN,'KODE_KEBUN',f.kebun,true);
        U_.assert((!f.cro||cro)&&(!f.regional||region&&(!f.cro||region.KODE_CRO===f.cro))&&(!f.kebun||estate&&(!f.regional||estate.KODE_REGIONAL===f.regional)&&(!f.cro||U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',estate.KODE_REGIONAL).KODE_CRO===f.cro)),'INVALID_FILTER');
        U_.assert(!f.kind||Kinds_.includes(f.kind),'INVALID_FILTER');if(f.rincian){const d=U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',f.rincian,true);U_.assert(d&&(!f.kind||d.JENIS_ALAT===f.kind),'INVALID_FILTER');}
        if(view==='ALAT_DATA')U_.assert((!f.condition||conditions.includes(f.condition))&&(!f.operation||['OPERASI','TIDAK OPERASI','STANDBY'].includes(f.operation))&&['Semua','Progres','Selesai'].includes(f.status),'INVALID_FILTER');
    }
    function scope(db,kCode,regional,cro,f){return (!f.kebun||f.kebun===kCode)&&(!f.regional||f.regional===regional)&&(!f.cro||f.cro===cro);}
    function period(r,f){const d=U_.date(r[H[2]]);return d.startsWith(f.year)&&(!f.month||d.slice(5,7)===f.month)&&(!f.quarter||Math.ceil(Number(d.slice(5,7))/3)===Number(f.quarter))&&(!f.date||d===f.date);}
    function reportOrder(db,a,b){const details=orderedDetails(db),rank=r=>details.findIndex(d=>d.NAMA_RINCIAN===r[H[4]]),cro=r=>U_.one(db.MASTER_CRO,'KODE_CRO',r[H[24]]).NOMOR_CRO;return cro(a)-cro(b)||compare(a[H[23]],b[H[23]])||compare(a[H[22]],b[H[22]])||rank(a)-rank(b)||a[H[2]]-b[H[2]]||a[H[27]]-b[H[27]]||compare(a[H[0]],b[H[0]]);}
    function detail(e){U_.keys(e.payload,['recordId']);U_.id(e.payload.recordId);return repo.locked(()=>{const {db}=load(e),r=U_.one(db.DATA_MONITORING_ALAT_BERAT,H[0],e.payload.recordId,true);U_.assert(r,'NOT_FOUND');return {recordId:r[H[0]],version:U_.one(db.META_LAPORAN,'RECORD_ID',r[H[0]]).VERSION,fetchedAt:new Date(p.now()).toISOString(),fields:H.map((label,i)=>({label,value:i===2?U_.date(r[label]):r[label],type:i===2?'date':[27,28].includes(i)?'timestamp':[11,12,13].includes(i)?'decimal':'text'}))};});}
    function project(db,view,f){
        const ds=orderedDetails(db).filter(d=>(!f.kind||d.JENIS_ALAT===f.kind)&&(!f.rincian||d.NAMA_RINCIAN===f.rincian));
        let rows=db.DATA_MONITORING_ALAT_BERAT.filter(r=>period(r,f)&&scope(db,r[H[22]],r[H[23]],r[H[24]],f)&&(!f.kind||r[H[5]]===f.kind)&&(!f.rincian||r[H[4]]===f.rincian));
        if(view==='ALAT_DATA')rows=rows.filter(r=>(f.status==='Semua'||r[H[25]]===f.status)&&(!f.condition||r[H[10]]===f.condition)&&(!f.operation||r[H[15]]===f.operation));else rows=rows.filter(r=>r[H[25]]==='Selesai');
        const regional=r=>U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',r[H[23]]).NAMA_REGIONAL;
        if(view==='ALAT_DATA'){rows.sort((a,b)=>b[H[27]]-a[H[27]]||compare(a[H[0]],b[H[0]]));return {columns:['Tanggal Operasional','Kebun dan Regional','Rincian Alat','Type Unit','Kondisi','Status Operasional','Nilai Meter dan Satuan','Estimasi Kebutuhan BBM','Operator Inti','Status Penginput','Detail'],rows:rows.map(r=>({recordId:r[H[0]],version:U_.one(db.META_LAPORAN,'RECORD_ID',r[H[0]]).VERSION,cells:[U_.date(r[H[2]]),r[H[3]]+' · '+regional(r),r[H[4]],r[H[6]],r[H[10]],r[H[15]],{value:r[H[11]],unit:r[H[14]],type:'decimal'},{value:r[H[12]],unit:'Liter',type:'decimal'},r[H[16]],r[H[25]],null]})),summary:{total:rows.length,progres:rows.filter(r=>r[H[25]]==='Progres').length,selesai:rows.filter(r=>r[H[25]]==='Selesai').length},charts:[]};}
        if(view==='ALAT_REKAP'){rows.sort((a,b)=>reportOrder(db,a,b));return {columns:['No','Tanggal Input','Nama Kebun','Rincian','Jenis Alat','Type Unit','Tahun Perolehan','No Mesin','No Rangka','Kondisi','Keterangan Rusak','Nilai Meter','Liter','Faktor Konsumsi BBM','Satuan','Operasi/Tidak Operasi/Standby','Operator Inti','Pembantu Operator','SIO/SIM','Uraian Pekerjaan','Uraian Kegiatan','Regional','CRO'],rows:rows.map((r,i)=>({recordId:r[H[0]],cells:[i+1,U_.date(r[H[2]]),...[3,4,5,6,7,8,9,10,20].map(j=>r[H[j]]),...[11,12,13].map(j=>({value:r[H[j]],type:'decimal'})),...[14,15,16,17,18,19,21].map(j=>r[H[j]]),regional(r),r[H[24]]]})),summary:{total:rows.length},charts:[]};}
        const totalLiter=sum(rows),byKind=Kinds_.filter(k=>!f.kind||k===f.kind).map(label=>({label,value:sum(rows.filter(r=>r[H[5]]===label))})),byDetail=ds.map(d=>({label:d.NAMA_RINCIAN,kind:d.JENIS_ALAT,color:d.WARNA_HEX,value:sum(rows.filter(r=>r[H[4]]===d.NAMA_RINCIAN))}));
        if(view==='BBM_REKAP'){
            const groups=new Map();for(const r of rows){const key=U_.canonical([r[H[2]],r[H[22]],r[H[4]],r[H[6]]]);let g=groups.get(key);if(!g){g={record:r,n:BigInt(0)};groups.set(key,g);}g.n+=cents(r[H[12]]);if(r[H[27]]>g.record[H[27]]||r[H[27]]===g.record[H[27]]&&compare(r[H[0]],g.record[H[0]])<0)g.record=r;}
            const gs=[...groups.values()].sort((a,b)=>{const x=a.record,y=b.record;return reportOrder(db,{...x,[H[27]]:0,[H[0]]:''},{...y,[H[27]]:0,[H[0]]:''})||compare(x[H[6]],y[H[6]]);});
            return {columns:['Tanggal Input','Nama Kebun','Rincian Alat','Jenis Alat','Type Unit','Total Pemakaian BBM'],rows:gs.map(g=>({cells:[U_.date(g.record[H[2]]),g.record[H[3]],g.record[H[4]],g.record[H[5]],g.record[H[6]],{value:decimal(g.n),type:'decimal',unit:'Liter'}]})),summary:{totalLiter,sourceCount:rows.length,groupCount:gs.length},charts:[]};
        }
        if(view==='BBM_DASHBOARD'){let trend=null;if(!f.date&&!f.month){const start=f.quarter?(Number(f.quarter)-1)*3+1:1,count=f.quarter?3:12;trend=Array.from({length:count},(_,i)=>{const month=String(start+i).padStart(2,'0');return {label:f.year+'-'+month,value:sum(rows.filter(r=>U_.date(r[H[2]]).slice(5,7)===month))};});}
            return {columns:[],rows:[],summary:{totalLiter,contributingReports:rows.filter(r=>r[H[12]]>0).length,sourceCount:rows.length},charts:[{kind:'bar',title:'Estimasi Kebutuhan BBM per Jenis Alat',unit:'Liter',data:byKind},{kind:'bar',title:'Estimasi Kebutuhan BBM per Rincian Alat',unit:'Liter',data:byDetail},...(trend?[{kind:'line',title:'Tren Estimasi Kebutuhan BBM per Bulan',unit:'Liter',data:trend}]:[])]};}
        const today=U_.today(p.now()),assets=db.MASTER_ALAT_KEBUN.filter(a=>{const k=U_.one(db.MASTER_KEBUN,'KODE_KEBUN',a.KODE_KEBUN),r=U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',k.KODE_REGIONAL);return a.BERLAKU_MULAI<=today&&(!a.TANGGAL_PENGHAPUSAN||today<a.TANGGAL_PENGHAPUSAN)&&scope(db,k.KODE_KEBUN,r.KODE_REGIONAL,r.KODE_CRO,f)&&ds.some(d=>d.NAMA_RINCIAN===a.RINCIAN);});
        const counts=conditions.map(label=>({label,value:rows.filter(r=>r[H[10]]===label).length})),assetKinds=Kinds_.map(label=>({label,value:assets.filter(a=>U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',a.RINCIAN).JENIS_ALAT===label).length}));
        if(view==='EXECUTIVE')return {columns:[],rows:[],summary:{totalLiter,assetsByKind:assetKinds,conditions:counts},charts:[{kind:'bar',title:'Jumlah Aset Saat Ini per Jenis Alat',unit:'aset',data:assetKinds},{kind:'bar',title:'Jumlah Laporan per Kondisi',unit:'laporan Selesai',data:counts}]};
        const matrix=ds.map(d=>({label:d.NAMA_RINCIAN,kind:d.JENIS_ALAT,color:d.WARNA_HEX,assets:assets.filter(a=>a.RINCIAN===d.NAMA_RINCIAN).length,values:conditions.map(k=>rows.filter(r=>r[H[4]]===d.NAMA_RINCIAN&&r[H[10]]===k).length)}));
        return {columns:['Rincian Alat','Jumlah Laporan Selesai',...conditions,'Lihat Data'],rows:matrix.map(d=>({rincian:d.label,kind:d.kind,cells:[d.label,d.values.reduce((a,b)=>a+b,0),...d.values,null]})),summary:{assetsByDetail:matrix.map(d=>({label:d.label,value:d.assets,color:d.color})),subtotals:Kinds_.map(kind=>({kind,values:conditions.map((_,i)=>matrix.filter(d=>d.kind===kind).reduce((n,d)=>n+d.values[i],0))})),total:rows.length},charts:[{kind:'stacked',title:'Jumlah Laporan Selesai per Rincian dan Kondisi',unit:'laporan Selesai',legend:conditions,data:matrix.map(d=>({label:d.label,values:d.values}))}]};
    }
    function revision(db,view){return db.VERSI_SUMBER.filter(r=>['LAPORAN','WILAYAH','RINCIAN','REFERENSI',...(['EXECUTIVE','ALAT_DASHBOARD'].includes(view)?['ASET']:[])].includes(r.DOMAIN)).map(r=>[r.DOMAIN,r.REVISION]);}
    function view(e,paging){return repo.locked(()=>{const {db,ctx}=load(e);U_.assert(p.cache,'RESULT_UNAVAILABLE');let d;
        if(paging){U_.keys(e.payload,['resultId','page']);U_.id(e.payload.resultId);const raw=p.cache.get('monitor:'+e.payload.resultId);U_.assert(raw,'RESULT_UNAVAILABLE');try{d=JSON.parse(raw);}catch(_){U_.fail('RESULT_UNAVAILABLE');}U_.assert(d.owner===ctx.a.ACCESS_ID&&d.session===ctx.session.SESSION_ID&&d.role===ctx.role,'FORBIDDEN');U_.assert(p.now()<d.expiresAt&&d.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');U_.assert(U_.canonical(d.revisions)===U_.canonical(revision(db,d.view)),'RESULT_STALE');}
        else {U_.keys(e.payload,['view','filters','pageSize']);validate(db,e.payload.view,e.payload.filters);U_.assert(Number.isInteger(e.payload.pageSize)&&e.payload.pageSize>=1&&e.payload.pageSize<=100,'INVALID_PAGE');d={resultId:'monitor-'+p.uuid(),view:e.payload.view,filters:e.payload.filters,pageSize:e.payload.pageSize,owner:ctx.a.ACCESS_ID,session:ctx.session.SESSION_ID,role:ctx.role,revisions:revision(db,e.payload.view),asOfDate:U_.date(U_.today(p.now())),fetchedAt:new Date(p.now()).toISOString(),expiresAt:Math.min(p.now()+600000,ctx.session.ABSOLUTE_EXPIRES_AT_MS,ctx.session.LAST_ACTIVITY_AT_MS+ctx.session.IDLE_LIMIT_MS)};}
        const all=project(db,d.view,d.filters),digest=c.hash(U_.canonical(all));if(paging)U_.assert(d.digest===digest,'RESULT_STALE');else {d.digest=digest;d.contextHash=c.hash(U_.canonical([d.view,d.filters,d.revisions]));p.cache.set('monitor:'+d.resultId,JSON.stringify(d),600);if(typeof CachePacket_==='function')CachePacket_(p,c).put('snapshot:'+d.resultId,{descriptor:d,all,references:referenceData(db)},600);}
        const page=paging?e.payload.page:1,total=all.rows.length;U_.assert(Number.isInteger(page)&&page>=1&&page<=Math.max(1,Math.ceil(total/d.pageSize)),'INVALID_PAGE');const out={...d,...all,references:referenceData(db),totalCount:total,page,rows:all.rows.slice((page-1)*d.pageSize,page*d.pageSize)};delete out.owner;delete out.session;delete out.role;delete out.digest;return out;
    });}
    function full(e){U_.keys(e.payload,['resultId']);return repo.locked(()=>{
        const access=repo.load([...auth.names,'META_SISTEM']);mut.ready(access);const ctx=auth.guard(access,e.sessionToken,['Admin','Viewer']);U_.id(e.payload.resultId);
        const packet=CachePacket_(p,c).get('snapshot:'+e.payload.resultId),d=packet.descriptor;
        U_.assert(d.owner===ctx.a.ACCESS_ID&&d.session===ctx.session.SESSION_ID&&d.role===ctx.role,'FORBIDDEN');
        U_.assert(views.includes(d.view)&&p.now()<d.expiresAt&&d.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');
        U_.assert(c.hash(U_.canonical(packet.all))===d.digest,'RESULT_UNAVAILABLE');
        return {...d,...packet.all,references:packet.references,totalCount:packet.all.rows.length};
    });}
    return {references,detail,full,load:e=>view(e,false),page:e=>view(e,true)};
}

/** Authenticated immutable artifacts; audit/receipt commit before any successful handoff. */
function Exports_(p,repo,c,auth,mut,monitoring) {
    const packets=CachePacket_(p,c),renderer=ReportRenderer_(),limit=1048576;
    function access(e){const db=repo.load([...new Set([...auth.names,...mut.names])]);mut.ready(db);return {db,ctx:auth.guard(db,e.sessionToken,['Admin','Viewer'])};}
    function request(e,format){U_.keys(e.payload,format==='PRINT'?['resultId']:['resultId','format']);U_.id(e.requestId);U_.id(e.payload.resultId);U_.assert(['XLSX','PDF','PRINT'].includes(format),'INVALID_FORMAT');return {...e,action:format==='PRINT'?'PRINT_PREPARED':'EXPORT_'+format,targetId:e.payload.resultId,expectedVersion:null,payload:{resultId:e.payload.resultId,format}};}
    function artifact(id,ctx){const a=packets.get('artifact:'+id);U_.assert(a.owner===ctx.a.ACCESS_ID&&a.session===ctx.session.SESSION_ID&&a.role===ctx.role,'FORBIDDEN');U_.assert(p.now()<a.expiresAt,'RESULT_EXPIRED');return a;}
    function publicArtifact(a){const {data,owner,session,role,requestId,...out}=a;return out;}
    function attempt(e,print){const format=print?'PRINT':e.payload.format,re=request(e,format),start=p.now();
        const first=repo.locked(()=>{const {db,ctx}=access(e),hash=mut.identity(re,ctx.a.ACCESS_ID),prior=mut.prior(db,re,ctx.a.ACCESS_ID,hash,null);return {ctx,hash,prior};});
        if(first.prior&&first.prior.outcome==='REJECTED_NO_COMMIT')U_.fail(first.prior.code);
        if(first.prior)return {...publicArtifact(artifact(first.prior.artifactId,first.ctx)),replayed:true};
        const full=monitoring.full({...e,payload:{resultId:e.payload.resultId}}),model=renderer.model(full);model.logo=p.reportLogo||null;if(p.config.environment==='TEST_DUMMY')model.title+=' — DATA DUMMY';
        U_.assert(full.totalCount<=(format==='XLSX'?1000:200)&&model.sections.every(s=>s.rows.length<=(format==='XLSX'?1000:200)),'EXPORT_TOO_LARGE');
        U_.assert(p.files,'SERVICE_UNAVAILABLE');let bytes,mime;
        try { if(format==='XLSX'){bytes=p.files.xlsx(renderer.xlsx(model));mime='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';}
        else {const html=renderer.print(model);bytes=format==='PDF'?p.files.pdf(html):p.utf8(html);mime=format==='PDF'?'application/pdf':'text/html';} } catch(err){if(err.safeCode)throw err;U_.fail('RENDER_FAILED');}
        U_.assert(bytes.length>0&&bytes.length<=limit&&p.now()-start<240000,'EXPORT_TOO_LARGE');
        const encoded=p.files.base64(bytes),id=p.uuid(),hash=Array.from(p.crypto.sha(bytes),n=>n.toString(16).padStart(2,'0')).join(''),chunks=[];
        for(let i=0;i<encoded.length;i+=48000)chunks.push(encoded.slice(i,i+48000));
        const a={artifactId:id,requestId:e.requestId,resultId:full.resultId,format,mime,fileName:full.view+'.'+(format==='XLSX'?'xlsx':format==='PDF'?'pdf':'html'),bytes:bytes.length,sha256:hash,chunkCount:chunks.length,fetchedAt:full.fetchedAt,rows:full.totalCount,expiresAt:full.expiresAt,owner:first.ctx.a.ACCESS_ID,session:first.ctx.session.SESSION_ID,role:first.ctx.role,data:chunks};
        U_.assert(packets.put('artifact:'+id,a,600),'EXPORT_TOO_LARGE');
        return repo.locked(()=>{const {db,ctx}=access(e),prior=mut.prior(db,re,ctx.a.ACCESS_ID,first.hash,null);if(prior)return {...publicArtifact(artifact(prior.artifactId,ctx)),replayed:true};
            U_.assert(p.now()<a.expiresAt&&full.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');artifact(id,ctx);
            const r=mut.receipt(db,re,ctx,{artifactId:id},first.hash,null);
            mut.audit(db,ctx,re.action,full.view,e.requestId,'Berhasil',{resultId:full.resultId,format,rows:full.totalCount,fetchedAt:full.fetchedAt,stage:format==='PRINT'?'HALAMAN_CETAK_DISIAPKAN':'FILE_DISIAPKAN'},r.event);
            mut.finish(db,['LOG']);return {...publicArtifact(a),replayed:false};});
    }
    function prepare(e,print){try{return attempt(e,print);}catch(err){
        if(!['EXPORT_TOO_LARGE','RENDER_FAILED'].includes(err.safeCode))throw err;
        const re=request(e,print?'PRINT':e.payload.format);
        return repo.locked(()=>{const {db,ctx}=access(e),hash=mut.identity(re,ctx.a.ACCESS_ID),prior=mut.prior(db,re,ctx.a.ACCESS_ID,hash,null);if(prior)return prior;
            const r=mut.receipt(db,re,ctx,{code:err.safeCode},hash,null,'REJECTED_NO_COMMIT');mut.audit(db,ctx,re.action,re.targetId,e.requestId,err.safeCode==='RENDER_FAILED'?'Gagal':'Ditolak',{code:err.safeCode,stage:'KELUARAN_TIDAK_DISIAPKAN'},r.event);mut.finish(db,['LOG']);return r.value;});
    }}
    function chunk(e){U_.keys(e.payload,['artifactId','index']);return repo.locked(()=>{const {db,ctx}=access(e);U_.id(e.payload.artifactId);const a=artifact(e.payload.artifactId,ctx);const receipt=U_.one(db.HASIL_KIRIMAN,'REQUEST_ID',a.requestId,true);U_.assert(receipt&&receipt.OUTCOME==='COMMITTED'&&receipt.ACTOR_ACCESS_ID===ctx.a.ACCESS_ID,'RESULT_UNAVAILABLE');let proof;try{proof=JSON.parse(receipt.RESULT_JSON);}catch(_){U_.fail('INTEGRITY_ERROR');}U_.assert(proof.artifactId===a.artifactId,'INTEGRITY_ERROR');U_.assert(Number.isInteger(e.payload.index)&&e.payload.index>=0&&e.payload.index<a.chunkCount,'INVALID_CHUNK');return {artifactId:a.artifactId,index:e.payload.index,data:a.data[e.payload.index]};});}
    return {export:e=>prepare(e,false),print:e=>prepare(e,true),chunk};
}

/** Admin-only append-only audit viewer; no export, mutation, retention or repair interface. */
function ActivityLog_(p,repo,c,auth,mut) {
    const packets=CachePacket_(p,c);
    function access(e){const db=repo.load([...auth.names,'META_SISTEM']);mut.ready(db);return auth.guard(db,e.sessionToken,['Admin']);}
    function safeDetail(row){let detail;try{detail=JSON.parse(row.DETAIL_JSON);}catch(_){U_.fail('INTEGRITY_ERROR');}
        // Only business summaries emitted by our services; reject sensitive keys recursively.
        const check=v=>{if(v&&typeof v==='object')for(const [k,x]of Object.entries(v)){U_.assert(!/password|token|secret|salt|credential.*hash|sessionKey|requestKey/i.test(k),'INTEGRITY_ERROR');check(x);}};check(detail);
        return {eventId:row.EVENT_ID,time:row.EVENT_AT_MS,actor:row.ACTOR_VERIFIED?row.ACTOR_LABEL:'Belum terverifikasi',role:row.ACTOR_VERIFIED?row.ROLE:null,targetKebun:row.TARGET_KEBUN,activity:row.ACTIVITY,module:row.MODULE,targetId:row.TARGET_ID,outcome:row.OUTCOME,detail};
    }
    function load(e){U_.keys(e.payload,['filters','pageSize']);return repo.locked(()=>{const ctx=access(e),db=repo.load(['ACTIVITY_LOG','MASTER_KEBUN']),f=e.payload.filters;U_.keys(f,['from','to','role','activity','kebun']);const from=U_.day(f.from),to=U_.day(f.to);U_.assert(from<=to&&['','Admin','Viewer','User Kebun'].includes(f.role)&&typeof f.activity==='string'&&typeof f.kebun==='string','INVALID_FILTER');U_.assert(!f.kebun||db.MASTER_KEBUN.some(k=>k.KODE_KEBUN===f.kebun),'INVALID_FILTER');db.ACTIVITY_LOG.forEach(r=>U_.assert(Number.isSafeInteger(r.EVENT_AT_MS)&&typeof r.ACTOR_VERIFIED==='boolean'&&(!r.ACTOR_VERIFIED||['Admin','Viewer','User Kebun'].includes(r.ROLE))&&typeof r.ACTIVITY==='string'&&typeof r.MODULE==='string'&&['Berhasil','Ditolak','Gagal'].includes(r.OUTCOME),'INTEGRITY_ERROR'));const activities=[...new Set(db.ACTIVITY_LOG.map(r=>r.ACTIVITY))].sort();U_.assert(!f.activity||activities.includes(f.activity),'INVALID_FILTER');U_.assert(Number.isInteger(e.payload.pageSize)&&e.payload.pageSize>0&&e.payload.pageSize<=100,'INVALID_PAGE');
        const rows=db.ACTIVITY_LOG.filter(r=>{const day=U_.today(r.EVENT_AT_MS);return day>=from&&day<=to&&(!f.role||r.ACTOR_VERIFIED&&r.ROLE===f.role)&&(!f.activity||r.ACTIVITY===f.activity)&&(!f.kebun||r.TARGET_KEBUN===f.kebun);}).sort((a,b)=>b.EVENT_AT_MS-a.EVENT_AT_MS||(a.EVENT_ID<b.EVENT_ID?-1:a.EVENT_ID>b.EVENT_ID?1:0)).map(r=>{const d=safeDetail(r);return {eventId:d.eventId,time:d.time,actor:d.actor,role:d.role,targetKebun:d.targetKebun,activity:d.activity,module:d.module,outcome:d.outcome};});
        const d={resultId:'log-'+p.uuid(),owner:ctx.a.ACCESS_ID,session:ctx.session.SESSION_ID,filters:f,pageSize:e.payload.pageSize,fetchedAt:new Date(p.now()).toISOString(),expiresAt:Math.min(p.now()+600000,ctx.session.ABSOLUTE_EXPIRES_AT_MS,ctx.session.LAST_ACTIVITY_AT_MS+ctx.session.IDLE_LIMIT_MS),rows,activities,kebun:db.MASTER_KEBUN.map(k=>({code:k.KODE_KEBUN,name:k.NAMA_KEBUN})),today:U_.date(U_.today(p.now()))};U_.assert(packets.put(d.resultId,d,600,4194304),'RESULT_UNAVAILABLE');return page(d,1);
    });}
    function page(d,n){U_.assert(Number.isInteger(n)&&n>0&&n<=Math.max(1,Math.ceil(d.rows.length/d.pageSize)),'INVALID_PAGE');const {owner,session,...out}=d;return {...out,totalCount:d.rows.length,page:n,rows:d.rows.slice((n-1)*d.pageSize,n*d.pageSize)};}
    function next(e){U_.keys(e.payload,['resultId','page']);return repo.locked(()=>{const ctx=access(e);U_.id(e.payload.resultId);const d=packets.get(e.payload.resultId);U_.assert(d.owner===ctx.a.ACCESS_ID&&d.session===ctx.session.SESSION_ID,'FORBIDDEN');U_.assert(p.now()<d.expiresAt,'RESULT_EXPIRED');return page(d,e.payload.page);});}
    function detail(e){U_.keys(e.payload,['eventId']);return repo.locked(()=>{access(e);U_.id(e.payload.eventId);return safeDetail(U_.one(repo.load(['ACTIVITY_LOG']).ACTIVITY_LOG,'EVENT_ID',e.payload.eventId));});}
    return {load,page:next,detail};
}

/** Service orchestration. Dependencies are injected only by private server factories. */
function AppCore_(p) {
    const repo = Repo_(p), c = Crypto_(p), auth = Auth_(p, repo, c), mut = Mutation_(p, repo, c), master = Masters_(p, repo, c, auth);
    const tables = [...new Set([...auth.names, ...mut.names, 'LOGIN_LIMIT'])];
    function load(extra) { const db = repo.load([...new Set(tables.concat(extra || []))]); mut.ready(db); U_.unique(db.ACCESS_GLOBAL, ['ROLE']); U_.unique(db.ACCESS_KEBUN, ['KODE_KEBUN']); U_.assert(db.ACCESS_GLOBAL.filter(a => a.ROLE === 'Admin').length === 1 && db.ACCESS_GLOBAL.every(a => ['Admin', 'Viewer'].includes(a.ROLE) && a.STATUS_AKSES === 'Aktif'), 'INTEGRITY_ERROR'); db.MASTER_KEBUN.forEach(k => { U_.assert(db.ACCESS_KEBUN.some(a => a.KODE_KEBUN === k.KODE_KEBUN) && db.MASTER_REGIONAL.some(r => r.KODE_REGIONAL === k.KODE_REGIONAL), 'INTEGRITY_ERROR'); }); return db; }
    function envelope(e) { U_.keys(e, ['protocolVersion', 'callId', 'sessionToken', 'requestId', 'action', 'targetId', 'expectedVersion', 'payload', 'confirmation'], ['protocolVersion', 'callId', 'payload']); U_.assert(e.protocolVersion === 1 && typeof e.callId === 'string' && e.callId.length <= 100 && U_.canonical(e).length <= 65536, 'INVALID_REQUEST'); U_.assert(U_.object(e.payload), 'INVALID_REQUEST'); return e; }
    function mutationEnvelope(e) { U_.id(e.requestId); U_.assert(e.targetId === null || typeof e.targetId === 'string', 'INVALID_REQUEST'); master.validate(e); U_.assert(e.action.endsWith('_CREATE') ? e.targetId === null : typeof e.targetId === 'string' && e.targetId.length > 0, 'INVALID_REQUEST'); }
    function confirmation(e, hash) {
        if (!e.action.endsWith('_CREATE')) {
            U_.keys(e.confirmation, ['kind', 'payloadDigest']);
            U_.assert(e.confirmation.kind === e.action && e.confirmation.payloadDigest === hash, 'CONFIRMATION_REQUIRED');
        }
    }
    function mutateAttempt(e, accessOnly) {
        mutationEnvelope(e);
        U_.assert(accessOnly ? ['VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'].includes(e.action) : !['VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'].includes(e.action), 'ACTION_NOT_ALLOWED');
        const initial = repo.locked(() => {
            const db = load(master.names), ctx = auth.guard(db, e.sessionToken, ['Admin']), hash = mut.identity(e, ctx.a.ACCESS_ID), secret = master.credentialActions.includes(e.action) ? mut.secretMac(e, ctx.a.ACCESS_ID) : null;
            confirmation(e, hash);
            const old = mut.prior(db, e, ctx.a.ACCESS_ID, hash, secret);
            if (old)
                return { old };
            let target = null;
            if (e.action === 'ADMIN_CHANGE_PASSWORD') {
                target = ctx.a;
                U_.assert(e.targetId === target.ACCESS_ID && e.expectedVersion === target.VERSION, 'VERSION_CONFLICT');
            }
            return { ctx, hash, secret, target, salt: master.credentialActions.includes(e.action) ? c.randomLocked(16) : null };
        });
        if (initial.old)
            return initial.old;
        let prepared = null;
        if (initial.salt) {
            const v = e.payload;
            U_.password(v.password, v.confirmation, [e.targetId, v.code, 'Admin', 'Viewer', 'Agrinas Palma Nusantara']);
            if (e.action === 'ADMIN_CHANGE_PASSWORD') {
                U_.assert(typeof v.oldPassword === 'string' && [...v.oldPassword].length <= 64 && c.verify(v.oldPassword, initial.target), 'OLD_PASSWORD_INVALID');
                U_.assert(v.oldPassword !== v.password, 'PASSWORD_UNCHANGED');
            }
            prepared = c.credential(v.password, initial.salt);
        }
        return repo.locked(() => {
            const db = load(master.names.concat(e.action.startsWith('ASSET_') && e.action !== 'ASSET_CREATE' ? ['DATA_MONITORING_ALAT_BERAT', 'RELASI_LAPORAN_ASET', 'META_LAPORAN'] : [])), ctx = auth.guard(db, e.sessionToken, ['Admin']);
            const prior = mut.prior(db, e, ctx.a.ACCESS_ID, initial.hash, initial.secret);
            if (prior)
                return prior;
            const applied = master.apply(db, e, ctx, prepared), receipt = mut.receipt(db, e, ctx, applied.result, initial.hash, initial.secret);
            mut.audit(db, ctx, e.action, applied.result.targetId, e.requestId, 'Berhasil', applied.detail, receipt.event, applied.targetKebun);
            mut.finish(db, applied.domains.concat('LOG'));
            return receipt.value;
        });
    }
    function mutate(e, accessOnly) {
        try {
            return mutateAttempt(e, accessOnly);
        }
        catch (err) {
            if (!err.safeCode || ['COMMIT_UNKNOWN', 'RNG_UNAVAILABLE', 'RNG_RESEED_REQUIRED', 'REQUEST_REUSE_MISMATCH'].includes(err.safeCode) || /^(SESSION|ACCESS_INACTIVE|REGIONAL_INACTIVE|KEBUN_INACTIVE|FORBIDDEN|INVALID_REQUEST|ACTION_NOT_ALLOWED)/.test(err.safeCode))
                throw err;
            // Fresh plan: discard any uncommitted partial plan from rejected validation.
            return repo.locked(() => {
                const db = load(), ctx = auth.guard(db, e.sessionToken, ['Admin']), hash = mut.identity(e, ctx.a.ACCESS_ID), secret = master.credentialActions.includes(e.action) ? mut.secretMac(e, ctx.a.ACCESS_ID) : null;
                const prior = mut.prior(db, e, ctx.a.ACCESS_ID, hash, secret);
                if (prior)
                    return prior;
                const r = mut.receipt(db, e, ctx, { code: err.safeCode, field: err.field || null }, hash, secret, 'REJECTED');
                mut.audit(db, ctx, e.action, e.targetId, e.requestId, 'Ditolak', { code: err.safeCode }, r.event);
                mut.finish(db, ['LOG']);
                return r.value;
            });
        }
    }
    function findLogin(db, v) {
        if (v.path === 'GLOBAL') {
            U_.assert(['Admin', 'Viewer'].includes(v.role) && v.regional === null && v.kebun === null, 'INVALID_LOGIN');
            U_.unique(db.ACCESS_GLOBAL, ['ROLE']);
            return U_.one(db.ACCESS_GLOBAL, 'ROLE', v.role, true);
        }
        U_.assert(v.path === 'KEBUN' && v.role === null && typeof v.regional === 'string' && typeof v.kebun === 'string', 'INVALID_LOGIN');
        const k = U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', v.kebun, true);
        return k && k.KODE_REGIONAL === v.regional ? U_.one(db.ACCESS_KEBUN, 'KODE_KEBUN', v.kebun, true) : null;
    }
    function login(e) {
        const v = e.payload;
        U_.keys(v, ['path', 'role', 'regional', 'kebun', 'password', 'remember', 'loginAttemptId']);
        U_.id(v.loginAttemptId);
        U_.assert(typeof v.password === 'string' && [...v.password].length >= 1 && [...v.password].length <= 64 && typeof v.remember === 'boolean', 'INVALID_LOGIN');
        const le = { action: 'LOGIN', requestId: v.loginAttemptId, targetId: null, expectedVersion: null, payload: v }, hash = mut.identity(le, null), secret = mut.secretMac(le, null);
        const initial = repo.locked(() => {
            const db = load(), a = findLogin(db, v), prior = mut.prior(db, le, null, hash, secret);
            if (prior && prior.code !== 'LOGIN_OK')
                return { result: prior };
            const limit = a ? U_.one(db.LOGIN_LIMIT, 'ACCESS_ID', a.ACCESS_ID) : null;
            return { a, prior, blocked: !!limit && limit.BLOCKED_UNTIL_MS !== null && p.now() < limit.BLOCKED_UNTIL_MS };
        });
        if (initial.result)
            return initial.result;
        // Verification deliberately outside the ScriptLock. No credentials are logged.
        let verified = false;
        if (!initial.blocked) {
            if (initial.a)
                verified = c.verify(v.password, initial.a);
            else
                c.credential(v.password, '00'.repeat(16));
        }
        return repo.locked(() => {
            const db = load(), a = findLogin(db, v), prior = mut.prior(db, le, null, hash, secret);
            const changed = (a ? a.CREDENTIAL_REV : null) !== (initial.a ? initial.a.CREDENTIAL_REV : null) || (a ? a.ACCESS_ID : null) !== (initial.a ? initial.a.ACCESS_ID : null);
            if (prior) {
                U_.assert(!changed && verified && prior.code === 'LOGIN_OK', 'LOGIN_FAILED');
                const s = U_.one(db.SESSIONS, 'SESSION_ID', prior.sessionId);
                const ctx = auth.guard(db, auth.publicSession(s, auth.context(db, a)).sessionToken);
                return Object.assign({}, prior, auth.publicSession(s, ctx));
            }
            const limit = a ? U_.one(db.LOGIN_LIMIT, 'ACCESS_ID', a.ACCESS_ID) : null, now = p.now();
            let code = 'LOGIN_FAILED', ctx = null, s = null;
            if (changed)
                code = 'LOGIN_RETRY';
            else if (limit && limit.BLOCKED_UNTIL_MS !== null && now < limit.BLOCKED_UNTIL_MS)
                code = 'LOGIN_PAUSED';
            else if (initial.blocked)
                code = 'LOGIN_RETRY';
            else if (verified) {
                ctx = auth.context(db, a);
                try {
                    auth.active(ctx);
                    code = 'LOGIN_OK';
                }
                catch (err) {
                    code = err.safeCode || 'LOGIN_FAILED';
                }
                if (code === 'LOGIN_OK') {
                    limit.FAILURE_COUNT = 0;
                    limit.BLOCKED_UNTIL_MS = null;
                    s = auth.issue(db, ctx, v.remember);
                }
            }
            else if (limit) {
                if (limit.BLOCKED_UNTIL_MS !== null && now >= limit.BLOCKED_UNTIL_MS) {
                    limit.FAILURE_COUNT = 0;
                    limit.BLOCKED_UNTIL_MS = null;
                }
                limit.FAILURE_COUNT++;
                if (limit.FAILURE_COUNT >= 5)
                    limit.BLOCKED_UNTIL_MS = now + 300000;
            }
            if (limit) {
                limit.VERSION++;
                limit.UPDATED_AT_MS = now;
                db.put('LOGIN_LIMIT', limit);
            }
            // Attempt receipt is intentionally unverified: possession of an attempt ID gives no session.
            const r = mut.receipt(db, le, null, { code, sessionId: s ? s.SESSION_ID : null }, hash, secret, code === 'LOGIN_OK' ? 'COMMITTED' : 'REJECTED');
            const actor = code === 'LOGIN_OK' ? Object.assign(ctx, { label: ctx.role === 'User Kebun' ? 'User Kebun — ' + ctx.kebun.KODE_KEBUN : ctx.role }) : null;
            mut.audit(db, actor, 'LOGIN', a ? a.ACCESS_ID : null, le.requestId, code === 'LOGIN_OK' ? 'Berhasil' : 'Gagal', { code, attemptedRole: v.role || 'User Kebun', targetKebun: v.kebun }, r.event);
            mut.finish(db, ['LOG']);
            return s ? Object.assign({}, r.value, auth.publicSession(s, ctx)) : r.value;
        });
    }
    function session(e, touch) {
        U_.keys(e.payload, []);
        return repo.locked(() => {
            const db = load(), ctx = auth.guard(db, e.sessionToken), s = ctx.session;
            if (touch && p.now() - s.LAST_ACTIVITY_AT_MS >= 60000) {
                s.LAST_ACTIVITY_AT_MS = p.now();
                db.put('SESSIONS', s);
                mut.finish(db, []);
            }
            return { role: ctx.role, kebun: ctx.kebun ? { code: ctx.kebun.KODE_KEBUN, name: ctx.kebun.NAMA_KEBUN } : null, absoluteExpiresAt: s.ABSOLUTE_EXPIRES_AT_MS, idleExpiresAt: s.LAST_ACTIVITY_AT_MS + s.IDLE_LIMIT_MS };
        });
    }
    function logout(e, capability) {
        U_.keys(e.payload, capability ? ['logoutCapability'] : ['confirmed']);
        if (!capability)
            U_.assert(e.payload.confirmed === true, 'CONFIRMATION_REQUIRED');
        return repo.locked(() => {
            const db = load();
            let s, ctx = null;
            if (capability) {
                s = auth.fromToken(db, e.payload.logoutCapability, 'logout');
                U_.assert(p.now() < s.ABSOLUTE_EXPIRES_AT_MS, 'SESSION_EXPIRED');
                // Verified capability identifies its session; this grants no data access.
                ctx = auth.context(db, auth.access(db, s.ACCESS_ID));
                ctx.label = ctx.role === 'User Kebun' ? 'User Kebun — ' + ctx.kebun.KODE_KEBUN : ctx.role;
            }
            else {
                ctx = auth.guard(db, e.sessionToken);
                s = ctx.session;
            }
            if (s.LOGOUT_EVENT_ID)
                return { revoked: true, replayed: true };
            s.REVOKED_AT_MS = p.now();
            s.LOGOUT_EVENT_ID = p.uuid();
            db.put('SESSIONS', s);
            mut.audit(db, ctx, 'LOGOUT', s.SESSION_ID, null, 'Berhasil', {}, s.LOGOUT_EVENT_ID);
            mut.finish(db, ['LOG']);
            return { revoked: true, replayed: false };
        });
    }
    const safeFields = { CRO: ['KODE_CRO', 'NOMOR_CRO', 'VERSION'], REGIONAL: ['KODE_REGIONAL', 'NAMA_REGIONAL', 'KODE_CRO', 'STATUS_WILAYAH', 'VERSION'], KEBUN: ['KODE_KEBUN', 'NAMA_KEBUN', 'KODE_REGIONAL', 'STATUS_WILAYAH', 'VERSION'], RINCIAN: ['NAMA_RINCIAN', 'JENIS_ALAT', 'WARNA_HEX', 'URUTAN_DALAM_JENIS', 'VERSION'], ASSET: ['ID_MASTER_ALAT', 'KODE_KEBUN', 'RINCIAN', 'TYPE_UNIT', 'BERLAKU_MULAI', 'TANGGAL_PENGHAPUSAN', 'VERSION'] };
    function masterRead(e) {
        U_.keys(e.payload, ['domain', 'regional', 'kebun', 'rincian', 'page', 'pageSize']);
        const v = e.payload;
        U_.assert(Object.hasOwn(safeFields, v.domain) && Number.isSafeInteger(v.page) && v.page >= 1 && Number.isSafeInteger(v.pageSize) && v.pageSize >= 1 && v.pageSize <= 100, 'INVALID_REQUEST');
        return repo.locked(() => {
            const db = load(master.names);
            auth.guard(db, e.sessionToken, ['Admin']);
            let source = db[{ CRO: 'MASTER_CRO', REGIONAL: 'MASTER_REGIONAL', KEBUN: 'MASTER_KEBUN', RINCIAN: 'MASTER_RINCIAN_ALAT', ASSET: 'MASTER_ALAT_KEBUN' }[v.domain]];
            if (v.domain === 'ASSET') {
                source = source.filter(r => !r.TANGGAL_PENGHAPUSAN || U_.today(p.now()) < r.TANGGAL_PENGHAPUSAN);
                if (v.kebun !== null)
                    source = source.filter(r => r.KODE_KEBUN === v.kebun);
                if (v.rincian !== null)
                    source = source.filter(r => r.RINCIAN === v.rincian);
                if (v.regional !== null)
                    source = source.filter(r => U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', r.KODE_KEBUN).KODE_REGIONAL === v.regional);
            }
            if (v.domain === 'KEBUN' && v.regional !== null)
                source = source.filter(r => r.KODE_REGIONAL === v.regional);
            source = source.slice().sort((a, b) => v.domain === 'CRO' ? a.NOMOR_CRO - b.NOMOR_CRO : v.domain === 'RINCIAN' ? (Kinds_.indexOf(a.JENIS_ALAT) - Kinds_.indexOf(b.JENIS_ALAT) || a.URUTAN_DALAM_JENIS - b.URUTAN_DALAM_JENIS) : String(a[safeFields[v.domain][0]]).localeCompare(String(b[safeFields[v.domain][0]]), 'id'));
            const count = source.filter(r => r.BERLAKU_MULAI <= U_.today(p.now()) && (!r.TANGGAL_PENGHAPUSAN || U_.today(p.now()) < r.TANGGAL_PENGHAPUSAN)).length;
            const rows = source.slice((v.page - 1) * v.pageSize, v.page * v.pageSize).map(r => {
                const out = {};
                safeFields[v.domain].forEach(k => out[k] = r[k]);
                if (v.domain === 'KEBUN') {
                    const a = U_.one(db.ACCESS_KEBUN, 'KODE_KEBUN', r.KODE_KEBUN);
                    out.access = { id: a.ACCESS_ID, status: a.STATUS_AKSES, version: a.VERSION };
                }
                if (v.domain === 'ASSET') {
                    const k = U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', r.KODE_KEBUN), reg = U_.one(db.MASTER_REGIONAL, 'KODE_REGIONAL', k.KODE_REGIONAL), d = U_.one(db.MASTER_RINCIAN_ALAT, 'NAMA_RINCIAN', r.RINCIAN);
                    Object.assign(out, { regional: reg.KODE_REGIONAL, kebunName: k.NAMA_KEBUN, kind: d.JENIS_ALAT, start: U_.date(r.BERLAKU_MULAI), end: r.TANGGAL_PENGHAPUSAN ? U_.date(r.TANGGAL_PENGHAPUSAN) : null });
                }
                return out;
            });
            return { rows, totalCount: source.length, assetCountToday: v.domain === 'ASSET' ? count : null, page: v.page, pageSize: v.pageSize, revisions: db.VERSI_SUMBER.map(r => [r.DOMAIN, r.REVISION]) };
        });
    }
    function settings(e) { U_.keys(e.payload, []); return repo.locked(() => { const db = load(); auth.guard(db, e.sessionToken, ['Admin']); U_.unique(db.ACCESS_GLOBAL, ['ROLE']); return { accounts: db.ACCESS_GLOBAL.map(a => ({ id: a.ACCESS_ID, role: a.ROLE, version: a.VERSION })), canCreateViewer: !db.ACCESS_GLOBAL.some(a => a.ROLE === 'Viewer') }; }); }
    function inputReferences(e) { U_.keys(e.payload, ['date', 'rincian']); const date = U_.day(e.payload.date); U_.assert(date <= U_.today(p.now()), 'FUTURE_DATE'); return repo.locked(() => { const db = load(['MASTER_RINCIAN_ALAT', 'MASTER_ALAT_KEBUN']), ctx = auth.guard(db, e.sessionToken, ['User Kebun']); const details = db.MASTER_RINCIAN_ALAT.slice().sort((a, b) => Kinds_.indexOf(a.JENIS_ALAT) - Kinds_.indexOf(b.JENIS_ALAT) || a.URUTAN_DALAM_JENIS - b.URUTAN_DALAM_JENIS); const assets = db.MASTER_ALAT_KEBUN.filter(a => a.KODE_KEBUN === ctx.kebun.KODE_KEBUN && a.RINCIAN === e.payload.rincian && a.BERLAKU_MULAI <= date && (!a.TANGGAL_PENGHAPUSAN || date < a.TANGGAL_PENGHAPUSAN)); return { details: details.map(d => ({ name: d.NAMA_RINCIAN, kind: d.JENIS_ALAT, color: d.WARNA_HEX })), assets: assets.map(a => ({ id: a.ID_MASTER_ALAT, type: a.TYPE_UNIT })) }; }); }
    function options(e) { U_.keys(e.payload, ['regional']); return repo.locked(() => { const db = repo.load(['MASTER_REGIONAL', 'MASTER_KEBUN', 'META_SISTEM']); mut.ready(db); return { regions: db.MASTER_REGIONAL.map(r => ({ code: r.KODE_REGIONAL, name: r.NAMA_REGIONAL })), estates: db.MASTER_KEBUN.filter(k => k.KODE_REGIONAL === e.payload.regional).map(k => ({ code: k.KODE_KEBUN, name: k.NAMA_KEBUN, regional: k.KODE_REGIONAL })) }; }); }
    function status(e) { U_.keys(e.payload, ['requestId']); return repo.locked(() => { const db = load(), ctx = auth.guard(db, e.sessionToken), r = U_.one(db.HASIL_KIRIMAN, 'REQUEST_ID', e.payload.requestId, true); U_.assert(!r || r.ACTOR_ACCESS_ID === ctx.a.ACCESS_ID, 'FORBIDDEN'); return r ? JSON.parse(r.RESULT_JSON) : { outcome: 'UNRESOLVED', retryMode: 'VERIFY_ONLY' }; }); }
    const reports = () => Reports_(p, repo, c, auth, mut);
    const monitoring = () => Monitoring_(p, repo, c, auth, mut);
    const exports = () => Exports_(p, repo, c, auth, mut, monitoring());
    const log = () => ActivityLog_(p, repo, c, auth, mut);
    const routes = { apiExport: e => exports().export(e), apiPrint: e => exports().print(e), apiExportChunk: e => exports().chunk(e), apiLogLoad: e => log().load(e), apiLogPage: e => log().page(e), apiLogDetail: e => log().detail(e), apiMonitoringReferences: e => monitoring().references(e), apiReportDetail: e => monitoring().detail(e), apiReportForEdit: e => reports().get(e), apiReportForDelete: e => reports().get(e), apiMutateReport: e => reports().mutate(e), apiLoadView: e => ['USER_MONITORING','USER_REKAP'].includes(e.payload.view) ? reports().load(e) : monitoring().load(e), apiPage: e => typeof e.payload.resultId === 'string' && e.payload.resultId.startsWith('monitor-') ? monitoring().page(e) : reports().page(e), apiLogin: login, apiLoginOptions: options, apiSession: e => session(e, false), apiActivity: e => session(e, true), apiLogout: e => logout(e, false), apiCompleteLogout: e => logout(e, true), apiMasterRead: masterRead, apiMasterMutate: e => mutate(e, false), apiAccessSettings: settings, apiAccessMutate: e => mutate(e, true), apiInputReferences: inputReferences, apiMutationStatus: status };
    function call(name, e) {
        const callId = e && typeof e.callId === 'string' ? e.callId.slice(0, 100) : null;
        let routeStarted = false;
        try {
            envelope(e);
            U_.assert(Object.hasOwn(routes, name), 'ACTION_NOT_ALLOWED');
            routeStarted = true;
            const data = routes[name](e);
            if (name !== 'apiLogin' && data && ['REJECTED', 'REJECTED_NO_COMMIT'].includes(data.outcome))
                U_.fail(data.code || 'MUTATION_REJECTED', data.field);
            return { ok: true, callId, serverTimeISO: new Date(p.now()).toISOString(), data, error: null };
        }
        catch (err) {
            const code = err.safeCode || 'INTERNAL_ERROR';
            // A provider can throw on lock exit after revocation/audit committed.
            // Unexpected mutation failures cannot prove absence of a commit.
            const unknown = code === 'COMMIT_UNKNOWN' || (routeStarted &&
                ['apiLogout', 'apiCompleteLogout', 'apiMutateReport', 'apiExport', 'apiPrint', 'apiAccessMutate', 'apiMasterMutate'].includes(name) && code === 'INTERNAL_ERROR');
            return { ok: false, callId, serverTimeISO: new Date(p.now()).toISOString(), data: null, error: { code, message: code, fieldErrors: err.field ? { [err.field]: code } : {}, retryMode: unknown || code === 'RNG_UNAVAILABLE' ? 'VERIFY_ONLY' : 'CORRECT_OR_RELOAD', outcome: unknown ? 'UNKNOWN' : 'NOT_COMMITTED' } };
        }
    }
    return { call };
}

/** Google-only adapter. Config stays in private Script Properties, never HTML. */
function GooglePorts_() {
    const props = PropertiesService.getScriptProperties(), raw = props.getProperty('APN_PRIVATE_CONFIG');
    let config;
    try {
        config = JSON.parse(raw);
    }
    catch (e) {
        U_.fail('CONFIG_UNAVAILABLE');
    }
    U_.assert(config && ['TEST_DUMMY', 'TEST_OFFICIAL'].includes(config.environment) && config.scriptId === ScriptApp.getScriptId() && typeof config.spreadsheetId === 'string' && typeof config.owner === 'string', 'TARGET_MISMATCH');
    // No LAB/legacy target is compiled into this application.
    const ss = SpreadsheetApp.openById(config.spreadsheetId);
    U_.assert(ss.getId() === config.spreadsheetId, 'TARGET_MISMATCH');
    let schemaVerified = false;
    const p = { config, now: () => Date.now(), uuid: () => Utilities.getUuid(), utf8: s => Uint8Array.from(Utilities.newBlob(s).getBytes(), b => (b + 256) % 256),
        crypto: { sha: b => APN_NOBLE_.sha256(b), hmac: (k, b) => APN_NOBLE_.hmac(APN_NOBLE_.sha256, k, b), kdf: (pw, s, c, n) => APN_NOBLE_.pbkdf2(APN_NOBLE_.sha256, pw, s, { c, dkLen: n }) },
        reportLogo: typeof AppLogo_ === 'string' ? AppLogo_ : null,
        files: {
            base64: bytes => Utilities.base64Encode(Array.from(bytes, b => b > 127 ? b - 256 : b)),
            xlsx: parts => Uint8Array.from(Utilities.zip(Object.keys(parts).map(name => Utilities.newBlob(parts[name], 'application/xml', name)), 'Report.xlsx').getBytes(), b => (b + 256) % 256),
            pdf: html => Uint8Array.from(HtmlService.createHtmlOutput(html).getAs('application/pdf').getBytes(), b => (b + 256) % 256)
        },
        cache: { get: k => CacheService.getScriptCache().get(k), set: (k, v, ttl) => CacheService.getScriptCache().put(k, v, ttl) },
        props: { get: k => props.getProperty(k), set: (k, v) => props.setProperty(k, v), remove: k => props.deleteProperty(k) },
        lock: fn => {
            const lock = LockService.getScriptLock();
            lock.waitLock(15000);
            try {
                return fn();
            }
            finally {
                lock.releaseLock();
            }
        },
        verifySchema: () => {
            if (schemaVerified)
                return;
            const meta = Sheets.Spreadsheets.get(config.spreadsheetId, { fields: 'properties.locale,properties.timeZone,sheets.properties' });
            U_.assert(meta.properties.locale === 'in_ID' && meta.properties.timeZone === 'Asia/Jakarta', 'INTEGRITY_ERROR');
            Schema_.forEach(s => U_.assert(meta.sheets.some(x => x.properties.sheetId === s.id && x.properties.title === s.name), 'INTEGRITY_ERROR'));
            schemaVerified = true;
        },
        read: names => { const r = Sheets.Spreadsheets.Values.batchGet(config.spreadsheetId, { ranges: names.map(n => "'" + n + "'!A:AC"), valueRenderOption: 'UNFORMATTED_VALUE', dateTimeRenderOption: 'SERIAL_NUMBER' }); U_.assert(r.valueRanges && r.valueRanges.length === names.length, 'INTEGRITY_ERROR'); const out = {}; names.forEach((n, i) => out[n] = r.valueRanges[i].values || []); return out; },
        batch: requests => Sheets.Spreadsheets.batchUpdate({ requests }, config.spreadsheetId),
        info: () => ({ locale: ss.getSpreadsheetLocale(), timeZone: ss.getSpreadsheetTimeZone(), sheets: ss.getSheets().map(s => ({ id: s.getSheetId(), name: s.getName(), lastRow: s.getLastRow() })) }),
        assertOwner: () => U_.assert(Session.getEffectiveUser().getEmail() === config.owner && Session.getActiveUser().getEmail() === config.owner && props.getProperty('BOOTSTRAP_ALLOWED') === 'OWNER_ONLY', 'FORBIDDEN') };
    return p;
}

/** Application bundle entrypoints only. No bootstrap bridge in this build. */
function appCall_(name, request) {
    try {
        const result = AppCore_(GooglePorts_()).call(name, request);
        const encoded = JSON.stringify(result, (key, value) => {
            if (typeof value === 'undefined' || typeof value === 'bigint' || typeof value === 'function' || typeof value === 'symbol' || (typeof value === 'number' && !Number.isFinite(value)))
                throw new Error('INVALID_RESPONSE');
            return value;
        });
        if (typeof encoded !== 'string')
            throw new Error('INVALID_RESPONSE');
        return encoded;
    }
    catch (e) {
        return JSON.stringify({ ok: false, callId: null, data: null, error: { code: 'SERVICE_UNAVAILABLE', message: 'Layanan belum tersedia. Hubungi pengelola.', fieldErrors: {}, outcome: 'UNRESOLVED', retryMode: 'VERIFY_ONLY' } });
    }
}
function apiLoginOptions(e) { return appCall_('apiLoginOptions', e); }
function apiLogin(e) { return appCall_('apiLogin', e); }
function apiSession(e) { return appCall_('apiSession', e); }
function apiActivity(e) { return appCall_('apiActivity', e); }
function apiLogout(e) { return appCall_('apiLogout', e); }
function apiCompleteLogout(e) { return appCall_('apiCompleteLogout', e); }
function apiMasterRead(e) { return appCall_('apiMasterRead', e); }
function apiMasterMutate(e) { return appCall_('apiMasterMutate', e); }
function apiAccessSettings(e) { return appCall_('apiAccessSettings', e); }
function apiAccessMutate(e) { return appCall_('apiAccessMutate', e); }
function apiInputReferences(e) { return appCall_('apiInputReferences', e); }
function apiMutationStatus(e) { return appCall_('apiMutationStatus', e); }
function apiMonitoringReferences(e) { return appCall_('apiMonitoringReferences', e); }
function apiReportDetail(e) { return appCall_('apiReportDetail', e); }
function apiReportForEdit(e) { return appCall_('apiReportForEdit', e); }
function apiReportForDelete(e) { return appCall_('apiReportForDelete', e); }
function apiMutateReport(e) { return appCall_('apiMutateReport', e); }
function apiLoadView(e) { return appCall_('apiLoadView', e); }
function apiPage(e) { return appCall_('apiPage', e); }
function apiExport(e) { return appCall_('apiExport', e); }
function apiPrint(e) { return appCall_('apiPrint', e); }
function apiExportChunk(e) { return appCall_('apiExportChunk', e); }
function apiLogLoad(e) { return appCall_('apiLogLoad', e); }
function apiLogPage(e) { return appCall_('apiLogPage', e); }
function apiLogDetail(e) { return appCall_('apiLogDetail', e); }
function doGet(e) { if(e && e.parameter && e.parameter.verify==='1'){ verificationPorts_(); return HtmlService.createHtmlOutputFromFile('Verification').setTitle('APN — Verifikasi Privat'); } return HtmlService.createHtmlOutputFromFile('UserApp').setTitle('APN — Monitoring Kebun'); }

const AppLogo_ = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBARXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAFDKADAAQAAAABAAAFDAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/+IB2ElDQ19QUk9GSUxFAAEBAAAByAAAAAAEMAAAbW50clJHQiBYWVogB+AAAQABAAAAAAAAYWNzcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAPbWAAEAAAAA0y0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJZGVzYwAAAPAAAAAkclhZWgAAARQAAAAUZ1hZWgAAASgAAAAUYlhZWgAAATwAAAAUd3RwdAAAAVAAAAAUclRSQwAAAWQAAAAoZ1RSQwAAAWQAAAAoYlRSQwAAAWQAAAAoY3BydAAAAYwAAAA8bWx1YwAAAAAAAAABAAAADGVuVVMAAAAIAAAAHABzAFIARwBCWFlaIAAAAAAAAG+iAAA49QAAA5BYWVogAAAAAAAAYpkAALeFAAAY2lhZWiAAAAAAAAAkoAAAD4QAALbPWFlaIAAAAAAAAPbWAAEAAAAA0y1wYXJhAAAAAAAEAAAAAmZmAADypwAADVkAABPQAAAKWwAAAAAAAAAAbWx1YwAAAAAAAAABAAAADGVuVVMAAAAgAAAAHABHAG8AbwBnAGwAZQAgAEkAbgBjAC4AIAAyADAAMQA2/8AAEQgFDAUMAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMAAgICAgICAwICAwQDAwMEBQQEBAQFBwUFBQUFBwgHBwcHBwcICAgICAgICAoKCgoKCgsLCwsLDQ0NDQ0NDQ0NDf/bAEMBAgICAwMDBgMDBg0JBwkNDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDf/dAAQAUf/aAAwDAQACEQMRAD8A/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/0P38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9H9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//S/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/0/38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9T9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//V/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/1v38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9f9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//Q/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/0f38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigApCQASTgDqa8u+KHxl+H3wg0k6p411NLZmUmC0jxJdTkdo4wcnnucAdzX5f8Aiv8Aaf8AH/7Rvi/Tvhn4Zjm0DRddvksnt4JP301tI2GM8qgNjZksi4Xsc9a5a+Lp0movd9Dx8fnuEwtWNCcr1HtFb/PsfsVaXdpf26XdjNHcQSZKSRMHRsHBwwJB5FWKy9D0bTfDmjWPh/R4FtrHTbaK0toUGFjhhUIigegUAVqV1HsLzCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/0v38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKz9W1bTNC0241jWbqKysrSMyzzzuEjjReSWY8AUNibtqy+zKil3ICqMkngACvgT9oT9tXRfBDXHhT4Y+Vq+tKGSa/OHs7VumFx/rZB3H3R6noPm39pX9sLUfiBLdeBPh5NNp2gqWiurgZjuL5M+o5SFv7ucsOvHFfEGF2187js4V3Toff/kfmXFvGs6H+zZe9esv8v8/+HJPE/irxL411y48Q+LL+fUr+6bc8077j34A6Ko7AYAHQV9g/sE+CR4g+MMniWeLdbeHLCWcMQSBcTkRRjPrtZyPpXxg8S54Ffrt/wT48MjTfh3r3iORMS6rqSwhvWO1j4H4NI1cmVwlUxClN3PleDJVMbm8ZVdWrtv0/4Nj9AaKKK+tP3gKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/9P9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKQkAEk4A5JNAFHVNT0/RdOuNW1W4jtbO0jaaeaVgqIiDJJJ9BX41ftL/tJal8WtSl8O6BK9r4Vs5CI4xlWvGX/lrL7f3F6Acnnp0H7ZX7SM3jbVrr4YeB7gro2kTot7do3y3l0o3FVxw0MYIGe7544FfC29yo3HJxzXyeb5rzyeHovTqflnGPFTV8HhXp1ffy9CKRV8wtgZ9aTJoPWkrxY+67s/Kbym+Zijlh9a/eH9knR10j4EeHMJsa9SS7bjGfNc4P5AV+Dbv5amT+7zX9Fvwc0kaH8KPCOlD/AJYaNZA/VolY/qa+nyaN25n6F4ZxU8bWkl8MV+L/AOAek0UUV75+zhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB//9T9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK+KP2yPjw/w48KjwP4auAniHXoiHkQ/PaWZO1nHo8nKqewyRyBX1V478ZaR8P8AwjqnjDXJBHaaZA0zZOC7dEQerOxCgepr+fr4h+Ndd+I3i3UPGXiCYyXWoSl/LwNkSdEjQ43bVXAAJxXjZ1j/AKvRtHdnxnGWfrAYb2FN/vJ7eS7/AORxR+dSz8k5JJ6mqZParzDapzVE9a+CoylKbbPw+rVc/ekJRSEgdaTcvrXrUqfNqznjLm90nghFxPFAekkiKfxIr+l/SbNdP0uzsF4FtbxQjtxGoX+lfzdeEoBeeKtHtOD51/bJhunzSKOfav6VB0FfU5QrQkfrPhnhFThXrd+Vfdf/ADFooor1z9SCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//V/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKK8W+PfxSs/hN8O77XnkVdQuf9D02P+J7qUHBA9EALn2FZ1qsaUHUnsjKvXhRpyq1HZJXZ5H+2B4YuviL8Iri+8LX/ANpXw3fme+tYHDpIIcpKrgfxwE7sHoAe+K/GZXy+0diRX6H/ALGfxOiuvEeu/CrxbMbiHxQs91B5xJ825Knz0JJ6yR5P/Aa+PfjX8Ob34VfE/WPCNwhFukxnsZO0lpMS0TA+w+U+4NfEZxX+s0IYuns9H5M/FuLakMwpUs2ofC7xkuzW33o8suzgDHFZx6VduXDKKokgivKwaPiHsQNwcCkDHPNJI6hwh6npXqngb4OeOvHlvNqemWX2TR7UFrrVr5hbWMCjklpnwpwOwya9aEJN2ihUcLUrz9nSi2/I5nwAT/wnHh//ALCdp/6NWv6UR0r8AtFPw88I+L9C0fwzIfEupnU7VbjV5lMdlH+9UFbWA/M//XWQ89kHWv39HSvpcqjaDR+yeHtF0sNUg5Ju62179f8AIKKKK9U/QgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9b9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAr8ZP2wfignxA+Jr6Hp0wl0rwwXtIip+V7k/69x9GG3P+zX6efHf4gxfDL4W654pL7LlIDb2fTLXM+Vjxnrg/N9BX8/wupZZnmlJZpGLMSepJJJr5TibH8sVhY7vV+nQ/OuPc6dCnHA095av06fe/yOn0XXL7wz4k0zxLpchiu9NuYrmJlOCGjYHH49DX6LftU+HNM+M3wb8PfHLwoFnls7eP7QY1LEW87BXDBQW/cy5BGMjJyOtfmYH3iv0Z/Yl8bWmvaV4g+CfiFxLaXtvNc2kTn+CUbLhFB9chuO+TXh5PONRzwc9prTya2PkOF5wrqrllZ+7VWnlJbM/MOVnDNu6ISCcED9a9c+GPwI+JvxduFj8I6S7Wm7bJqNwRFZxHjOWPzMcHogav018EfsV/CL4eG48VfEO7Gum2aS4Jvj5FhBECWG+MttkwOpfIPpXknx0/bYs9Ks28E/AVYreKFPJbVxCoiiUZG20i4Xjj52XHXC9DXq0cphh48+JlbyW7LXC9PAw+s5zU5I9IR1k/0/P1RiXnwc+AH7NGlR618WLn/hNfFahWh0e24iWRvuhkzxHnq8nbkKelfJHxa+Pfjf4rTDT7to9K8PWzYs9FsB5VpCi8KCq4DsBg5I4PTArye71jVdZ1G51bWbua9vbtzJPPO5eSR26lmJJJqiyBjnpRVxN1yU1yx/rc8LMc59pB4fCQVOl2W7/xPd/kWtGlNvq1jOOTFdQv9drg/wBK/pujYOiupyGAIPqDX8wjlox5qfeTDD6g5r+ljwVqH9reDdC1TO77ZplpPnrnzIVb+te1lD91o+38MMVzRr0H05X+Z01FFFewfq4UUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf//X/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoopGZUBZiAB1J4FAH5b/ALe/jttS1zRvhzZynyNPjOoXaKeGmlysQPuiBjj/AGq/OgQlO1fRH7Seh+M9C+LWuXHjaPNxqVzJdW8yZMMluzERiLPO1UAGO3TqDXgmFavyjiDF3x0m/T7j8B4qxE55pUqT9LdrFdT1rrfBfi/UvAPi7SvGWjnF3pdwsyjOA6jhkPsykg/WuX20yYZjNceGqtTU1ozwoSmpKdN2a1R6/wDG39o/x/8AGi7a21af7BoiPuh0u2YiEY6NIesje54HYCvnvIHAqWb75/CoK+kdadX36juyMZiK2JqutiJuUn1Y5V21KelMp5qm7I5JqyFADHa3Q8V/QZ+zlqqax8D/AAddK28x6XDbsf8AagHln/0Gv58DwCa/bj9hzXU1f4FWdmp50u+ubUgnJAJEgz9d+a9rJK15OLPuvDKfJmFWD+1H8mfYdFFFfRn7eFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAH/0P38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK+XP2w/Ftx4U+CGqrYTGC81aWLT4XDbSvmZZjnORhVPPvX1HX5if8FAfEryap4W8JRvmOGC5vZkB6vKyomR7BDj615WeYl0MDUqR3t+eh4vEOJdDLqtSO9rL56Fj4e+I/Df7Wnw1Pww8fTRW/jfRIFfTNRcr5s4RdvmAgAt2EqDqCG6jI+B/GXgzX/h/wCIrvwr4nt2tb+yco6n7rr/AAuh/iRhyCOoqj4e17U/C+sWniDRJ3tL6xkEsMsZwysv9D3HQiv0kvtP8J/tpfDEatYJDpvxC8PR7XXIG84+63cwy4yp/gbj1z8DQSzWiuf+NFaf3l/mvxPyiFs7ockv95gtP76XT/EvxPzAqKb/AFZrW1bRtT0DUrrRtYt5LW8spnt54pBhkkQ4INZUv3DXk8/s58rPk6sHFOL3OdlH7wiozgVLL/rDUJ619JRd4JnHe7H0hGaWrVjY3up3cNhp0Elzc3DiOKGJS8ju3ACqASSa6bX0K5XeyIMYFfqB/wAE6fFCm38XeC5X+ZGttSgT1B3RSn14xH+dfnV4i0a18Nv/AGPNKtxqkZxd+WwaK3YdYgwyHdTw5BwDwM9a98/Yx8VN4Y+Pmjws+yDWYJ9NlBOAfMXen470XFduWz9niEj6bhOo8JnFNvro/nofulRRRX15/QIUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf//R/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACsLWNcg0uaztOHub2ZY44887cgM30AP51pX99baZZTX944jht0aR2PZVGT+gr5w0jxHrPiXx3DeBUFsbmJQCqlkgBY5JYEgn5R8pA74zkn8v8AEbxApZDPB5bQaeJxNSEIr+WLklKbXpovN+TPVy3LJ4lTqv4Ypt/dsfTVfjD+2brS6p8bdQsmDhtOtraBGx8jJs3HB9QzEEV+z1fgt+0bqf8Aavxx8WSbiVivpIlye0bbf6V9TxZW9ngku7R+a8d4r2OXqP8ANJL8GeKnrXefDP4heIfhf4us/FnhuVlmt2xLDn5LiE/fjcd1YfkeRzXCFTQAQa/NaFaUJqdN2aPxmlXnSqKrSdmtUz9Rfi98OfDn7TvgGL4sfC1kHiCzRlvbNRta4eIANFICARKg5jYj51I7EV+Xd3bz2jSW91G0csZdHRgVIZCQwIPQgjB9693+Bnxy1r4MeLYdRjLXGi3ZEep2fXzI+MSJ6SR4+XsQSPTH1l+058CdO+I3hyP44fCdVuluLQXV5awLj7RC43mdE4xIMkyLjJ5PXOfpp04ZjT+t0l+8j8S7/wB5fr/V/r8fh4ZxhXjsMrVo/HFdf7y/X+r/AJXHljS09onU/MMH3HNelfCj4S+L/jB4lTw94TtvN2ENdXL5WC1jzy0j4OPYdSegrowsHNKMVqfE0MFVq1VTpxu3skct4S8I+IvHOvWvhnwrZSahqF24SOKIZx6sx6KqjkscADk17h4um8N/A+yuPBHhO5TUvGky+VrOtxtmKxBHz2lkR/F2ll6/wrjmvXvif4w8Ifs6+GL34QfB1xP4svYhHr3ibZh1HzZghkH8S5KnB+QE8784+ANsxbdMxdzyzEkkk9TknJz716NWKpLkT97q+3l6nrYyFPLV7GD5q3VraPkvPu+my7k5JY5JyTyc1teGdbuvDPiTSfEdi22fS72C7TnGTC4bGewOMGsXoOtNYb1K+ox+dcdKTpPnPJwGNlQrKqlqj+m7RtVs9d0iy1rT5Fltb+3iuYXU5Vo5VDKQe4INaVfLH7HHixvE3wN0aznffcaEv9myewiVSo/ANj8K+p6+4w9ZVaUai6o/pfAYuOJw0MRHaSTCiiitjrCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/0v38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiivOviH4rbQtO+w2LgX10pCnvGnQt9T0FfO8V8T4Hh7Kq2cZjK1Omr+bfSK829EdeBwdXF144eitWcF8TPE76jP8A2PZn/RICTI4ORJKOMD2X+dcl4AhJ8U2TDIUSZOOnQ4zXIKzsPnYtznk+td18O1jbxXZrl92WJGfkICk8j1B5Ff5q4LjfG8V+ImAzTHfFOvSSXSMVNWivT8Xr1P2DFZRTwGS1KEd0m2/Ox9SV/PD8Vp2uPix4tmB3Bta1AZ6ZH2iTH6V/Q8a/Af41eC/EvhP4hazca/ZNbx6rf3V3aTqd8E8UsrMDHIOGxnnuD1r/AEb4zi3hYtLqfyf4jQk8LSaWik7/AHHlQAwOKMClH3RRX51SPyNbA65IPpX1/wDsvftDH4YayvhTxXM7+GNTchi3zCznfjzQD/A3RwPr25+RsUn3SG/ukGuzAYyeHrKrSeqPTy7MKuCxEcRReq/HyZ+mfxW/YqtPHHj+w8R+Ary307QNYbz9TXORDn5i9sFxkSjoMja3OccDlvjj8YfBP7OHhRvgj8DY4YNZePZqeoRYeW33DBLyDl7lh3P3B74rx/wX+1/488DfDfUvBkdvFc3mBFo9233bGEjDAqeZCOqZOAx7jiviO+mu76+m1C+kaa4uJGllkY5Z3ckkk+pNfbf2ph+XmwsbSlv5eSPqMy4gwVOi6mWQ5atT4n/L3UfXuv8AhpJLie4d5riRpJJGLuzEkszckknqT61Edp60igY47072rmU76n5zWqWYYFPThgaZ0pw4rOdSz0Kptbn6Qf8ABP3xwtn4l17wHcy/Lqdut9bIT/y1tjtfHqWVwf8AgNfqvX88XwQ8cyfDz4paB4kD7Yo7uKKfgY8mVwsmTjdjaegOD3r+htHWRFkQ7lcBgR0IPSvrcpnego9j9w8PsY6uWexk9YN/c9V+o6iiivUPugooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//0/38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKa7rGjSOQqqCST0AFJtJXYGTr+s2+gaTc6rchmW3ieTYvLNsUtgfgK+TtV1K81m/l1G8JMszZxn7o7AewFdj458Uf2/qps4mIgtSQkZ7/AO2fr29q43auMV/mb9Ifxf8A9Z81/srLZXwdBuzW1SWzn6LVR8rvqfr3CGSLB0vrNZe/L8F/W5nbTXcfDj/kbrP6Sf8AoJrk/LFdd4BdYfFliMHLeYPbG3HX1yR+Ga/LfC+TfF+Vyf8Az/pf+lo9ziWpfL6qXZ/kfUJGRg1+Is3xYbwv4x8T+CPFdiviLwZLrV8H0yc/Pbfv3Hm2kh5ikHXg4Pf1r9uq/nw+L8DW3xV8XwtwRrd+emOGmcjj8a/1Y4urTpUITg9b/wBXP5F4/wARUoUaNWm7O7Xrps+68j0bxj8FYrjSZfHnwiu38S+Fz800YX/iYacx58u5hGTx2deDXz5/Hs/iABx3wehrvPh58Q/Efw11yPX/AA1dTQTAlZo1ciKeIg/LInKuA2DgjGMjjOa+h4vC/wANv2h7SXUfAUVr4V+IIUvPosjeXZagFOS1s/RGOd2zGAeOnzV8MqFPFRvh9J/y9H/h/wAn8rn51HCUscubCrlqfydH/hf/ALa9ezex8gU4cmtvxB4b13wrrE+heIrGawv7ckSQTIVYAdx6qexHBrEXBavD9pKnNxktTypwlCTjJWaG3Ua7c98Vyk4AY49a6665THtXKTo248d697LsSluYNaFY8YpN1KelMr6CMtDklFN6ik5pw55plSxqzkIgLMTgAck1UdWCN7w9oN14h1WKxtvlVA000p+7DBEN0kjHsFUZr98/2ffHGn/EH4R+HtdsJZJfLthZTNMQ0pmtP3TFiABltu7p0Nfjf4y0t/hJ4KtfBksYh8T+JYUvNbY/620siQ1vZ5/hMhAlmHXhFPQ5+pv+CfnxKS31bWfhbfzALdR/2lp6k/8ALSLCzIB2ypDfga+iy6oqVRUn1P0fgvHLAY+OCq71NH5PdL16Pzduh+qFFFFfQH7KFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf//U/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAryb4j+IpI7ZtGsXKliBcMODgjO0ex7/lXWeMfE0XhvS2lUhrqb5IE/2v7x9lr5xkvJbnMk5LO5LMT1JPWv5H+k54uf2Pgv8AVjK5/v6y/eNP4Ify+s1v2j6q32nCWRyxFVYuqvci9PN/8Az2wW3H73c96FB708gZor/O3m5T9Zc0lZDgOa6TwgSniXTyOpnA/Agg1ztbnhUJ/wAJRp7yEqqSAgr1zuHB9jivuvDjFey4my6o+lal/wClxPIz2HPgai8n+R9UV+En7SeljS/jb4oRRtW4vpJx/wADOf51+7dfip+2JYT2Xx01aSU5juYbaWIY6KYwG/NgTX+snGMf9hUuzR/KHH1DnwEZdpfoz5mRQF5qWCa4spku7KRoJomDxyIdrIy8ggjkEHvUUY45px+YYr8onWa2PyCyiz6/8L/GXwP8XtMtvAH7QsOLyNRFpnimEbLiBv4VuGQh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O1RNroRcwKAX2uqttkGGBxg84Jxmvoav0KlUjUgpx2Z/RmFxMMRRjXp7SVwooorQ3CiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/1/38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAAnHJrwfxr4gbWLo2ls4NnCSBj+NuhJ9R6exru/GuuG1tjplqw82UfvjkZSM8YwDkFhnB6cV43IgP3Rx2r+EPpV+LvNL/UvKam1nXa++NP/ANun8l3R9lw1lV/9rqL0/wAyiqADGMUrcCnnrUTHIr+F003fqfotBe6iA4B4GKSlPWkrd6nYioetNPSnHrTT0q7o2RVPWo3baM+lPfvUbjKYFdFKKb1Omn0Pb/hBqX2i21OxY/NFLHKB6K6bf5oa9kZQylW5BGD+NfOXwpnFrrjoSoWeMxnLYJOcjA79MfjX0dX+qP0cc9WZcCYSLd5UXKm/+3XeP/krififF+FVDNaijs7P7/8Agn40+NPiZ4o8D/ELXPh14utbPxdoem388SWmtQPLKkG4tGYbgjK5QgjDNjPI9Mr/AIRP4GfEVt3gzXJPBGrynjS9bbzbF3/uxXQxsB7BxXa/tqeFf7E+L0evRKVj12yjmJ5wZIB5Te2cBc+2K+QfLUjJHJruz/GPDYyWHqQU4367pdLNar8vI/m3O60sNjZ4etFTinpfe3S0t16Xt5HqPjj4I/Ef4fBrrXtJlbTsgR6hb4mtXyB/GhYLljgbsZ+uQPKmQg7SMHOMd816h4E+M/xK+HUixeHtXkbTvuyabdgXFo6HqNjfdP049q91g8Yfs8/F1Fi8d6FL4J1oL8+raTtFmT1JcMDsBPbn/erzIYbCYnXD1OSXaf6SWn3pHmrB4PE/7vU5Jfyz2+Ulp96R8egEdaWvqnxJ+yv4rh00+Ivh3f2vjPR3BeKbT3Bm2BC4DR5J3HgYUn7wPAzj5mv9O1HSbp7HVbWayuouJIJ0MciH0ZWAIrzsbluIoaV4NX2fR+j2fyOPF5biMM7V4NX69H6PZmfRSZFLXJC8dTjlBpalK7tkZDtHOK5aW3MbH613LqGWufvrUtyK93Kc0tU9nPYwauYlKOtKUK8GgDBr6aUnU2OV7koAxXceGNOWHSdW8VXC/utPjW3t89HvLrKoP+AIHk+qgd64mNS5CjqTivdPibpQ8C+E/DHgF8LqDw/23qq9GWa9UeRGfeOADI7FjWFOLvKo+n5vb/P5HbhE1GdZ7RX4vRf5/I9X/Y4+KL+BPiQuianKkej+JDHZSM7Y2XZz9nbB6hm/dn3YV+zFfzXWs8tvIk0RAkjYOhPOGU5U/gQDX7x/s+fE6L4q/DLTNflZf7St1FnqUanO26iAyfo4IYexr7DhzMFOLw0t1qj9X4Dzf2tF4Ke8dV6dT26iiivqT9DCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//Q/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigArM1fVINH0+W/uDxGp2rnG5uyj3J4FaZIAyegrxHxPrzazfPBEf8ARIG2p/tsDy35jj6V+ReNPibR4K4dqY6LTxM7xpRfWXWTXaC1ffRdT0srwEsXXUOi3Ocu72bUbmS9nyXmO457eg/AcVVk+7Tz96o5BkV/kRjMZVxtaeJxE3KpNuUm9W23dt+bZ+p4WjGlTVOOyKLdabTm602sYQad2ejB2IsYprk46U7FI3StZT1sjpTKD/eqM9Kkk+8ajPStUbR3Kp600DinMCelG0120I3ep2Q2HafqcmialBqEf/LJlJHsGBP6CvsqKRJo1ljOVcBgfY18TXce9D9K+nfhrq51XwtbpK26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DhU5VwAfZ8dfarnkEMVG+WVlN/yv3Z/c9H8mzX+x4V1fA1VP+6/dl9z0fyZ8QYz3pNter+PfgX8T/hyWl13RZ3sU5+3Ww863xnA3MuSuT/eAryfedu4jAzjnjmvE+r4jDVHSxMHGXZqx5FfDVaMuStFp9noRNHk19C/AbTF01PEvxMnjJHhHTpJbViPlN/cq0cAGepByxA9K8B+/93r2r7L+JNq3wj/Zz8J+D+Itb8S3K6legHJKxRqBuyM9Cn/As19DlFLWpi5bUo83z2j/AOTNP5HflNC8p4mW1NX+e0fx1+R8cTHzHdmySxJJbknPr717d+zl8UR8K/iDbXV4Qml6qyWd+xJwsbH5Xxnb8jHOcZxmvC1kZyWfqTk4oC5PWvEyvNJYHFRxMVdoxy6tLCV1iY6tH9D6sGAZSCCMgjoQaWvmL9ln4nJ488Apo95IW1Lw8I7SXecu8GMROSepIXDH1FfTtf0xl+Np4vDQxNLaSv8A8D5H7pgsXDFUIYintJXCiiiuw6gooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA/9X9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACvPPHOrywJDptu23zG3Te6Dt+Jxmuz1TUYNKspL24OFTgDuWPQCvB7q7lvbh7mdi7uSST29h7V/KP0pfFSOQ5MuHcFL/aMSves/hpXs7/49Yry5vI93IsA61X2rWkfzKxHpRgUtNJr/MNpxZ+i01eKQ6lzimg5pam5tYkooooOec+UjpG6UtIelaDjJlE9aQ/dNKetIfumt3sd0NioetJSt1p8MTzSJFGpZnYKoAzkn2rajSnVqRpwV23ZJdS5SUIc8tjo/Cmif2zqSI+fIjO+THdR2z054/P8voGKKOCJIIVCRxqFVVGAFHAAHtWF4Z0OLQtNSAAee4DTPgZZvQn0GeB0HYAcV0Nf65+BvhdR4LyBUakV9Zre9UfX+7D0gnb/ABNvqflGe5o8biG4v3Fov8/mFfkt+3P8bzr+ux/CPw/KDp2lOJtUkRsia7/hi4/hiHJ9WP8As191/tHfGa2+C3w7udchKSaxe5ttLgfo05HLkddsY+Y++B3r8C7m9vdUv59Rv5GnubmRpZpXOWd3O5mJPUkmv7Y8HeFlWxX9tYpe7D4POXV+kfz9D8p4zzxUKf1Om/elv6dvmTIoAqSmp92nV/S903c/JJp1JXYUUUUpVOV2RlblZIcEYNemfCP4n6v8H/G1j4w0kl0iby7u3zhZ7Z8eYhx145XOQGAOM15nSsWUZThh0PofWuTHUaOJoyw2IjeE1Zrye52YHFyw9eNaO6P6RPC3iXSfGPh3T/FGhTCew1KBJ4XB/hbqD6FTkEdiCK36/Jz9h/43nw7fN8MvFd2RZapOWsJpZFEcV3J/yzCk7gJe2Bjf6E1+sdfxXxdw3VyTMp4OafLvFvrHo/0fmfvWTZpTzDDKvDfquzPz1/bL+DCTW/8Awtnw9BtlhAj1hEHDRjhJ/qv3XPpg9q/O5cFQfWv6EL+xs9TsrjTdQhS4tbqJ4ZopAGR45AVZWB4IIOCK/Gj4/wDwk/4VL4v+xWpY6XqDNJYFhj5MklAe/ljAPev508Q+HFCf9p0Vo/i8n3+f5+p8VxjkPvPHUtnv69zwnGKKKK/J07H55CDT1DNJgUtFGz0GFSwzzW8izW8jRSIwZWQlWVh0II5BHrUeDRg0+ewJn0h4E/al+KPg4x2l/drr2nIpU21/87EYwAJfvgD3zXsQ8Wfsu/Gki38Vac/g7WJl+aePEcJcKFB8xR5Zx0G5QcAV8GUoGSK+iwfFOLpxVHEWq0/5Zrm+57r5M9rD57iYR9nWtUh2kr/c90feWifsasvjTRdZ0jXbPXfCBuUnuHU7ZjCh3bPlLI+4jaSrd84ryT9sDxJNrvxgk05GYWOhWcVlBGOIw5y8jAHocsF44IUeleU+DPiT428BT/aPCurXFkMhmiViYX/3ozlT+Wa5HXtW1DxDrF3rmqyebdXsrzSt0Bdzk4HYZPSvQx+fYCeXvC4Kk4OUk5a3Wi0Se9r62Z0YrM8JLBvD4Wm4OUk5a3Wi0Se9r6mKtPHFSonbFP2Z7V8ZWrcrueItj2D4EfE2b4YfEXT9VmZjpl1m1vkU4zHKQA3oQh+Yjviv2vhmiuIknhYPHIodGHIKsMgj6iv56zuVldPvKcg+4r9a/wBk34o/8Jz4F/4R2/dm1Lw8EgYscl7dh+7bPtgr9AK/WvDbiRTk8sq+sf1X6/Jn3/BebJP6hP1X6r9T6tooor9iP0YKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//W/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiue8R6xHpNl97E0x2Rr3xkbiPoDXkZ/nmEybLq2aY6XLSpRcm/TovNvRLq3Y1o0ZVaipw3Z534z1T+1dSGnwvmC0Jzjo0vQn8On51yOwjg1ZMi72KrjJNBFf4v8AHfGGN4sz7E55jdJVHor35YrSMV5JWXnv1P0/L8BHC01BENIRmpSKbtr5CUXfU9JMbRTttOVam1gbCiiikmmYyV2FNbpTqa3SmNbme/DGk7GnP9403sa3ex3Q2Kbck/WvUfAPhxXK63eISUP+j5JAzyC2O/tn61w+haRPrWqR2kXyoDvlcq2FQehAKk5wMEjg57YP0XbW0NpAltbqEjjG1VHQCv7I+il4VyzPMHxVmMP3FB/u018VS2/pBO/nJrsz5HijN+Sl9Sp7vf0/4JPVe8u7bT7Sa+vZVht7eNpZZHOFREBZmJPQADJqxX5z/t2fHAaHoi/CLw7cj7dqsYk1Zo2+aK1JysRI6GXHzD+7161/prw5kVbN8wp4Gj9p6vtHq/l+eh+X5pmFPBYaeJqbL8X0R8PftG/Gib41fEO61WFnGkaaXs9LjJ+UW6scybf78p+YnrjA7V4SqgVn2qEEmtFa/s7A5fRwFCGEwytCCsvT/g7vzPwPH4+rjKzr1d2TkAdKSnNTa9WEnY5VsFLnjFJRTeu4lJMkpcHp60DrT6FKzuZVKji7IlsppLWRbi3YxyxMHR14ZWU5BB7EGv2+/Zc+OEHxg8CpDqUoHiPRgtvqEZ4Mo/5Zzr6hxwfRgfbP4foD0x0r0/4OfE3WvhF44s/FukkvEjbLy3LNtuLZs70Kg4J5ypIJDAY7g/H+IXC8OIMs9nCP76GsH+cfSX52Z9RwvnrwGKSn8EtH/n8j+g6vGvjj8J7H4t+CptHZUXU7Pdc6ZO3Hl3AH3SeyyD5W/PtXovhXxPo/jPw7YeKNAnFxYalAk8Lj0YdD6Mp4I7EYroK/ivHYGNSE8JiY6O6af4r1P22rTp16ThLWMl+DP599V0y/0bULjTNUge2uraRo5YpBtZXU4I/A1n1+in7YvwdeaNPiloMZJiCw6pCg/h/hnGPf5X/A+tfnXX8yZ/w/Wy7HTw8vh3T7o/EM7yyeBxcqL+HdPugpR1pKUda+eqy5dDyCUAYpcCnD7lJWakwG7aXZ704DNLilJ30uA9cio3XGCDT0wc8VJUw5luJsixS0Uhpzlpc1GsA1es/Azx7d/Db4iad4gjlYWMzfZNQiz8r20p5OCQMqwDZPYV5P2zVq33GRAmSxYABeCT7e9GX5zPBYqOIpK8ou6OnBYp4atGvFao/f+GaK4hjuIWDxyqHRh0KsMg/iKlr53/Z88Yi/0a4+H1/OZ9T8JxW1tNIxyWDxglf+2T7o899oPevoiv63yzMKeNw0cTS2f4NaNfJpo/dsHiY4ijGrHr+D6r5MKKKK7zpCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/9f9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooARiFBZjgDkmvB9e1OXV9XkuZEKJDmOBT/wA8853exavRfGOtCwtVsIHAuLjqAeVj7n2yeBXl7sJPmPUcV/n/APTC8TpSrUuDMBL3VapWa7/Yh8l7zXdx7H1/DmXafWpeiKwpaU8UlfwvFn2oUUUVU5WVwCngYpaWsPaOWjM5zsJRSnikpwg0zO9yOmk9qVulRnpWqR0RjcpMPmIHrTSHwQqlj6CpGBJJruvBegx6hO19dx7oY8BQwyrMCCOCOcEZz2NfacC8HY7inO8PkuAXvVJWb6RitZSfkld+ey1Znj8fDCUnVl0O18H6EdH01XnH+k3Hzyf7IPRfw7+9dbRTWZUUu5CqoJJPAAHc1/stwzw5gshyuhlGXx5aVKKivPu35t3b82fk2JxE69WVapuzzD4w/FHQ/hD4Ev8AxhrUqho18mygJ+e5u5MiONR1PPzNgHCAntX8/XirxHq/jLxHf+J9elM9/qM8k8zk93OcD0C9APSvqD9rb45N8UvHb6Ho0xPh7w+729ttPy3E4OJJ/pkbU/2RnvXyOcHvX9i+GHC8csyt4yrH9/U38o9F+r+7ofjfF2dfWsR9Xpv3I/i+4iooHFPoor9WilNI+EnpsSk5oHWlBJpDwadraGKqc2jF7dKbRRQhqDWrJlpw+8PamD0p44YCt6dK+rJktS0AMUjL8pA4pw6UtWvdd0VCfK7n3P8AsV/HR/Cevj4V+Jbnbo+sSltOeRvltrx+qAnosx7dN/P8Rr9ba/mmJkikSaF2SRCGV1OCrDkEe4Nftd+yj8bk+K3gZNK1q4VvEuhIkF4pPzXEIGI7gepYDD46MPcV/OnjDwV7Obz/AAUfdk/3i7N7S9Hs/O3c/XeDOIVXj9Rqv3lt6dvkfT+o6fZatY3GmajClxa3UbRTRONyujjBBB9RX4qfHP4U3Xwm8c3GioWk0q4UT6fM6tueNi2VLY2kpwpwc9yACM/tvXi/xy+ENh8YfBz6IzR2+p2zifT7txnypOhU452OOGH0Pav5V4wyF5lgWqK/ex1j5+Xz/M+h4hydY/D2ivfjt/kfidkGnDrX0H4s/Zd+LHhBZZ5NKk1O1jRmWTTcXTErxgxja/zdRtVjjtmvEL3SNQ0x/K1C2mtpB95Jo2jYfUMARX8843K8XhZWxVNxfmmj8hxOBxGHdq0GvVFFelPHFJ93huPrQDkZFePXqqm7SOJxa3F3UbqOo57U2pU7q5JMtOpq0d6tuyAdRSAZGQKUA96xVXm0NBBxxXpXwm0WPWfG1o90oaz0xJdTu8jIEFmpkOfZiAv1NeagZOa+kfCNnH4K+C3ijxo4BvNfmt9FsyV58ncJZwD1+YAAj1AFdWUYeE8X7SXwwTm/SKvb5uy+Z35bRU615bRvJ/LX8dvmc98K/iXqfgv4pxeNpbhza3k8q6lDnImiuXyWOe6H5gcZ7AgEg/snbXEN3bxXVs4kimRZEcchlYZBH1Ffg2CoyMcV+o37KvxFk8XeBR4d1OTfqWg7Ymb/AJ6QPkowHYL938B9B+oeFPE0faTyus7OV5R83vJfNa/Jn3XCOZqMvqM3vdr16r9T6kooor91PvwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/0P38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACop5oraF7idgkcalmY9AByTUtcN4z1ErbrpcXWcMZD2Cjt+Oa+N8QOMMPwvw/is8xGvsotpfzS+zH5v7ld9DfDYeVaoqcep59rF6+pXj3bPvDOxQcfKhxgcewH1/lnrSBNo29MU4DFf4vZzm+JzbHVczx0uarVk5Sfdt3f/DdD9NwVJUqUaa2QtFFFeS3ZHcnoR05adSDgms1Vb0Y3sLRRRU2s9CGrhRRRVhYa1MIzT27VG+QvTNbbqxqiS1sZb+4jtYF3PKwUDOPr+le8aRpdvo2nw6da52RDqerE8kn3JrlPBGlCOzGqToN83MWQMqp7jvz/ACrva/07+iz4V/6vZF/b+Pj/ALTikmr7wp7xXrL4n5cq6H53xFmDr4h0ov3Y/mFfEP7afx0k+HXg0eBvDk+zX/EcTI8iH57WyPyyOMdGk5RfbJHSvrLx14y0f4f+EtU8Y69KIrLS7dpnJOCxHCovqzsQoHqa/nk+JPxB1z4p+NtS8a6++bi9lPlxqSEjgXiNACeqLgV/f3hdwes1xrxuKjehS/GXRfLd/JdT8v4vzz6lhvY03+8nt5Lq/wDI5BCwX5jknqafk01elLX9UYehGMeVbH4tKo5e8ySiiiulK2iAmWnU1adQYNWegUUUUFklOXrim05PvCtFoBZXgUtIOlLQA8jNejfCn4laz8KPGth4r0cl/KkVbmAuwSeA5DIQDjJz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FFBnUqW0Jlp1NWnVoRe+oUUUUGhJTk+8KbTk+8K0AsjpS0g6UtAElFFFAEy06mrTqACvff2cPjHc/CD4i2l1dykaFqxWy1SM/dVGPyTD/ajb/wAdLDvXgeDTSm4jtXBmWWUMwwtTBYlXhNWf9d1uvM7sBj54SvHEQ3if0kQTw3MEdzbuJIpVV0dTlWVhkEHuCKxPFXhzT/F3hzUPDWqLuttRgeB/Ubhww91PI96+Tv2NvjBP438Hv4L1+ZH1jQEURsBt860PClVycCNvlwOi7R7n7Rr+H+KOHq2U5hWyrGLWLa8nF7P0a1P37L8bSx+EjXh8Mlt+aPwp8b+FNQ8EeK9S8LampSewmZOeNydUcezKQRXK1+jv7ZPw4bUdGtfiNpseZdOC21/tXkwMx8tyeuEZiD2+avzir+MuMMlllGYzwy+B6x9H/lsfkGcZM8JjJ0l8O69GSUUUV8ipc2h47VnYKKKKUVY1pwTJKmiY7xzUXtUkeNwNcuLelhznyuxuIPkBIqTaKbF92ngZrwasuR6msHfUZs969U8JWaeGdBk8e6hGrSNKbXSY5BkST4/eTgHqIFPB6byPSsX4f+DLzx74ih0K0JjUjzbidh+7gt0IMsjk4GFXOB1J4rW+J3ie117XUsdGQQ6JokX2HTYh2ijPLn3kb5j9a6YQWHwcszqrry0/OXWXpBO/+Jx8z2MJH2UVip9H7vr3+X52Pub4EeMbe5K6Q74F9F50QP8Az0jHzD6lf5V9P1+dHwz1n7Fp+lalb4EtpIrqenI7H2I4PtX6GWF5FqFlBewHKTorr/wIZr91+jhxKsRklTIq071MO3ZdfZyba/8AAXdeSsf0XxFhI+yw2PprSrCLfqlr+n4luiiiv6NPmAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9T9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKQkAEngClrmfFeqRabpTo0gjkuj5MeTySw5x74zycADknArx+Ic7w+T5ZXzTFO0KUZSfyV7Lzey82aUaTqVFTju9DzLWdU/tTU7icEuitsj4wAijGB+OTn39hWI4wadnup696UnNf4j8S8Q4vO8zxGaY13qVpubfm+nolol2P1fB4WOHpqnHZCUUUV4Z0hRTttOHFb8wDNppwGKWisDNSuFFFFAmgpR1pKdDp8urXUWmxA/vWAduyr+JH/6s8V35VllfMcZSwGFjzVKklFJdXJ2X4sxxFWNODlLoegeA7B2jl1WZMKzFIMgglf4mwcEZPHI7ehr0aoLW2is7eO1hGEiUKo9hU9f7U+HvBuH4W4fw2SYfX2cVzP+aT+KT9Xt2Vl0PzDGYmWIrSqy6nhX7RHxXt/hF8Nr7XUkVdSug1ppyEjcZ3U/MB3CD5j+Ffz8X0815dTXtw7yyzyNI8kjFnZnJJLEkkknqTzX1J+2J8Zv+FpfFGbTNHuBPoXhzfY2xQ5R5wf30gI4O4gAH0Wvk9XyOa/t3w04eWX5M6tSP7yo033S6L9fVn4dxpnLxGK9jTfuR0+fVlhB6U7ntTVGc0tfqeHjZJnxnw6sm75paQUtXVqX0Ka5kSUUUVBio2JKKKK0JktSZadTVp1aAFFFFBoSU5PvCm05PvCtALI6UtIOlLQBJRRRQBMtPHWmLTx1oAsKoI5FLtHYUJ90U6gD0P4X+PdS+GvjrSfFmmuQbScCZAcCWCT5ZUOSBhlJ69Dg9q/ejQ9Z0/xFo9nrukzLPZ38CTwyIQyskgyCCOK/nVcblIr9MP2GPim95pt58KdXmzJYBrvTNx/5Yk/vYh/uMdwHYE+lfiXjRwxUxeGjnVGN5U9Jf4en3P8ABn6FwLnLp13gKnwy1Xr/AMH9D7+1bS7PW9Lu9I1GNZra8heCVHAZWSQEEEHg1+MfxH+F/iTwB4lv9Lu9MvBYQyN5F80f+jyIWO0K6lskLjOcda/a2vH/AI0+PZ/hv4Yi8Sy6MmtaYtwkGoRFgrxxS/KrjcCpG7AOcDmv4t434Ywma4VVcRPkdO75rX063W7XU+8z/K6OLoc1SXLy9bX0PxoaJl+8CPrTNtfoGNP/AGYfjIQLSf8A4RTWpQSYSwtgzHrhXzC4z0KYz615t4y/ZF8e6Pbyaj4OubbxHbr8yxxuILhkAGdqsSjtnPG8cep4P4HX4FzH2bq4Jxrw703f747p+Vmfm9fhzEW9rh2qke8dfw3PkXbRtrotX8N+INAu2sdc025sbhDho54mQj8xWKa+OxMJ4ebp1VZrdPRnlSw04qzVmN2Z9qUAqRzU2aUc1yNqpHmRytNvU2E+4v0FPjjkmkEUKNI7dFUZJzUUTDYtfUn7OPw/tr27vPiZ4kULoWhxNIhb7s8yfNxngqmM+5wKzy/JK2a46GBoaX3b2jFauT8ktT1MBgp4mrGlDr+C6v5FrUbI/Bj4VR6MXEHi7xlAJbtlG5rSy7RgkEZbofUk9QK+Y5ULK2eSwOTnNdd8RfGepePfGd/4lvCypOwSCInIiiThVHt1P1Ncijcc1xcT5jQxeLVHB6UKS5ILyW8n5zd5P1t0OrH14VanJS+COi/z9Xue+/DqRv7DhQnocV9zfB7xD/aOkXGjzn99YSAp7wycr+RBFfn58MbiQ/aLVjlFIZfbPavqD4ba7/Y/ieAu5WK4IgkyxClW4BIzg4JHXpXy/hfxXPIOP6U27Uan7ufblls36Ss/Q/q7K8L/AGlwVhZ296EXb/t1tfikz7Eooor/AEoPzgKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/9X9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK8l8a3K318tqj/LbDBT3bqcfp716ff3SWVnNdOcCJC349v1r5/e4eeeW6kHzzOWJ9B2H4V/Hf0weOZZdkWH4fw0v3mIlzS/wQaa/wDAp2/8BaPoOHsL7Sv7V7L8xmzbwOBUi0hOaSv81XrufomrWpJRTMmkq+UnlJKaTzSZNJWqQ0rEmc0U1adWFSdtEIKKKKhO4mg6V6N4H08GOTU5FwdxjjJGDxwx/Pj8682Xz5bqG0tl3SzOqKPcn+Qr6BsrYWdpFbKc+WoBPqe5/E1/ZH0QuAVmeeVeIsVH93hrKPnUknb/AMBjd27uLPkuJsXyxVCPUtV8t/tc/F0/Cj4UXQ06fydb8Qs2macVOHQyKfNlHp5aZwezEV9SV+Ef7YPxUi+J3xRuFs7rzNO8OvJp1nEOUBQ/vZR7yOMZ9FFf6u8BcOSzfNI02vch70vlsvm/wuflnEmZrBYKUk/elov8/kfKWwKSB3JJ9yetLRRX9e0aKw8VGOx+DVajm7snX2px5pq8U/rXVGasZwq82jJhxRSHgUYFBM6ltCWiiiglSuiSiiitAJlp1NWnVoAUUUUGhJTk+8KbTk+8K0AsjpS0g6UtAElFFFAEy06mrTqAJKenWmU9OtA1uWB0rrPAvivUfAvjDSfFulSGK4025Sbjo8YOHQ+zqSp9jXJjpSnp2P16VliKMK1GVCqrxkmmu6Z24Ws6M1WjutT+h7wv4i03xb4e0/xLpEqzWeowJPE6kMMMORkdwcg+4p3ibw/p/irw/qHhzVYxLaajbyW8qkZ4kBGR7g8j3FfDP7DnxLbUdI1L4b6lIomsWN9YoOFEMh/eRoOwV/mx/tGv0Cr+GeKchlleY1cvqq6W3nF6r8Hr5n75leOhj8HCvbSS1X5o/CDxJ4d1Dwf4i1HwxqG4z6dcSW5J7hG+Uj2IwRXaeBvi58RvAsqtoGtXCW4I3WkpEsDDGPuuGwQDxjj1Br6Z/bG8Cppmr6f48sIP3ep/6LesB0miBKNj/aXIJ/2a+I0JHbrX8SZ5l2IyLOa6oycHze602nyvVao/JszwtbLsZKFKTVtmtNOh92aN+1j4d16EaT8UvDcNxAw2tcQIJhgjBJicZ9fut+FbN78GPgN8Ybcar8Otej0y9ZCRbRSIyoXYsRJbuRIp3EjrgAYHAFfn83z89MVFbPPaSia1kaB1bcrRsVYNnOQQc9a7o+IFeq1QzjDwxEO8laSX+Jf5ano0eIZzjyY6mqi89H96Ppjxh+yv8SvC8U93p0C65bRv8psseaYv7xiZg2f9ld3Hrjn52utPvrC4a3vreW3lQkMkqMjAjjkEA17j4I/aW+KXg+WOG41D+17FeGgvl8049FkBDj8zX0dYftC/Bb4kRJY/EjQUsriTanmPH9oUE9w8YEqgHvjiur+weGcwj/wmYj6vJ/ZqfDfyktvmUsHlmKd8PUdOXaW33nxp8P8Awjq3jnxTp/hvSoy0txL87kZWONeXdvZR69Tx3r6y/aM8R2Xgbw1ovwg8JslvBCqTX6xYXcijKKQvTe3zkcdu1e1eHdJ+EPwl8N698SPCF3DdWjWofck63ABUZWJCoL7pXIBU5OcAAd/zW8ReIdT8V63eeINWYvdX0rTSE9i3QD0CjgD0FcXEGHjwtkzwfMpYvE3u4u6VJPZP+/17q66HbiKMctwnsrp1Km7XSP8AwSoWDktjqc0VAD7VMDmvxSGskfLN21PWfhkf9Ju/91f517Cxb7yyeUV539Me9eOfDIj7Tdj/AGV/nXsbDcpFfk3EcPZ5jWafQ/tPwlnz8L0IyV7OS+9t/qfcXgvWRr3hmw1AyJLKYlSZkOVMigBiPYnkexrqa+dPgTrMipf+H5iPLBWe3GeRkbXGPTgf5NfRdf6c+GHFUOIeGcLmUZXk48sv8cfdlf1av6M/OeIMueBzCrhuieno9UFFFFffHjBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAH/1v38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDg/HWoGGzisozh5WDnB7IQefY15dkE5xW94o1Nb/VpShDxx/IhGMbRx16/ez+GKwFORX+Qv0h+M/9YOOMXXpyvSpP2UO1obtes3J/M/R8jwyp4SKe71+8dRRRX4be57oUUUUAFPAxSLTqDOc7BRRRWb1EncKKKZIWVcopYk4AHXJq4Rk37opytFs7fwVphl1GTUpEO2BSiE9N7cH3yBXqlYXhywbT9Jhjl5mcb5D3JPTPuBgH1OT3rdr/AGW8E+CFwrwfhMtkrVGuep/jnq0/8KtH/t0/L8yxTxGIlU6dD5z/AGpfiofhR8ItV1Wyl8rVdRU6fpxH3lmmBBkH/XNct9cV/P0zvJK0rks7ElmPJJPqa+5v27/ie3jH4nJ4MsJt2neFY/JZAeGvJwHlf0OF2qPTB9a+GApzX+g3hbw/Ty/J44mf8Wr7zXaP2fw1+Z+GcZZmsVjHRg/dhp8+v9eRZHSlpB0pa/S607JHxHI09SSilPtSVnBt6IzemxZXnI74zS4PSve/2cPgmnxv8dT6FfXk1jpunWj3V1PbHEwIICKD23En8u9ffY/4J+/DbcP+J5q2M/3bbd+fldfevlM54/yPKsS8Hi6j51vZNn0WB4ZxWMoQxFHqfkdkZx3pa+l/2mvgXB8DvEdha2F9c32m6pG720l2IzLui2h1Lxomcbh1HQ18zB1PSvo8szTC5jho4zByvBnl5jgpYTEOhPoTUDJOBRXonwn8GWHj74g6P4W1See3tb+cQs9s2yVSc4Ib8K7sVWjQwtTEz2irv0JwmFdeXs47nArTq/WVf2B/h8SQNc1L8YrYn8T5XNO/4YG+H/8A0HNQ/wC/Nr/8br84h4tcOtazd/8AC/8AI9+HBuZT1jA/JinBWIyBwa/V24/4J++A5hvi1/UI3XoTBbEZ/CMH9a8x8XfsFeLdOsDc+EvENnq0y9La5hNmxH+yweVSfYhfrXRhfFXhutUUFVs/NNCnwdmcVzOB+eZBHWkrvfG/w68a/Dm/TT/GWlyadJJu8ov9yULjJRujAZGcVxVff4LH4fFU1VoSTi+qPDxGDq0P4qsOTngdetOr0D4S+DdP8e/ELSPC+qzz29rfTiJpLZtkqk5wQ1fpF/wwb8PyGI1rURjOMxWzH8f3WTXy3EPHmW5Jivq2YNq6urK56GWZDi8cuagtD8oaK+gfj58Dr74M+ILe1SWS602+i8y3uHTYc55QgZGV9vrgdK8DxivqsuzDDZhhY43By5qctmcmZYGWExDoS6CrTiQG2Hhh270zLKpZeoGR9a+zP2cv2ZPD/wAa/CE/izxBqdxaTrcNARBHG4ITufMU/pXDnue4XKMK8ZjXaC02uZZfgMTjcTHD0I3ufHXsaOlfcHx6/ZT8MfCbwWvirR9Xurp/tUNuYpookB83POYwvTHTBz/P4pMIFYcO8R4XOsO8XgneF7DzDL8TgsTLD4iNrbPuNooor6AwPSfhX48vfht450nxdaMRHZXCm5jBx5sDgpIh9irH8a/evT7+11Swt9SsnElvdRJNE46MkgDKfyNfzodVIr9iP2OviCfGHwri0K8k33/hqT7E+TktbkboG/75yv8AwGvwnxs4dU8LSzmktYvkl6P4X8np8z9J4EzZc7wE+quv1/A9j+MngtPHvw61fQAm+48n7Ra4+958B8xAD/tEbe/Br8ZY2JXDoUYEhlPBBBwR+FfvV14Nfj38e/BcHgr4m6rp9thYLtzexLjG1JyWwB6bsgEccEdQcfwH4v5J7WhSzGG8fdfpuv1PY4xwKcI4tbrR/oeN0hUHrS0V/PTWp+cU6ikJgUAAHI4PrS0hqak3y6lVKnKa+mzTRRvDHI6xyHLqGIViOmR0OKubRWfY9/atKvCxVVzdn0GptojxiiiiueO5d7anqnwyYi+uV9UH869qToM14j8M/wDkJT/7g/nXuCDBr8b4snyZhVXdH9s+DcbcMU79W2dL4L1c6F4r0+8dtsPmeW54/jwOc9BjqetfcQIIyOQa/PZxuzzj39K+2vAWpzat4T064ujuuFhWOY+roME888+/PrzX9WfRL4kfs8ZkNR9qsf8A0mf/ALb+JweJGW2nTx0evuv81+p2FFFFf2cfloUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB//1/38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACqGqXiWGnz3b5xGvYZOTwOnNX68/8AH94I7O3sQzKZpC7bW2/Kg9cZ6nIwQcgc4yD8V4jcT0+HuGcbnE3Z04Pl/wAT92H/AJM0dWCw7r14Ul1Z5exXeQOeTzRTByc0+v8AFGvPmk5S1bP1WcFTiowJKKKK5jSL0CnLTactAPYdRRRQZtBRRRQMK1tEtJLzVoLZQ5RjlmUD5AhBzn3AI/Gsg16L4EtPln1Bv4sRr6Y6n+lfsHgPwrLiDjfA4Kcb0lLnn25YLmafq0l8zy86reywcpddl8z0MAAYHauG+Jvjew+HHgHXPG2onEWk2cs6j+/IBiNB7s5A/Gu6r85/+ChnxHk0DwloPgbT5jHdatdG+mCn/lhbcLkejO3/AI7X+1HDWUvMszo4NbSevotX+CPyHOMcsHg6mIfRaevT8T8oNZ1O71vV73WdQkM1zfTyXEsjdWeRiT/9as3AoDtJ879ScnFLX9v0qcVBKKtofzrOrNS5pO7YUUUUmkxJ31JKUEggjtSVpaNpd3rmr2ejWS7ri+mS3hHrLJwo/E1jiK0aVOUpdFc6cLh/b1FST3P12/YM8EW2jfDe98ataiK68R3RKzMcu1tBwgx2GST619cjx7oB+If/AArbzV/tQacdRKlsfJuCgAY54Oc57UeDvDlh4M8M6d4c02MQ2unW0cKqOmVHzH8TzX5eTfGiWy/bck8TXJK6cNSj0B3YYVbMwmAnOOqyESH2I5r+Sf7MxPEWOxWKpK/LFy+7ZH65h8bHLMHQo23kl/mfWP7cHggeKPg6+qRWvn3ui3KXKyg/NDC3Erc9iMZ+lfivErAjNf0sa/pVl4g0e60jUIxNbXsLRSI3IZXGK/nM8XeG9S8F+L9W8I6soFzpVy8DsPuvg8MvsRg/jX6X4PZ0vq1TLp7qV18/+GPm+N8DzVvrUFuYw6V7p+zf/wAll8M/9fyfyNeGDivdP2bhn4zeGAP+f6P+Rr9hz5/8JWLX/TtnynDsn/aVNH74N8pbAzX5+/Ez9uf/AIVx8QNb8CjwWNT/ALHn8n7X/an2fzc8/wCr+ySbcdPvHPWv0EIyWr+fz9pvj9oHxt/1/n+tfy54Z8O4LN8dUw2LhdKLlu1t6NH67xVmuIy/CuvQZ9uad/wUPtLk/wCmeB5YB/0z1RZf52sdfXnwq+PHgf4sQbtDn8m9jQNNZzYWRc46f3hyORmvwBtm2kYr134RaldaV8SPC+qafI8VxBq1uAVbAKsSGDDuCPWv1fiPwqyKnl8qmBpunUWqacmvR3bPjcl4vx9aqo1He5+43xR+HXhn4peF5vDviK38xGBaGVQPNhlxwyHsf0NfgT4t0HU/BvifUfC2qxlLnTp3hfggMFPDAnqCOa/otibfEr46gGvxc/bAsltvjrrLAD/SYreYj0/cxrj9M18h4O46v9drYC94crkvK3/DnXxxQ58J9btZrc4/9mtyfjN4Z4x/pqf1r953woLHtya/B39m2Mf8Lm8M/wDX6n8jX7l+IXmGiakLbIl+yTeWRyd+04xkjv7isfG6lGtm2Hj3gj2+ApJZYpM8f/aC+F8PxW8Dvo8OxL+3zPaSP2cDp9Gr8LbpLmxvp9NvImiuLWRopUYYKshwQR7EV+7vwP8AiDbfErwLZ6s8wl1GyLafqKgYCXMHUDIBIIIOe+frX56/tjfBw+EfEy+PtKQf2frMpWZUHEdxjPP+/wAkfQ+2fW8KeJnl+IlkWOlaF7x8n1+/dHj8ZZYq6eOpanxSeUb6Gv1p/YPyPhBckf8AQQmr8lz9xvpX60/sIgr8HrrPfUZa+z8ZGv7BjbbnR4vAlNyzKMux0X7ahI+DUfr/AGpa/wA2r8homJHNfrv+2r/yR5R/1E7P/wBmr8h4elYeC0r5JUX99j46q82YuPYfRRRX66fHDlr68/Y18aR+GPimmj3Uuy38QxGzwTwZlBeLjpkkFR9a+Q1rS0jVLrRNXsdZsnMc9jcxXMTDqrxMGB/MV4+f5Z/aWW18vk/dqRa9Hun8nY9bI8T9XxsK/Zn9FFfDH7aXhUSaXofjK3QeZBK9jcEKMlJBvjyRzwwbrwM8d8/ZfhnW7bxJ4e03X7Q5h1C1iuEz1xIobB9xnBrgfjl4bXxR8LtesNm+SG2N3EOc77f95xjkkgEAetf55cW5S8ZlmIwUl71n961X4o/bc4w/1rAVKceq0/NH44DOOaWjIJPb2pQCa/i6aabTPxWjS5VdiUnelPFFceJq2VkOW5paf/H7Y/rWlWdYKRvz3x/WtGvDm7sqwUUUVCdmdkaXPFnqXwyhY3txLjgKBXtSnmvI/hkm6O4lH8B2/nXrS5/WvxbiVe1zCtLsj+4fCjBOnwzRi+t2K3Oa+h/gZq7mHUNDnfJRhcxAnJw3D/gDg/jXzuzY5ruvhpqp0nxfp82/Edy7W0gPTEgyD9dygfQmvs/BTiSWT8YYHEN2hKXs5ek/d/BtP5Hs8aZdKvldSK2S5vmtfx2PtCiiiv8AU8/nUKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//Q/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK8Y8YXa3mtywqzEW4VMFSAGxk/N05BHSvYp5Vghkmc4WNSx+gGa+eLm7e6upp88O7N16knP/wBb6V/Hf0yOJnhOG8Lk1N616nM/8NNXt85Sj9x9Fw1R5sS59kMC49qXbSg5pa/zXnLnZ983zBRRRQaBRRRQBJRRRQZhRRRQBHKcRk9eK9u8M2qWujW4VAnmIH245AIG0H1IXFeMwxmaaO3U/PK21fr9O+OtfQEMYiiSIfwKF49q/un6FXD/ADYvMs5mvhjGmvWTcpf+kx+8+Q4pxDtCivUkr8CP2zPHS+Nvjrq32S4M1rpIXTY1HSM2xYMBz/E5Y5HrX7reLddt/DHhbWPEd0wWLS7G5vHJOOII2f8AM44r+ZbUdSn1vVrzWbw7p764luZGPUvK5Yn8zX+tngzlXtcZWx8toJRXrLf8F+J+G+IGO5MPTwq3k7/Jf8OJH9wZp9NTpTq/pJKx+QPUKKKKZoSjkgV9bfsWfD//AITb412WqXUazab4bja+uQxGPP6Ww+okG76Ka+SQcHPpzX65/sB+B18PfD3VvFtzb+Tea9ekhic77eHd5TD672r4DxGzT6lk1aUX70lyr5/8A+m4TwbrZjBvZH2f8QPEWn+CfB+seKNUz9m0yxmuWA6sUHyoPdmIAr+eJtVuNTupNUvHZ7iaRpi5PVn5Ln/aP8sV+tn7enjmbw58I7TQ4GKt4g1K3tpMd44ZElbJ9PlAx3zX5BxEIu0Cvzjwro0fqtWpVnyuenyPqeK5ThiI0qcbqOp/RV8O/GGn+PvB2k+KdLJ8i/tkkCt1VsYYH3Br8m/24Ph6nhL4pW3ia2G228TxSTYzkm4g2CX16hlIr6//AGG/GMniL4cahpDn5NHv3htl7LbOBsX6gq2e/rVv9tnwPH4k+FY8QJbefdeHZ/tSuCAYYXKrMxJ/hwBmvnMnqLJOKpYaL9zma+T1X6Ht4yg8dk0q01aVj8ba9z/Zv/5LL4Z/6/k/ka8Mzu+b15r3T9m4Z+M3hgD/AJ/o/wCRr+lc8lfKsU/+ncj8p4fVs0pL1P3yJwWr+fz9pv8A5OB8bZ/5/wA/1r+gNhksPevnXxX+y58F/Gmu3PiXxLonn6leMWuJVubhfMb1I39cV/K3h5xThshxtTFYiLkpRcdPM/YeKMoxGY4b2FFH4Nxnn6V9N/s0/DPxD8QviFpcunoIrDTZ0uri6cHYPLO4KPVjx+FfpvZ/sffs92rAnwrDPj/ntPO/85K940Twz4d8KWUdhoVhb6fbQLtRIECgD69T+JNfoOeeNEMXgp4PL6bXNpdnzGScFV8LiY1sRLRG4kKQptJyqDk+w71+HX7S/i3TvG3xj1zWdKybaNo7RCe/2dFjYj2LKSK++f2lv2l/DvgfQbzwn4ZuftWv3sLRHyj/AMeocYLsfX0FfkU95JdSNcTHMkhLMfUnrWng/wAO4rCVKua4qLXPFxV+z6/gcvHOfYatCWXYd3tue7fs2r/xeXw1/wBfqfyNfuZexrLFJG/KupUj1B61+Gf7Nrf8Xl8M/wDX6n8jX7pXSbkb6GvG8ZoOnm9BP/n2j2eDYN5PZH5H/svePv8AhAvjnq/hfUW8qy8S6hcWpzzm8Dj7OPbq45/vfl+jfxS8DWfxI8G3/hm6C7p0Jhdhny5V+63Q1+KPxNZrP4leI2gynl6nOy7SQVYNwQRyCOxr9if2efipb/FPwLZ6pK6/2nbRJDfKCAfPQYZsdQHIyK4+NMhxOE9hxFhl7qST8mtm/Uwy7FwxMv7Mqvfqfib4i0O+8NavfaFqUbR3FlK8LqwwcoSK/Vr9htQvwfnA/wCf+U/rXjn7b/wpNldWvxI0eIfZ7pjBfKi/clIBVz/vYP5V65+wpOZvhTfwkY8jVJY//Iccn/s9fV8ccS4bOuE6WIw+6lHmXaXVGWUYL+z89VFbM3f21v8AkjqH/qJ2f/s1fkPFX69ftq8/BtD66paf+zV+QsNfQeCzvklRf33+R4XHVLlzJy7j6KKK/Xj48ctD8KT6DNC1IvBpPYfM0tD9mP2RPFH/AAkfwY060lfdcaNLJYyZOTtGJIz/AN8uB+FfTUsSTRPDIMrIpUj2Iwa/OD9g3X2S88TeG3f5Jo4LyNf9qPMbH8iv5V+kdfxb4iZUsBxDiaEVo3zL0mlL9bH71w1iniMso1Jb2t92h+GHinSH0HxbrWiMjINPv7i3Xd3VHIBB78YrOixt5Fe6/tL6fLpXxd1iBgBFc+VdxADGFlQFvzcE14VF0r/PHi/DxwWaVsNSWik1+J+bZpRVHFTpro2MYYNOj+8KGGTSoMMK+SnJyWp5JrwqFTjvUtMj+4KfXnT3sdFGCYUGilAycetcuIrKnC52woubVKO70PofwPaW9toMLRDDTEsx7k812YrnvDdpJZ6PaQS/eC7uPfmujHWvxPN6zWKqT/mP794Qwv1PJMLh30ghSMn+lPiZ4ZEliO142DqfRh0NIeppy4zzXkUMTOhUjVpOzTTXqj1Mwj7Wk6N7XPvXTb2PUdPtr+E5S4iSRSRjIYA9O1Xa85+Fmox3/hKCJCc2jtAQecAcj9DXo1f7C8K5ws2ybC5n/wA/acZP1aTa+Tuj+Ycwwrw2JqYeX2W19zCiiivfOMKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//R/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA5jxhe/YPD11MDhmCxr/ALzkAV4mY8HPWvVvHcoNtbWvPzSeafTbGRkenOcCvLWVeSvAJ4HXiv8AMP6YXECxnGVPLoS0w9KKa/vT99/g4/cfccN4bloOt3Y0DFS1HUlfyfCN9T6dBRRRWlrGoUUUVbkgCiiimAU8dKaBmkYcUXad1uBu6DbxTa1ZeYTu8zKgAYyBuznGQcKRwQCCcg17fXjvgsb9YiJGdquc88fKe3TP/wBevYq/07+h/gFR4GniX8VWtNt+ijFfkz864kb+uOL6JHyl+2r4jbw9+zx4jjifZNqxt9MTBwT9olUNj/gAOfavwYWExhQ3JHBPuK/Y7/gohqfkfDPQNKP/AC9at5v/AH4ibH/odfjzX+pvg9hY0sidXrObf3WX6M/n3j2tz5jGH8sV/mFFFFfrB8KmmSUUUUm7K4M0tNsm1XUrHRrXL3mo3KW0MYGc7+9f0XeAvCdt4J8G6J4VtVCrpdjBbEr0LRqAT+ea/Gr9jvwJP4z+N2l3IjDQeH45NUlLqCoeLCxA5/vSMo/Emv271q4Om6fNej/lkpbPoB3P0r+d/FzM3WzCll1J7K79Xov68z9S4RwfssH9daI9Q0/Tb9QL6zt7rbkAzIHxnr1z6fpWVF4Q8JMwLaPY8/8ATFP8K/CXxl8aPH+veKdV1u38RarAl/ctOLaG8lhggB6KixMn4kk+1c6Pin8RcY/4SXV//Bjdf/Ha48B4XZnKgp+25L9Nf80PGcVUYVryhzM/oasNG0bSlP8AZ1rBbF8A+UgTPpnGPWsTxnoFt4p8L6v4au0WSHVLGezZW6HzkK81+D/hP4wfETRfEen+IW8QandCwuIp/ss97NLBMI5UkKuru2ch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bb6ZZpz5VugQE+rHqx9ySa6OvwPizxazHM+ahgF7Gl5fE15vp6L7z9HyjgzCYRqpW9+a+77v8yvaWlpYW0VlYwx29vCoSOKJQiIo6BVGAAPQVY6cmqGo6nYaTbNeajOkEK9Wc4/Aepr5z8Y/Fu7vrttM0BRDBESJhMrb5B06qwAX25z3xX8x8f8AiZkvCWEdfMal6jV400/fl8ui7yenq9D9IyjIsXmM+TDR0W76L+ux2fj34oRaQZNI0LEt2Pllm52RHPIHGGbr34r5wuJ3u5WuJiWkkJZmJySSSf5k06WY3LFnHU5wOg+lVzwK/wA2vEDxGzbjTH/XMxlywj8FNfDBfq31k9X5KyX71w5kGHy7DKFOPvvd9X/wPIYDilyaSivz5q2h9MlYKKKKQwooooAKKKK0eoElFFFaGYUUUUrgFFFFMAopDwK1dCsH1bVrbTY0LNNIgz0TG4ZBPY4rqwOCqYvEU8LT+KclFerdl+Zx4/FrDUJV5bI+t/AOnLpnhWyhXP7xTLluCRISRkdjtxxXY1HDEkESQRjCRqFUewGBUlf7AZDlNPK8tw+W0fhpQjBf9upL9D+XsTXdatKtLeTb+8KKKK9YwCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA/9L9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigArmfF9jNf6BcpbMVmjAlQjg5jIYj8QMdxXTUjKGUqwyCMEexryM/yahm+W4jK8UrwqwlB+kla/qt15mlKo6c1OO6Pmy3lMsYkAOD61ZxitrVLJdKvJrDBIiIKEqQCjZK4PQ4HBx3FZWM81/iLxBkmLyfNcTlONjapRnKD9U7fc913R+pYKsqtFVF1G0UUV5NjtuR0U7bRtqlJMLobRTttOA7Uw5hm004DFSbaTbXPUq20M1O+42inbaNtZqQaIbRTttG2tbMZDRTttBGKetrF3GY5pGXdxTqKl6kylZ2G25NvOk8RKshyCDgj8eteiab41MT+VqalkYjDpyUGB17nnvXnw4pX5x7V+h8AeJ/EPB+JeIyWu4p25oPWErfzRf5qz7M8nM8spV43ktT3+zv7S/iE1pIJFIB44OD6g8irdfO8Vxd27+bazyQvtZdyn7ueQw91b14Izmu20rxrdW6xw6p/pAA+eVVCuTxj5Rwe9f3r4f8A0s+Hs1pxo8QQeGrdWrypvzuvej800usj5HFZDXp+9T1X4nqVcP4v+GvgPx7bvb+LtDs9SDrtLyxDzcDIHzjDcZOOeK2rDxNomonZb3Kh+6SZRs+mGxW6CCMg5Ff1PknEGExtOONyjExnHpKnJP8AGLPCrUE06dWPyaPiPxZ+wf8ACTXSZtDudQ0SYLtTy3E8aqOi7HGcD6596+fPEP8AwTy8YWzM/hfxRp98g6JeQyWzn2ynmr+or9YKK/RMv8RuIMHZQxDku0kpfmm/xPncVwplWIfNOik/LT8j8P8AV/2Lfj/puWg0e1vB2+z3kbk/gdtcy/7Knx4to1N54YnV2J4iZZBx9DxX7zUV9VR8bM8irTp03/261+Ujz58D5e1aLkvmv8j8FF/Zk+NTO8Y8M3uUxnMeBz6HvVpP2U/jxcCJrbwtcspkxIWaJCqdzh3Uk+wr94aK1n43Zy17tKmvlL/5IzhwHgI/al+H+R+KOm/sWfHbUCGGm2dmmcH7XdojY9QE3/lXrGg/8E/PGNwyP4k8TafZIQCy2kUly49vm8pf1r9VqK8zEeMfElRNQnGPpBP/ANKubLgbKnLmnFy9ZP8ASx8PeHP2EPhhpiqde1G/1h/4lbZFEf8AgIDH9c+9fR3hL4JfCnwO8c/hvwxp1tcxgYuTbo9xkd/MYFs++c16nRXxGYcTZrjlbFV5SXa9l9ysj3sJk2Bwv8Ckl8tfv3CisDUvFGg6QD9uvYlYfwK25/yHNcDr3xPjt9sOiwiYyR7hOzAqjZ6bQeTj3r8n4s8TuGOG6TqZti4xa+ynzTf/AG7G7++y8z6TB5RjMU7UKbfn0+89ZlmigjaWd1jRRlmY4AHuTXlHiL4s6Np+620PbqFyMjcGxCp/3urfgPxryTWfEmra4gXUbl5ASSY+BGM9goH881yU8aDG1QMegxX8l8d/SrxmMpyw3CtL2UXp7SdnP/t2OsY+rcvkz7/J+AY3U8fL5L9X/wAManiHxDfeI51udQkd2AYFd37tctkBF6AYxn1IzXLum5ix6nv3qcg7qcwGK/lDH5pi8fiJYvHVXUqS3lJtt/Nn6dl+Co4Kn7OgrIpqMZoIyaUdTS1inY9NST1I6KKKZQUUUUAFFFFABRRRWgBRRRWNSpbQAoooqYzuAUUUVoAjdK9Z+D2jPe+I31OQZhsISQf+mshwv6bj7V5P9a+s/hXpA0zwrDcPGY5b0+c24FW2n7uQcEcV+8/R44Vec8X0a9SN6eHvUfa60gvXmafomfD8fZlGhlcqKfvTdvl1/A9Jooor/Ss/AwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//0/38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDhfHGnvNZx30IG6JgshJwAh7/AF7D3IrzYqAvpXv80Uc8TQyqGRwQQeQQa8L1Wyl068mtpf4G4PYg8j9K/wA6/pg+H/1LM6PFeFh7lf3KlulSK91v/FFW9Y+Z9nw3j7x+qy6bGaSc0mTQeTSV/FTV0fYju3Sm0UVNODTuwCngYpFp56CtJvoZ1JWEoziio652rsIq+pJRTVp1IbCiiitBEdOWm05aC3sOooooIsFFFFANBQeRRRQTyIpzQrLgN2Oa1bLWNVsVK21y4AIwrEleCCRjPcDH+NVSM1FivYybiHM8prLE5XiJ0qi6wk4v8Dmq4KjU+KNzs7fx3qcLP9piSVdxKdiFPOCR6HgcZx1PrrQfEO0wBeWroe5Rgw/XbXmjLTGTIr9pyb6T3iDgGlLGKpFdJwi/xspficTyDAy+KNvRnsKeO/D7QmaSVolXruAJH/fJNWI/GvhqQZW8X8QR/SvCpI+elUyjZziv0fCfTL4qjG1bCUJPvaa/9vJjwhhJ/DOS+7/I+im8VaCqhhdBt39xWb+QqvJ4z0CP707D6xuP5ivnsuduKpMWJPFdr+mTxLJe7gaC/wDBj/8Ab0a0+CMM371SX4f5H0BefELw/aSJEpkmd2A2rsVwvdikjIxUdyAay7n4lWyMVt7QkDozyAA/gATXiZct94ZxxzTNwHavAzL6V/G2Mi44d06L7xgn/wCl8x20uCsDH4rv5/5HoWrfE7XWBj02KC3J6MwMmCPbIyD3HXHQ55HK3/ivX76JRPdueOSDt5OcgBcDHPGQTjgk4rBkw9NPSvzTO/F7jPNYOnjsxqSi90nyJ/KHKj2sLkOX4e0qdNX89fzKCxiMEcknkknJOfeg4wRjGDnipW70wjg18FCrKbcqju2e5T0dkV2JBxUT9KkbrTXGRmtqb05Tug7blBuGwOKa/wB01I2c5qNskYxW8I2Z1xT3ZUHU0tIOppa1NrkdFFFaFhRRRWhoFFFFABRRRVvYAooorCSTeoBRRRQAUUUjZxxWgmtDofC2jya54hsdNCFopZP3xAHyoozk5IGDjB6nvg9K+2Y0SJFijAVUAVQOgA4FeJfBrQBFp8nia4Qh7xVSAMMERYDE4PIJJwQeRjBr3Cv9H/o3cGVMm4YWPxUbVsS+fzUFpBfNXl/28fz9xvmv1vMHTg/dhovXr/l8gooor+hT40KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//1P38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigArg/G+km5tV1GEtvhG1goJBDHAJAGeCeT2Ga7ymuiyI0bjcrAgg9wa+R464PwnFGRYjJMavdqR0f8slrGS9HZ+ex04TEyw9aNaG6PnVUYDD/e7/Wnba0vEGmvouovbKSUf54yTklT/gaylkyBX+L3EWQY7JMzr5TmMOWrSk4yXmuq8mtU+qaZ+pYXFQrwVSGzFpy02nLXkTdkdI6ilAzSVhGpd2Zm9wpu2nUUxp2AcUUUUCCiiigCOiiig0JKKKKDMKKKKACiiigAooooAjpG5FLSHpQaoqHmoXUVOeKjfpXTShfU6KbtsUSvNRMijnHNTnrTGGRXVHRHZGRVKio2AH0qU9ajfpVxep0J6lM9aaelOPWmnpXUnoblU9aYRgVIQc0xlOOK1TsbRdncqt15ppOAacetRv0roizujqQvwajbpTj1prdK603Y6YlT+I0UfxGitDoZXooorQsKKKK6DQKKKKACiiitACiiiswCiiigArV0DSLvX9ctNHtAQZ3G9x/yzjHLN0PQdPesxVLEAd6+pPhd4Sj0bT31idc3N6q7Cy4ZIhzj1G45P0xX6f4QcA1OLeIqWDcb4eHvVX2iunrJ+6vVvofJcYZ1HA4FtP33ovX/AIB6Vp9jb6ZZQ2Fou2GBAiD2Hr7nvVyiiv8AVKlShTgqdNWSVklskuh/PMpOTu9woooqxBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAH//1f38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA5/xFosWs2WzAE0fzRt3HqPoRXh2ySN2ikQqykhgRggj1FfSNedeNdMaGA6pbrmNTmZQOmf4v8a/jr6U3g9/a+D/ANbMrh+/oq1VJfFTX2vWCvfvH/Cj6HI80dCfsp/CzzcjNN7U4ncM0mccV/mxOXRH6DCXMrk1FFFTTinqAUUUVtaw0FFFFAwooopXFcjooorUYUUUUAFFKBml21KmmFxtFFFUAUUUVKmmBHRT8CmkYqQRXPFRv0qQ9aY3TNaxdtjpW5SPWmnpTj1pp6Vpc6YbFU9TUb9KkIOTTXU4reLOlFE9aSlPWkrpibLciwKawGKfTW6VstjeBnt1qJ+lSt1qJ+ldUTvpornrSHpSnrSGtlsdS3M/uactIQcmnKDWy3NyCiiitlsaBRRRXSaBRRRQAUUUVoAUUUVmAUUVraNo17rmpwaVZIWlmP8A3yvdj6ACunBYCvjcRTweGi5VJtRilu29EjmxeIp0KTq1XZI7T4c+Ej4i1YT3Sk2dmytJx8r9SFznPUDjHTPI7/WCqqKEQAKowAOgArH8P6HaeHdLh0yzHyxj5nxgu56sfrW1X+ong94bUeDsihhJJPEVLSqyXWXSKfaOy87vqfznxFnc8yxTqv4VpFeX/BCiiiv1c8AKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//W/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAprokqNHIAysCGB6EHqKdRSlFSTjJaMDxnxHoB0eVpYv+PRslW/uY5IP0HOfSuYIxzX0Jd2lvfW8lrdIskcilWVhkEEYPB9q8Z1fSLjS7h0uQNpf90y9HXAOcdiOmPav8yfpG+BS4YxMs/wAmpt4OrK8klpSk+n+CTvy9vh7X+7yLOPax9hVfvL8TGoo74or+TadO70PpvMKKKKbVi0FFFFZTnYlsKKKKhSE0R0UUVoWFPAxSLUgAPatJq+hE52G0UUVnCDTEmFFFFVLXQtsb26Uo6UyilCm09QauFNajdSE5qxRjZlc9aaelPIOaaQcUG63KB60lKetJXQjriyLApjqCKkprVcHqdEGZjdaZT260yu2J0RI6a3SnU1hkVutjogZ78MabT3+8aZXSd62IMYpp6U9qbjIrSLNk9Sq4GaZgVI/WmV0QOpbFQ9aSlPWkrdbGoUUUV0mgUUUUAFFFFaAFFFN4fgZP05J+lQk27CbSV3sT28L3U6W8KszyMFUL1JJ7e9fWPw98ER+FbJ7i6dpr65wWaQAtEmBiMEdcHkn/AArn/hh4DOkwLrurxBbuQZgiYcwoR1b/AGz+gr2av74+j54NSyekuI87p2xE1+7g1rTi/tPtOS6fZWm7aX4jxvxWsbP6lhH+7W7/AJn/AJL8Qooor+qz86CiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//X/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKz9T0221W0a0uRw3Rh1U+orQorjzDAYbHYapg8XBTpzTUovZp7plQnKElKLs0eBatplzo12ba55U5KP2ZfX/GqQYGveNV0q01e1a0u1yDyrD7yt6g147qeg3Ok3Bjk3MpJEb4GGAx6E+tf5e+OX0f8AGcG155rlKdTL5Pfd0m9oz62vpGXopa7/AHWU54qyVOt8X5mXRTtp78Uba/mNp31PpLjaKXA9aMD1rFq+47iUU7bRtp8oiGnLRtpyrWlmU2FFKBml21pZky1G0U7bS4FY1J8ugrjKKdto21KbYyGinbaNtaWZd0NpSvFKtPYDbmtWyZSsViKYwGKkPWmN0qTWLurmW3Wm05utNroOmL94jpr/AHTTqawypxTjudcNjPfhjSAZpz/eNItdaZvHchpjjIp9NbpXWtjriZbdabTm602ulHZEjprDIp1IelVHc3g9Cm/WmU9+tMrqgdi2Kh60lKetJW62NQooorpNAooooAKKPerFpY3epXMdjYwtPPMwVEUZJ/wHvXRhqM8RUjSoxcpN2SSu23skurInUhCLnN2S3ZBHG07CKMFmYgAKMkk19G/D34ZppzRa7r8atdBQYbdsMIskMGbsXGBj0OcE9TveA/h5B4ahW81HbNfSKMqACkXQ4BIySMdf/wBdeoV/c/gn4A/2ZOnn/E0E661p0nqodpT6OfZbR3+Lb8Y4v41eK5sFgHan1f8AN6eX5hRRRX9an5qFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf/9D9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKr3VrDeQtBOu5WH4g+o9DViiscRh6WIpSoV4qUJKzTV0090090xptO6PItb8OXWmyGSENLbYB8zuCexH9enNcsWXoDX0Iyq6lXAYHgg8g155r3grzWa70UKsjHmF2Kpz3Bwcc9sf4V/APjJ9FKtRq1M54MTlB6yoXvJedNt6r+63ddObZfW5bxE0lTxH3/5nnRPNJk1JPBLau0dwhjZDhgwxjFRD5unNfwziMPVoVJUq0XGUXZpqzT7NH11GvCorxJKKKKyatuaPQjopTwaSrNCSiiirewnsFFFFYSWpNwooooER05abTlrQt7DqQ9KWkPStCXuQnrTG6U89aYwyKDSJnt1ptObrTa1e51U9iOmuMrzTqa3St4nUtzMf7xpFpX+8aRa6EdC3Iaa3SnU1hkVutjeBTb71MJxT2+9UbVvHc6ae5DTW6U6mt0rqidkdyg/Woz0qWTqKiPSt1sdy2Kp60lKetJWpqFFFJkV0dLmi1DNG5QcE1estOvdRuUtbOCSaV8YRFJODXt/hn4LwF0vPFTiXa25bWInaQOm9sA9OoH0zX6FwP4Z55xZW9lldJ8i0c3pCPrL9Fd+R4WccR4HLY3xMve6JatnmHhbwhrHiq8WKziZLTB8y6YDy0IK/LyQSSCSMZ5GDjOR9Q+FPBej+ErVYrFDJNsVHuJMGRgox1/yfXoMdPb21vZwpb2sSQxIMKiKFUAegFT1/oD4X+C2TcHUVViva4pr3qjX/pK1UV57vv0PxDPuLMZmf7uXu0/5V+vf8gooor9lPlwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA/9H9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDH1bQtP1mF4rtPmZSokXhhn9D2ODkcV5bq/hLUtKBmhIuLZcklRhlUA8EZABzgemM9K9qor8h8SfBLhrjODqY6n7PEW0qwspeXMtprykr9mj0MDmdbCyvTenY+c42RhnOCOoPUH0qQ7SODXsOseEtH1djM8fk3GCBLF8p/wCBDo34iuD1DwZqljve2H2qMBdoTAbPO7IJ6DjvX8DeIn0YuLcg5sRg6f1qiteamveS/vU/iX/bvMvM+rwvEVOraNTRnKEnNJk0rpJGdsqlCOoYYIxwaQgggEEZGR9K/m2pRnSk6dRNNbpqzPqKU1KN0JRT9vHIpMAdabdtxjqKdtpcCsxcwyiiigYU8DFItOoM5zsFFKaStCE7sjpjjIp9Nag3gZbdabTm602tXuddPYjprdKdTWGRWsdzop7FB+tItK/X8TTQcV1ROmIxqjcZFSNUbDIraGx0RM9vvVG1Ssp3VGRmuiL1OmBBTH6U+mP0rpWx2R3KbfeNNPSnOQDmmj5gMc5GR7gVdmdS0WpRPU/WjBPQVvaV4W8Q680n9kWZm2AnLZRWI/hDkbAf94jj34PrOgfBa53R3HiK/KYOWt7TofYyMMj8B+NfqfBvhHxRxLaeXYWXs39uXuw+97/9upvyPEzHinLcDdVal5LotWeHW9rc3c62trE80z/djQFmP0Ar2Dwz8INZuZFudflSzgIB8qI7pj3IJI2r6d6960jw5omhR7NKs44OMFgMufqxyx/Otuv694G+i5lGXwVXiKp9YnvyL3aaf/pUvviu6PzTOeP8XiG4YP3I/j/kjF0bw9pOgwCHTYAnGC7EvI3fl2JJ/Pitqiiv6fwOAw2CoRwuEpqFOOijFJJLyS0PgqtWdSTnUd2+rCiiiuszCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9L9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAMzUNG0zVEMd7brJkYz0b8CMGuNufAaI7S2N07cBUjmwQij+EMADj3OTXotFfn/ABh4W8LcUQcc6wUJyf2kuWf/AIHG0vle3kdeHx2IofwptHhup6Jq2nGIfY5ZQ52lohvVSc4JIBwBjJJwMd84BxiWVzG4w6nBHoa+i6z73StO1BGS7t0kDfeyME46Zx1x29K/mLir6F+W13z5Bj5U/wC7Uipr/wACjytfNSPbwvEtWGlWNzwgKxOACT6Uleq3HgfSpGLW7zW5PUK5x/MEfgaxbjwPdxbmtplmGPlU/I2cnqTu7Y/WvwLiP6K3HuWXeFoRxEe9Oav/AOAy5Zfcme5R4iwk9216nBsDSLW9c+Gtegj3i13sCoKhs55GSCqnouSM4yRg4zmsi5tb23bDWsyD1Zf54zX5Dm/hxxTlWuY5fVgu7hK332selDM8NNe7NFaikXLDp7UiOrkhecHB+tfGuEk7NGv1inJ7k1FLg+h/Km5wcHir5X2N0hlNbpTiCO1MfgdDRyvsarcoPwxoWnOrbs4NR7lT7xArdptHVBaEdNcZFO57UjKxHQ/lT5WaxM09T9aY1SlGyTtOPpTVjeR1RAWZjgADJJ9AO9ddKlOclGCu/I6OZLcaDTXwRitFdG1eWYQ29rLK4Yb1WKTKp3Odu3PoM1uR+A/FU+0rbRKCSxLyFflzwBlc78dQQAD0Jxz95k/hnxXmiTwOX1ZJ9eSSX3tJficlTOcFSdqlRL5nCuq56VA2FODwa9htfhXfSYa+vIowcZWNSxx3GcrzjvXRWfwn8J27LJNE9w6OHBkYtyP97d/iOxr9ayD6L3G+Ps8TSjQXeco/lHmf3pHHV4yyyltJyfkv87Hzo7Io3OwRemW4Fbum+E9d1sxNpsAlgk3ZmO5UTCnackDcC2AduSBzivp6y8NaDp4X7JYQIV6NsBbPrk859+tblftfDn0QMPTkp51j3L+7Tjb/AMmlf/0k8HHeINRq2Ep283r+H/BPnvTPg9qM4RtYuooQSfMSEFzt5HDHHJ69OlelaZ8OPCemSRTLaCaWEYRpMYGc5IVQq5OTk4yc85Nd1RX9BcM+DHB2RtVMHgoymvtT9+Xqua6T9Ej5TH8R5jjNK1V27LRfgRxRRQIIoUWNF4CqMAfgKkoor9QSSVkeGFFFFMAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA/9P9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACkKqwwwBHoaWigClNp2n3BUz20TlfulkBx9OKoSeGtCkYObKIMrbgVG3nBGeMdjW5RXk4zIcsxjvi8NCf+KEX+aZpGrOPwto5mTwjosn/LN1/3XIqFfBmix58tZBnuW3H82ya6yivm8R4YcIV3erllB/8AcKH+R0LMcUtqj+9nGP4H0t8/v7hc+jJ/8RUP/CBacOftd1+cf/xFdzRXnT8GuB5/FldH/wAARos1xn/Px/ecSPAum9Dc3JGOmU/+IpI/AOio25nmkOcguUOP/HK7eiqpeDvBFP4Mro/+AIP7Vxn/AD9f3nIJ4H8PxhgsT/Mxc/OeWPU1bj8JaDHx9n3/AO8xNdJRXrYfw54UoO9LLaC/7hQ/yIlmOKe9SX3sxo/DuhxKUSxh2t1BQMD+ea0YrS0gQRwwxoo6KqgD9BViivo8HlOBwn+60Yw/wxS/JHNOtUn8cm/mFFFFegZhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAH/9T9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//V/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigCCa5trYBriVIg3ALsFz+dMhvrK4fy4LiKR8Z2o6scD2Br8Uf+ClfxNu9U+JWifDzS7uSO38P2RubhYZCmbq9IODtIOVjReP8Aar5k/Z08b+Ivg9+0R4bm8SS3dqYtQXTtRguJX+SO7/dsGBYjjcG/CvOqZjCNX2Vj9Qw3hjiauTQzb2qTlFyULa2V7a366dOqP6U6KQEEZHINLXon5eFFFflN+19+3VqHhDV734Y/Bq4iGoWuYNS1sASiCXo8VuDlS6dGcg7WyByMjKtWjSjzzPbyDh/GZzi1g8FG8n30SXd/1d9D9PdX8T+HNAUNrmqWeng9PtU6Q5/77IqnpPjfwbr05tdE1zTr+Yf8s7a6ilf8lYmv5nfDHgv44/HTU7i80Gw13xXcSOWuLpnkmQMf700rBB7Dd9K6Lxd+z9+0D8KLRfEmqeG9b0uGEhze2x3iErzlpLd2KYPc4rghmMpaqDsfp9XwqwFGqsHXzGKrv7Nlu+nxXP6aKK/Lz/gn78f/AIyfEyTUPBnjOGTXNG0a3DJrs5xPA5OEt5HI/fFhkgn5wBySMV+odejTqKceZH5jxHkGIyXHzy/EtOUez7/c16NfhZjWZUUu5CqBkknAAql/aumf8/kH/f1f8a80+PLMvwW8bspKkaFfEEHBB8puhFfzN+GrLxd4q1my8PeHZL281K/kENtbpO+6SRuijLYrjxuPWHtdXufT8F8Bf29h62JlXVONNpO6vum77q1rH9WA1TTCcC7gJP8A01X/ABq4jpIu+NgynuDkV/N+/wCyn+1FbIZrjwprx2/NmGUsQR7CXP5Vy2k/FP8AaG+AHiJIl1XX9CuoCGNhqZmMEiA9GguMoyn1A+hrD+1LfHTaPboeFlLGTdHLMfCpU7bfipS/I/pror5W/ZR/aSs/2iPBM19eQR2HiLSHWHU7WMkxncPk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OAscCF2JP0Ffzz+CdZ1L9mj9sKKzuibe20fXpNNvARw+nXrbN3UZHlSB1PYgHtX6i/8ABQP4lt4L+As+i6bNsvfFtxFYRsrc/ZgRLOfcMi7D7NW+BxHLh2pbxPJ4+4feY8UUKmCXuYvlkreiUn93vfM/HK1F78aPGnxC+JGrq7RW1nqWvTKSeCzbLeMnPTe6jGe1fXX/AATJYn4seIAf+gJL/wCjoK5b4XeA38JfsT/Ef4p30YW48UXFrYWpbg/Y7e4RWI7/ADys3HfYK6n/AIJkkN8WvELDvokp/wDI8FceFpONeEnu9T9K4rzanislzSjQVoUkqa/7d5L/AItr5H7fUUU13SNGkkIVUBZieAAOpr6E/k8/GL/gp38Qhf8Airwt8OrSbMejxS6ldRg8efcbVjzz2QNjPTca5nxn8E5Iv2APC/jZINuoQaiviOYcbltNUxCATgHhfJJHY59M18ofFPxFeftDftJ6zdaazSxeIdeTTtO68WqyCCEjPTKDcfQmv6FvG3w107V/glqfwutIl+zf2CdNtkwAAYYQsXsCGUH614dOn9Yq1ZvtZH9DZ3iqXDGXZPhKek7qdT9f/S2vkfnl/wAEwfHvm2vi34bXMvzxNHrFshP8LYhmwPY7M/Wv1rr+an9lL4gTfCr9oTw7ql05gtZb19J1BTwPKuswtu5H3XKtz0K1/SqCCAQcg8g11ZXW56Nnuj5Hxjy1UM/eLpq0K0YyXqkk/wAr/MWiiivSPycKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//X/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACvxz/4Kc/EdbnWvC/wus5MiwjfV71QePMnzHAp75VFc/RhX7FkgAknAHJJr+Yv9onx3N8Vfjv4l8QWRN0lzqTWdiqDJeKBvJiVRk9ccY65rzszquFKy6n634M5PHF5+sVV+CinL5tWX6v5Evwm/aI+LfwWs9QsPhrcwWianLHLdmSzjuGZolKr8zqSAATwOMmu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KACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/1/38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9D9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//R/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/0v38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9P9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//U/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/1f38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9b9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//X/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/2Q==";

/** Temporary TEST_DUMMY owner instrument; excluded from canonical application. */
function verificationPorts_() {
    const p=GooglePorts_();
    U_.assert(p.config.environment==='TEST_DUMMY' && Session.getActiveUser().getEmail()===p.config.owner && Session.getEffectiveUser().getEmail()===p.config.owner,'FORBIDDEN');
    return p;
}
function ownerVerificationState() {
    try {
        const p=verificationPorts_(),repo=Repo_(p);
        // Intentionally do not use repo.locked(): inspection must NOT resolve/remove a fence.
        const data=p.lock(()=>{
            const db=repo.load(['META_SISTEM','DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN','HASIL_KIRIMAN','ACTIVITY_LOG']);
            const writeFence=!!p.props.get('WRITE_FENCE_JSON'),rngFence=!!p.props.get('RNG_FENCE'),bootstrapEnabled=!!p.props.get('BOOTSTRAP_ALLOWED');
            const record='493142b3-21a7-48dc-b544-fcfe1231efce',receipts=db.HASIL_KIRIMAN.filter(r=>r.TARGET_ID===record);
            const linked=receipts.length>0 && receipts.every(r=>db.ACTIVITY_LOG.filter(a=>a.EVENT_ID===r.EVENT_ID).length===1 && !!r.TX_ID);
            return {environment:p.config.environment,ready:repo.meta(db,'SETUP_STATE')==='READY',schema:repo.meta(db,'SCHEMA_VERSION'),writeFence,rngFence,bootstrapEnabled,pending:writeFence||rngFence||bootstrapEnabled,reportCount:db.DATA_MONITORING_ALAT_BERAT.length,relationCount:db.RELASI_LAPORAN_ASET.length,metadataCount:db.META_LAPORAN.length,testReportPresent:db.DATA_MONITORING_ALAT_BERAT.some(r=>r['RECORD ID']===record),testReportReceiptCount:receipts.length,testReportReceiptsLinkedToAudit:linked,checkedAt:new Date(p.now()).toISOString()};
        });
        return JSON.stringify({ok:true,data,error:null});
    } catch(e) {return JSON.stringify({ok:false,data:null,error:{code:e.safeCode||'VERIFICATION_UNAVAILABLE'}});}
}
