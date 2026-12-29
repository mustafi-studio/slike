const T = {
  en: {
    headline_wedding: 'Our wedding through your eyes', headline_engagement: 'Our engagement through your eyes', headline_birthday: 'The birthday through your eyes', headline_other: 'Our celebration through your eyes',
    shareLink: 'This is a sharing link: guests could look into your folder. Use “Request files” instead.', refused: 'pCloud does not accept this link (wrong, deleted or expired).',
    linkLabel: 'pCloud file request link', linkHelp: 'pCloud: right-click the folder → Request files → copy the link and paste it here.', copy: 'Copy guest page address', copied: 'Copied', badLink: 'Paste the pCloud link first', noLink: 'This page needs the QR code from your invitation.',
    send: 'Upload now', limit: 'max. {max} per file', private: 'Only {names} and their photographer can see your uploads.', gallery: 'Private gallery',
    eventTitle: 'Event and card', eventType: 'Occasion', wedding: 'Wedding', engagement: 'Engagement', birthday: 'Birthday', other: 'Other', eventNames: 'Name(s)', eventDate: 'Date (optional)', customHeadline: 'Own headline (optional)', save: 'Save', saved: 'Saved', card: 'Download card (PNG)', testCard: 'TEST – DO NOT PRINT', allEvents: 'All events', event: 'Event',
    intro: 'Share the moments you captured with us. No app, no account.',
    name: 'Your name (optional)', choose: 'Choose photos & videos', files: 'Choose from Files',
    hint: 'Keep this page open until everything has been uploaded. Some phones shrink or convert pictures picked from the gallery; “Choose from Files” sends the file as it is.',
    waiting: 'Waiting', saving: 'Saving…', done: 'Uploaded', retrying: 'Connection lost – retrying…', retry: 'Try again', remove: 'Remove',
    progress: '{done} of {total} uploaded', thanksTitle: 'Thank you!', thanks: '{n} file(s) arrived safely.',
    more: 'You can add more at any time.', failedSome: '{n} file(s) could not be uploaded.',
    closed: 'Uploading is currently closed.', nojs: 'Please enable JavaScript.',
    e_unsupported_type: 'This file type is not supported', e_too_large: 'File is too large', e_empty_file: 'File is empty or damaged',
    e_storage_full: 'Storage is full – please tell the couple', e_rate_limited: 'Too many uploads – please wait a moment', e_uploads_closed: 'Uploading is closed',
    e_generic: 'Upload failed',
    admin: 'Private area', password: 'Password', signin: 'Sign in', signout: 'Sign out', e_wrong_password: 'Wrong password', e_login_limited: 'Too many attempts – try again in a few minutes', e_admin_not_configured: 'No admin password is configured on the server',
    photos: 'Photos', videos: 'Videos', all: 'All', type: 'Type', guest: 'Guest', everyone: 'All guests', anonymous: 'No name', search: 'Search name or file', sort: 'Sort',
    newest: 'Newest first', oldest: 'Oldest first', largest: 'Largest first', smallest: 'Smallest first', byName: 'File name A–Z', byGuest: 'Guest A–Z',
    count: 'Files', used: 'Storage used', remaining: 'Remaining', capacity: 'Capacity', unknown: 'Not set', pending: 'In progress',
    selectShown: 'Select all shown', clear: 'Clear', selected: '{n} selected', zipSelected: 'Download ZIP', del: 'Delete', confirmDelete: 'Permanently delete {n} file(s)? This cannot be undone.',
    download: 'Download', close: 'Close', loadMore: 'Load more', zipAll: 'Export everything (ZIP)', zipPart: 'Export part {n} (ZIP)', empty: 'No files yet.',
    install: 'Install app', iosInstall: 'To install on iPhone or iPad: open this page in Safari, tap Share, then “Add to Home Screen”.',
    branding: 'Placeholder branding in use. Add to the branding folder: {list}', qr: 'QR code', noPreview: 'No preview', offline: 'No connection to the server.',
  },
  de: {
    headline_wedding: 'Unsere Hochzeit durch eure Augen', headline_engagement: 'Unsere Verlobung durch eure Augen', headline_birthday: 'Der Geburtstag durch eure Augen', headline_other: 'Unser Fest durch eure Augen',
    shareLink: 'Das ist ein Freigabe-Link: Gäste könnten in deinen Ordner sehen. Bitte „Dateien anfordern“ verwenden.', refused: 'pCloud akzeptiert diesen Link nicht (falsch, gelöscht oder abgelaufen).',
    linkLabel: 'pCloud-Link „Dateien anfordern“', linkHelp: 'pCloud: Rechtsklick auf den Ordner → Dateien anfordern → Link kopieren und hier einfügen.', copy: 'Adresse der Gästeseite kopieren', copied: 'Kopiert', badLink: 'Bitte zuerst den pCloud-Link einfügen', noLink: 'Bitte öffne diese Seite über den QR-Code der Einladung.',
    send: 'Jetzt hochladen', limit: 'max. {max} pro Datei', private: 'Nur {names} und ihr Fotograf haben Zugriff auf deine Uploads.', gallery: 'Private Galerie',
    eventTitle: 'Anlass und Karte', eventType: 'Anlass', wedding: 'Hochzeit', engagement: 'Verlobung', birthday: 'Geburtstag', other: 'Anderes', eventNames: 'Name(n)', eventDate: 'Datum (optional)', customHeadline: 'Eigene Überschrift (optional)', save: 'Speichern', saved: 'Gespeichert', card: 'Karte laden (PNG)', testCard: 'TEST – NICHT DRUCKEN', allEvents: 'Alle Anlässe', event: 'Anlass',
    intro: 'Teilt eure schönsten Momente mit uns. Ohne App, ohne Konto.',
    name: 'Dein Name (optional)', choose: 'Fotos & Videos auswählen', files: 'Aus „Dateien“ wählen',
    hint: 'Lass diese Seite geöffnet, bis alles hochgeladen ist. Manche Handys verkleinern oder konvertieren Bilder aus der Galerie; über „Dateien“ wird die Datei unverändert gesendet.',
    waiting: 'Wartet', saving: 'Wird gespeichert…', done: 'Hochgeladen', retrying: 'Verbindung unterbrochen – neuer Versuch…', retry: 'Erneut versuchen', remove: 'Entfernen',
    progress: '{done} von {total} hochgeladen', thanksTitle: 'Danke!', thanks: '{n} Datei(en) sind sicher angekommen.',
    more: 'Du kannst jederzeit weitere hinzufügen.', failedSome: '{n} Datei(en) konnten nicht hochgeladen werden.',
    closed: 'Das Hochladen ist zurzeit geschlossen.', nojs: 'Bitte JavaScript aktivieren.',
    e_unsupported_type: 'Dieser Dateityp wird nicht unterstützt', e_too_large: 'Datei ist zu groß', e_empty_file: 'Datei ist leer oder beschädigt',
    e_storage_full: 'Speicher voll – bitte sagt dem Brautpaar Bescheid', e_rate_limited: 'Zu viele Uploads – bitte kurz warten', e_uploads_closed: 'Das Hochladen ist geschlossen',
    e_generic: 'Upload fehlgeschlagen',
    admin: 'Privater Bereich', password: 'Passwort', signin: 'Anmelden', signout: 'Abmelden', e_wrong_password: 'Falsches Passwort', e_login_limited: 'Zu viele Versuche – bitte in ein paar Minuten erneut', e_admin_not_configured: 'Auf dem Server ist kein Admin-Passwort eingerichtet',
    photos: 'Fotos', videos: 'Videos', all: 'Alle', type: 'Typ', guest: 'Gast', everyone: 'Alle Gäste', anonymous: 'Ohne Namen', search: 'Name oder Datei suchen', sort: 'Sortierung',
    newest: 'Neueste zuerst', oldest: 'Älteste zuerst', largest: 'Größte zuerst', smallest: 'Kleinste zuerst', byName: 'Dateiname A–Z', byGuest: 'Gast A–Z',
    count: 'Dateien', used: 'Belegter Speicher', remaining: 'Verfügbar', capacity: 'Kapazität', unknown: 'Nicht gesetzt', pending: 'In Arbeit',
    selectShown: 'Alle angezeigten wählen', clear: 'Auswahl aufheben', selected: '{n} ausgewählt', zipSelected: 'Als ZIP laden', del: 'Löschen', confirmDelete: '{n} Datei(en) endgültig löschen? Das kann nicht rückgängig gemacht werden.',
    download: 'Herunterladen', close: 'Schließen', loadMore: 'Mehr laden', zipAll: 'Alles exportieren (ZIP)', zipPart: 'Teil {n} exportieren (ZIP)', empty: 'Noch keine Dateien.',
    install: 'App installieren', iosInstall: 'Installation auf iPhone/iPad: Seite in Safari öffnen, „Teilen“ antippen, dann „Zum Home-Bildschirm“.',
    branding: 'Platzhalter-Design aktiv. Bitte im Ordner „branding“ ergänzen: {list}', qr: 'QR-Code', noPreview: 'Keine Vorschau', offline: 'Keine Verbindung zum Server.',
  },
  bs: {
    headline_wedding: 'Naše vjenčanje vašim očima', headline_engagement: 'Naše zaruke vašim očima', headline_birthday: 'Rođendan vašim očima', headline_other: 'Naše slavlje vašim očima',
    shareLink: 'Ovo je link za dijeljenje: gosti bi mogli gledati vaš folder. Koristite „Request files“ (Dateien anfordern).', refused: 'pCloud ne prihvata ovaj link (pogrešan, obrisan ili istekao).',
    linkLabel: 'pCloud link za slanje fajlova', linkHelp: 'pCloud: desni klik na mapu → Request files (Zatraži datoteke) → kopirajte link i zalijepite ovdje.', copy: 'Kopiraj adresu strane za goste', copied: 'Kopirano', badLink: 'Prvo zalijepite pCloud link', noLink: 'Otvorite ovu stranu preko QR koda s pozivnice.',
    send: 'Prenesi sada', limit: 'najviše {max} po datoteci', private: 'Samo {names} i njihov fotograf imaju pristup vašim datotekama.', gallery: 'Privatna galerija',
    eventTitle: 'Slavlje i kartica', eventType: 'Vrsta slavlja', wedding: 'Svadba', engagement: 'Vjeridba', birthday: 'Rođendan', other: 'Drugo', eventNames: 'Ime (ili imena)', eventDate: 'Datum (neobavezno)', customHeadline: 'Vlastiti naslov (neobavezno)', save: 'Spremi', saved: 'Spremljeno', card: 'Preuzmi karticu (PNG)', testCard: 'TEST – NE ŠTAMPATI', allEvents: 'Sva slavlja', event: 'Slavlje',
    intro: 'Podijelite s nama trenutke koje ste zabilježili. Bez aplikacije i bez računa.',
    name: 'Vaše ime (neobavezno)', choose: 'Odaberite fotografije i videe', files: 'Odaberi iz „Datoteka“',
    hint: 'Ostavite ovu stranicu otvorenom dok se sve ne prenese. Neki telefoni smanje ili pretvore slike odabrane iz galerije; opcija „Datoteke“ šalje datoteku nepromijenjenu.',
    waiting: 'Čeka', saving: 'Spremanje…', done: 'Preneseno', retrying: 'Veza prekinuta – ponovni pokušaj…', retry: 'Pokušaj ponovo', remove: 'Ukloni',
    progress: 'Preneseno {done} od {total}', thanksTitle: 'Hvala vam!', thanks: 'Sigurno je stiglo datoteka: {n}.',
    more: 'Uvijek možete dodati još.', failedSome: 'Nije preneseno datoteka: {n}.',
    closed: 'Prijenos je trenutno zatvoren.', nojs: 'Molimo uključite JavaScript.',
    e_unsupported_type: 'Ova vrsta datoteke nije podržana', e_too_large: 'Datoteka je prevelika', e_empty_file: 'Datoteka je prazna ili oštećena',
    e_storage_full: 'Prostor je popunjen – javite mladencima', e_rate_limited: 'Previše prijenosa – sačekajte trenutak', e_uploads_closed: 'Prijenos je zatvoren',
    e_generic: 'Prijenos nije uspio',
    admin: 'Privatni dio', password: 'Lozinka', signin: 'Prijava', signout: 'Odjava', e_wrong_password: 'Pogrešna lozinka', e_login_limited: 'Previše pokušaja – pokušajte za nekoliko minuta', e_admin_not_configured: 'Na serveru nije postavljena administratorska lozinka',
    photos: 'Fotografije', videos: 'Videi', all: 'Sve', type: 'Vrsta', guest: 'Gost', everyone: 'Svi gosti', anonymous: 'Bez imena', search: 'Traži ime ili datoteku', sort: 'Poredak',
    newest: 'Najnovije prvo', oldest: 'Najstarije prvo', largest: 'Najveće prvo', smallest: 'Najmanje prvo', byName: 'Naziv datoteke A–Ž', byGuest: 'Gost A–Ž',
    count: 'Datoteke', used: 'Zauzeto', remaining: 'Slobodno', capacity: 'Kapacitet', unknown: 'Nije postavljeno', pending: 'U toku',
    selectShown: 'Označi sve prikazano', clear: 'Poništi', selected: 'Označeno: {n}', zipSelected: 'Preuzmi ZIP', del: 'Obriši', confirmDelete: 'Trajno obrisati datoteka: {n}? Ovo se ne može poništiti.',
    download: 'Preuzmi', close: 'Zatvori', loadMore: 'Učitaj još', zipAll: 'Izvezi sve (ZIP)', zipPart: 'Izvezi dio {n} (ZIP)', empty: 'Još nema datoteka.',
    install: 'Instaliraj aplikaciju', iosInstall: 'Instalacija na iPhone/iPad: otvorite stranicu u Safariju, dodirnite „Podijeli“, zatim „Dodaj na početni ekran“.',
    branding: 'Koristi se privremeni dizajn. Dodajte u mapu „branding“: {list}', qr: 'QR kod', noPreview: 'Nema pregleda', offline: 'Nema veze sa serverom.',
  },
};

