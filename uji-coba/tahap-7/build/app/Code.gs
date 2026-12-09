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
        const parts = raw.split(','), cents = BigInt(parts[0]) * 100n + BigInt((parts[1] || '').padEnd(2,'0'));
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
        const cents=(product+50n)/100n, liter=Number(cents)/100;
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
            r[H[28]]=U_.serial(p.now());
            if(create){db.add('DATA_MONITORING_ALAT_BERAT',r);db.add('RELASI_LAPORAN_ASET',{RECORD_ID:id,ID_MASTER_ALAT:a.ID_MASTER_ALAT});db.add('META_LAPORAN',{RECORD_ID:id,VERSION:version});}
            else {db.put('DATA_MONITORING_ALAT_BERAT',r);const rel=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',id);rel.ID_MASTER_ALAT=a.ID_MASTER_ALAT;db.put('RELASI_LAPORAN_ASET',rel);meta.VERSION=version;db.put('META_LAPORAN',meta);}
        }
        const receipt=mut.receipt(db,e,ctx,{recordId:id,committedVersion:version,version,liter},hash,null);
        mut.audit(db,ctx,e.action,id,e.requestId,'Berhasil',{previousVersion:meta?e.expectedVersion:null,version},receipt.event);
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
    function sum(rows){return decimal(rows.reduce((n,r)=>n+cents(r[H[12]]),0n));}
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
            const groups=new Map();for(const r of rows){const key=U_.canonical([r[H[2]],r[H[22]],r[H[4]],r[H[6]]]);let g=groups.get(key);if(!g){g={record:r,n:0n};groups.set(key,g);}g.n+=cents(r[H[12]]);if(r[H[27]]>g.record[H[27]]||r[H[27]]===g.record[H[27]]&&compare(r[H[0]],g.record[H[0]])<0)g.record=r;}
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
        const all=project(db,d.view,d.filters),digest=c.hash(U_.canonical(all));if(paging)U_.assert(d.digest===digest,'RESULT_STALE');else {d.digest=digest;d.contextHash=c.hash(U_.canonical([d.view,d.filters,d.revisions]));p.cache.set('monitor:'+d.resultId,JSON.stringify(d),600);}
        const page=paging?e.payload.page:1,total=all.rows.length;U_.assert(Number.isInteger(page)&&page>=1&&page<=Math.max(1,Math.ceil(total/d.pageSize)),'INVALID_PAGE');const out={...d,...all,references:referenceData(db),totalCount:total,page,rows:all.rows.slice((page-1)*d.pageSize,page*d.pageSize)};delete out.owner;delete out.session;delete out.role;delete out.digest;return out;
    });}
    return {references,detail,load:e=>view(e,false),page:e=>view(e,true)};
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
    const routes = { apiMonitoringReferences: e => monitoring().references(e), apiReportDetail: e => monitoring().detail(e), apiReportForEdit: e => reports().get(e), apiReportForDelete: e => reports().get(e), apiMutateReport: e => reports().mutate(e), apiLoadView: e => ['USER_MONITORING','USER_REKAP'].includes(e.payload.view) ? reports().load(e) : monitoring().load(e), apiPage: e => typeof e.payload.resultId === 'string' && e.payload.resultId.startsWith('monitor-') ? monitoring().page(e) : reports().page(e), apiLogin: login, apiLoginOptions: options, apiSession: e => session(e, false), apiActivity: e => session(e, true), apiLogout: e => logout(e, false), apiCompleteLogout: e => logout(e, true), apiMasterRead: masterRead, apiMasterMutate: e => mutate(e, false), apiAccessSettings: settings, apiAccessMutate: e => mutate(e, true), apiInputReferences: inputReferences, apiMutationStatus: status };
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
            // Unexpected Logout failures cannot prove absence of that commit.
            const unknown = code === 'COMMIT_UNKNOWN' || (routeStarted &&
                ['apiLogout', 'apiCompleteLogout', 'apiMutateReport'].includes(name) && code === 'INTERNAL_ERROR');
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
function doGet() { return HtmlService.createHtmlOutputFromFile('UserApp').setTitle('APN — Monitoring Kebun'); }
