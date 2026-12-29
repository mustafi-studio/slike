// Builds the guest page address and a printable card with its QR code. Nothing is sent anywhere.
import { initI18n, t } from './i18n.js';
import { linkCode } from './common.js';

const $ = (id) => document.getElementById(id);
const studio = new Image();
studio.src = 'studio.png';
let url = '';
let drawing = 0;

async function draw() {
  const seq = ++drawing;
  const code = linkCode($('link').value);
  const names = $('names').value.trim();
  const date = $('date').value.trim();
  $('problem').hidden = !$('link').value.trim() || !!code;
  url = '';
  if (code && names) {
    const u = new URL('./', location.href);
    u.search = new URLSearchParams({ k: code, n: names, t: $('type').value, ...(date && { d: date }) });
    url = u.href;
  }
  $('download').disabled = $('copy').disabled = !url;
  $('url').textContent = url;
  const serif = "'Cormorant', serif", script = "'Pinyon', cursive";
  const title = t(`headline_${$('type').value}`);
  await Promise.all([document.fonts.load(`80px ${serif}`, title), document.fonts.load(`140px ${script}`, names || 'A'), studio.decode()]).catch(() => {});
  if (seq !== drawing) return;
  const c = $('card').getContext('2d');
  const text = (value, y, px, font) => {
    let s = px;
    do { c.font = `${s}px ${font}`; s -= 2; } while (c.measureText(value).width > 1080 && s > 20);
    c.fillText(value, 620, y);
  };
  c.fillStyle = '#fff';
  c.fillRect(0, 0, 1240, 1748);
  c.fillStyle = '#000';
  c.textAlign = 'center';
  text(title, 190, 80, serif);
  if (url) {
    const qr = document.createElement('canvas');
    await window.QRCode.toCanvas(qr, url, { errorCorrectionLevel: 'M', margin: 4, width: 880 });
    if (seq !== drawing) return;
    c.drawImage(qr, 180, 250, 880, 880);
  }
  text(names, 1245, 140, script);
  if (date) text(date, 1335, 54, serif);
  if (studio.width) { const h = 250, w = (studio.width / studio.height) * h; c.drawImage(studio, 620 - w / 2, 1420, w, h); }
  if (location.protocol !== 'https:') { c.fillStyle = '#c00'; text(t('testCard'), 80, 60, serif); }
}

for (const id of ['link', 'type', 'names', 'date']) $(id).addEventListener('input', draw);
$('copy').addEventListener('click', async () => { await navigator.clipboard.writeText(url); $('copy').textContent = t('copied'); });
$('download').addEventListener('click', () => $('card').toBlob((blob) => {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `qr-${$('names').value.replace(/[^\p{L}\p{N}]+/gu, '-')}.png` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}));
initI18n(draw);
