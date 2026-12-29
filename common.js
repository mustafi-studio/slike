export const TYPES = ['wedding', 'engagement', 'birthday', 'other'];
/** Accepts a pCloud file-request link (…code=XYZ) or the bare code. */
export function linkCode(value) {
  const v = value.trim();
  const m = /[?&#]code=([A-Za-z0-9]+)/.exec(v);
  if (m) return m[1];
  return /^[A-Za-z0-9]{12,}$/.test(v) ? v : '';
}
export const safe = (v, max) => String(v).normalize('NFC').replace(/[\u0000-\u001f\u007f\/\\<>:"|?*]/g, '_').replace(/^\.+/, '').trim().slice(0, max);
