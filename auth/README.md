# Soft auth gate

Client-side only; deters casual visitors, not real security (config and pages are public).

- `users.json`: `protected` path prefixes, `roles` (allowed path prefixes), `users` (role + hash), `sessionMinutes`.
- Hash = `sha256(salt:username:password)`, username lowercase.
- Add a user:
  `node -e "const c=require('crypto');console.log(c.createHash('sha256').update('<salt>:<user>:<pass>').digest('hex'))"`
- Pages opt in via `<script src="/auth/auth.js"></script>` as first child of `<head>`.
