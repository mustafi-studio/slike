// Sends files straight from the guest's phone into the owner's pCloud "file request" folder.
import { initI18n, t, size } from './i18n.js';
import { TYPES, linkCode, safe } from './common.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const code = linkCode(params.get('k') || '');
const names = (params.get('n') || '').slice(0, 60);
const type = TYPES.includes(params.get('t')) ? params.get('t') : 'other';
const items = [];
// pCloud accounts live in the EU or the US; the wrong one answers "invalid code" (2012).
let hosts = ['https://eapi.pcloud.com', 'https://api.pcloud.com'];
let running = false;
let problem = code ? '' : 'noLink';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Everything should land directly in the owner's folder, so we send no "names" (with it pCloud
// makes a "Files from <names>" subfolder). If pCloud insists on one, this label is used and
// Sredi.command moves the files back up.
const NO_NAME = 'ohne Namen';
let needNames = false;

// "29.12.2026 21-10-05 Amra k7q.jpg": upload time, guest name, and a tail so nothing collides.
function stamp(file, guest) {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  const ext = /\.([a-z0-9]{1,8})$/i.exec(file.name)?.[1];
  const tail = Math.random().toString(36).slice(2, 5);
  const when = `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
  return [when, guest, tail].filter(Boolean).join(' ') + (ext ? `.${ext}` : '');
}

function send(host, item, onProgress) {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    const label = needNames ? NO_NAME : '';
    form.append('file', item.file, item.sendAs);
    const x = new XMLHttpRequest();
    x.open('POST', `${host}/uploadtolink?code=${encodeURIComponent(code)}${label ? `&names=${encodeURIComponent(label)}` : ''}&nopartial=1&renameifexists=1`);
    x.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    x.onerror = () => reject({ result: -1 });
    x.onload = () => {
      let data;
      try { data = JSON.parse(x.responseText); } catch { return reject({ result: -1 }); }
      if (data.result === 0) resolve(); else reject(data);
    };
    x.send(form);
  });
}

// Ask first with an empty request, so a wrong region never costs a whole upload.
async function findHost() {
  for (const host of hosts) {
    const data = await (await fetch(`${host}/uploadtolink?code=${encodeURIComponent(code)}`)).json();
    if (data.result !== 2012) { hosts = [host]; return; }
  }
  throw { result: 2012 };
}

async function run() {
  if (running) return;
  running = true;
  let item;
  while ((item = items.find((i) => i.state === 'waiting'))) {
    for (let attempt = 1; ; attempt++) {
      try {
        if (hosts.length > 1) await findHost();
        await send(hosts[0], item, (p) => { item.progress = p; item.state = 'sending'; render(item); });
        item.state = 'done';
        item.progress = 1;
        break;
      } catch (e) {
        const final = [2012, 7002, 7004, 7007, 7008, 2008].includes(e.result);
        if (!final && e.result > 0 && !needNames) { needNames = true; attempt--; continue; }
        if (!final && attempt < 4) { item.state = 'retrying'; render(item); await sleep(2000 * attempt); continue; }
        item.state = 'failed';
        item.error = [2012, 7002, 7004].includes(e.result) ? 'closed' : [7007, 7008, 2008].includes(e.result) ? 'e_storage_full' : 'e_generic';
        break;
      }
    }
    render(item);
  }
  running = false;
  summary();
}

function add(files) {
  for (const file of files) {
    const li = document.createElement('li');
    const icon = Object.assign(document.createElement('div'), { className: 'preview', textContent: file.name.split('.').pop().toUpperCase().slice(0, 4) });
    const bar = Object.assign(document.createElement('progress'), { max: 1, value: 0 });
    const state = Object.assign(document.createElement('div'), { className: 'state' });
    const mid = document.createElement('div');
    mid.append(Object.assign(document.createElement('div'), { className: 'name', textContent: file.name }), bar, state);
    const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'link' });
    const item = { file, li, bar, stateEl: state, btn, progress: 0, state: 'selected' };
    btn.addEventListener('click', () => {
      if (item.state === 'failed') { item.state = 'waiting'; render(item); run(); }
      else { items.splice(items.indexOf(item), 1); li.remove(); summary(); }
    });
    li.append(icon, mid, btn);
    $('queue').append(li);
    items.push(item);
    render(item);
  }
}

function render(item) {
  item.bar.value = item.progress;
  item.li.className = item.state;
  item.stateEl.textContent = {
    selected: size(item.file.size),
    waiting: `${t('waiting')} · ${size(item.file.size)}`,
    sending: `${Math.round(item.progress * 100)} % · ${size(item.file.size)}`,
    retrying: t('retrying'),
    done: `✓ ${t('done')}`,
    failed: item.error ? t(item.error) : '',
  }[item.state];
  item.btn.hidden = !['selected', 'failed'].includes(item.state);
  item.btn.textContent = item.state === 'failed' ? t('retry') : t('remove');
  summary();
}

function summary() {
  const count = (s) => items.filter((i) => i.state === s).length;
  const picked = count('selected'), done = count('done'), failed = count('failed');
  const busy = items.length > picked + done + failed;
  $('send').disabled = picked === 0;
  $('summary').textContent = items.length > picked
    ? t('progress', { done, total: items.length - picked }) + (failed && !busy ? ` · ${t('failedSome', { n: failed })}` : '') : '';
  $('thanks').hidden = busy || done === 0;
  $('thanksText').textContent = t('thanks', { n: done });
}

function renderPage() {
  document.title = names || 'Mustafi Studio';
  $('names').textContent = names;
  $('date').textContent = (params.get('d') || '').slice(0, 40);
  $('date').hidden = !$('date').textContent;
  $('headline').textContent = t(`headline_${type}`);
  $('private').textContent = names ? t('private', { names }) : '';
  $('problem').hidden = !problem;
  $('problem').textContent = problem ? t(problem) : '';
  $('form').hidden = !!problem;
  items.forEach(render);
}

for (const [button, input] of [['choose', 'media'], ['chooseFiles', 'anyfile']]) {
  $(button).addEventListener('click', () => $(input).click());
  $(input).addEventListener('change', (e) => { add([...e.target.files]); e.target.value = ''; });
}
$('send').addEventListener('click', () => {
  const guest = safe($('name').value, 40);
  for (const i of items.filter((x) => x.state === 'selected')) {
    Object.assign(i, { guest, sendAs: stamp(i.file, guest), state: 'waiting' });
    render(i);
  }
  run();
});
window.addEventListener('beforeunload', (e) => { if (items.some((i) => !['done', 'failed'].includes(i.state))) e.preventDefault(); });
initI18n(renderPage);
