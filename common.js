export const TYPES = ['wedding', 'engagement', 'birthday', 'other'];
export const isShareLink = (v) => /publink/i.test(v);

/** Accepts a pCloud file-request link (…code=XYZ) or the bare code. */
export function linkCode(value) {
  const v = value.trim();
  if (isShareLink(v)) return ''; // a share link would let guests look into the folder
  const m = /[?&#]code=([A-Za-z0-9]+)/.exec(v);
  if (m) return m[1];
  return /^[A-Za-z0-9]{12,}$/.test(v) ? v : '';
}
export const safe = (v, max) => String(v).normalize('NFC').replace(/[\u0000-\u001f\u007f\/\\<>:"|?*]/g, '_').replace(/^\.+/, '').trim().slice(0, max);