const stored = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
const detect = () => {
  for (const l of navigator.languages || [navigator.language]) {
    const p = String(l).slice(0, 2).toLowerCase();
    if (p === 'de') return 'de';
    if (['bs', 'hr', 'sr'].includes(p)) return 'bs';
    if (p === 'en') return 'en';
  }
  return 'de';
};
export let lang = T[stored()] ? stored() : detect();
export const t = (key, vars = {}) => (T[lang][key] ?? T.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
export const locale = () => ({ de: 'de-CH', en: 'en-GB', bs: 'bs-BA' })[lang];
export const size = (b) => {
  const u = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = b > 0 ? Math.min(u.length - 1, Math.floor(Math.log(b) / Math.log(1024))) : 0;
  return `${(b / 1024 ** i).toLocaleString(locale(), { maximumFractionDigits: i > 1 ? 1 : 0 })} ${u[i]}`;
};

/** Translates [data-i18n] elements and builds the DE/EN/BS switcher. */
export function initI18n(onChange = () => {}) {
  const apply = () => {
    document.documentElement.lang = lang;
    for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
    for (const b of document.querySelectorAll('.langs button')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
    onChange();
  };
  for (const b of document.querySelectorAll('.langs button')) {
    b.addEventListener('click', () => {
      lang = b.dataset.lang;
      try { localStorage.setItem('lang', lang); } catch { /* private mode */ }
      apply();
    });
  }
  apply();
}
