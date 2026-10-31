/* Parse the JSON response returned by app API facade; never log the response. */
(function (root) {
  'use strict';
  function decode(raw) {
    if (typeof raw !== 'string') throw new Error('INVALID_SERVER_TRANSPORT');
    let value;
    try { value = JSON.parse(raw); } catch (e) { throw new Error('INVALID_SERVER_TRANSPORT'); }
    const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
    if (!value || typeof value !== 'object' || Array.isArray(value) || typeof value.ok !== 'boolean' || !own(value,'data') || !own(value,'error')) throw new Error('INVALID_SERVER_TRANSPORT');
    if (value.ok && value.error !== null) throw new Error('INVALID_SERVER_TRANSPORT');
    if (!value.ok && (!value.error || typeof value.error.code !== 'string')) throw new Error('INVALID_SERVER_TRANSPORT');
    return value;
  }
  root.ApnGasTransport = Object.freeze({ decode });
})(typeof window === 'undefined' ? globalThis : window);
