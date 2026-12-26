export const pick = (body, fields) =>
  Object.fromEntries(fields.filter(f => body && f in body).map(f => [f, body[f]]));
export const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const slugify = v => String(v).toLowerCase().trim()
  .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
