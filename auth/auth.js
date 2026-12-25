/* Soft client-side gate for protected paths. Not real security: see auth/README.md */
(function () {
  var CFG_URL = '/auth/users.json', KEY = 'pn_auth';
  var path = location.pathname;

  function sha256(s) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
      return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function session() {
    try {
      var s = JSON.parse(sessionStorage.getItem(KEY));
      return s && s.exp > Date.now() ? s : null;
    } catch (e) { return null; }
  }
  function allowed(cfg, role) {
    var r = cfg.roles[role];
    return !!r && r.paths.some(function (p) { return path.indexOf(p) === 0; });
  }

  var hide = document.createElement('style');
  hide.id = 'auth-hide';
  hide.textContent = 'body>*:not(#auth-gate):not(#auth-bar){display:none!important}';
  document.head.appendChild(hide);

  function ready(fn) {
    if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn);
  }
  function unlock(cfg, s) {
    var g = document.getElementById('auth-gate'); if (g) g.remove();
    hide.remove();
    var bar = document.createElement('div');
    bar.id = 'auth-bar';
    bar.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:99999;font:12px Inter,sans-serif;background:#111827;color:#e5e7eb;padding:6px 10px;border-radius:8px;opacity:.85';
    bar.innerHTML = s.user + ' (' + s.role + ') · <a href="#" style="color:#60a5fa">Logout</a>';
    bar.querySelector('a').onclick = function (e) { e.preventDefault(); sessionStorage.removeItem(KEY); location.reload(); };
    document.body.appendChild(bar);
  }
  function gate(cfg, msg) {
    var d = document.createElement('div');
    d.id = 'auth-gate';
    d.style.cssText = 'position:fixed;inset:0;z-index:99998;display:flex;align-items:center;justify-content:center;background:#0b1020;font-family:Inter,sans-serif';
    d.innerHTML =
      '<form style="background:#111827;color:#e5e7eb;padding:2rem;border-radius:12px;width:min(340px,90vw);display:flex;flex-direction:column;gap:.8rem;border:1px solid #1f2937">' +
      '<h2 style="margin:0;font-size:1.2rem">🔒 Knowledge Hub</h2>' +
      '<div style="font-size:.85rem;color:#9ca3af">Sign in to continue</div>' +
      '<input name="u" placeholder="Username" autocomplete="username" required style="padding:.6rem;border-radius:6px;border:1px solid #374151;background:#0b1020;color:#e5e7eb">' +
      '<input name="p" type="password" placeholder="Password" autocomplete="current-password" required style="padding:.6rem;border-radius:6px;border:1px solid #374151;background:#0b1020;color:#e5e7eb">' +
      '<div id="auth-err" style="color:#f87171;font-size:.8rem;min-height:1em">' + (msg || '') + '</div>' +
      '<button style="padding:.6rem;border:0;border-radius:6px;background:#3b82f6;color:#fff;font-weight:600;cursor:pointer">Sign in</button>' +
      '<a href="/" style="color:#9ca3af;font-size:.8rem;text-align:center">← Back to portfolio</a></form>';
    document.body.appendChild(d);
    d.querySelector('form').onsubmit = function (e) {
      e.preventDefault();
      var u = this.u.value.trim().toLowerCase(), p = this.p.value, err = d.querySelector('#auth-err');
      sha256(cfg.salt + ':' + u + ':' + p).then(function (h) {
        var rec = cfg.users[u];
        if (!rec || rec.hash !== h) { err.textContent = 'Invalid username or password'; return; }
        if (!allowed(cfg, rec.role)) { err.textContent = 'Your role cannot access this section'; return; }
        var s = { user: u, role: rec.role, exp: Date.now() + cfg.sessionMinutes * 60000 };
        sessionStorage.setItem(KEY, JSON.stringify(s));
        unlock(cfg, s);
      });
    };
  }

  fetch(CFG_URL, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (cfg) {
    if (!cfg.protected.some(function (p) { return path.indexOf(p) === 0; })) { hide.remove(); return; }
    ready(function () {
      var s = session();
      if (s && allowed(cfg, s.role)) return unlock(cfg, s);
      gate(cfg, s ? 'Your role cannot access this section' : '');
    });
  }).catch(function () {
    ready(function () { document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">Auth config failed to load.</p>'; });
  });
})();
