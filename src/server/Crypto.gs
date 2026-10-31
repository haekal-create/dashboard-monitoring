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
