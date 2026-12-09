// Private test client only. Never included in AppBundle or production UI.
module.exports = function client(rpc, storage, render) {
  let generation = 0, pending = null;
  return {
    acceptProtected(g, data) { if (g === generation && !pending) render(data); },
    generation() { return generation; },
    async logout(session) {
      pending = session.logoutCapability;
      generation++;
      storage.removeItem('sessionToken'); storage.removeItem('remember');
      render(null);
      return this.verify();
    },
    async verify() {
      try {
        const r = await rpc('apiCompleteLogout', { logoutCapability: pending });
        if (r.ok && r.data.revoked === true) { pending = null; return 'REVOKED'; }
      } catch (_) { /* Transport loss does not establish the commit outcome. */ }
      return 'REVOCATION_UNCONFIRMED';
    }
  };
};
