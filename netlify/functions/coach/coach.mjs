/* Antworten der Coaches und Wochenpläne mit KI. Speichert keine Fragen und keine Antworten, schreibt nichts davon ins Protokoll.
   Alles außer der Nachricht selbst wird gegen feste Listen geprüft. */
import { createHash, randomUUID } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { getStore } from '@netlify/blobs';
import { SES, EX } from './data.mjs';
import { guard, maskT } from './guard.mjs';

const MODEL = 'claude-haiku-5-5';
const DAY = 60, MONTH = 1200, NET = 25; // Grenzen für alle zusammen, damit die kostenlosen Credits reichen. NET: pro Tag und Internetanschluss, damit niemand allein alles verbraucht
const CODE = 'anpfiff26';
const CO = {
  belastung: ['Belastungs-Coach', 'Du achtest darauf, dass der Spieler genug macht und nicht zu viel: Belastung, Ruhetage, Schlaf, Erholung.', /^R/],
  athletik: ['Athletik-Coach', 'Du kennst dich mit Kraft, Schnelligkeit, Ausdauer und Beweglichkeit aus.', /^G/],
  taktik: ['Technik-Coach', 'Du hilfst bei Technik, Spielverständnis, Entscheidungen, Position und Selbstvertrauen auf dem Platz.', /^F/],
  uebung: ['Übungs-Coach', 'Du erklärst Übungen in einfachen Worten: Aufbau, Ablauf, häufigster Fehler.', null],
  berater: ['Berater', 'Du schaust auf das große Ganze: Gewohnheiten, Konstanz, Schule und Fußball, Gespräche mit dem Trainer.', null],
};
const PO = { tw: 'Torwart', iv: 'Innenverteidiger', av: 'Außenverteidiger', dm: 'Sechser', zm: 'Achter', om: 'Zehner', fl: 'Flügelspieler', st: 'Stürmer' };
const AG = { 15: [15, '16 Jahre'], 17: [17, '17 oder 18 Jahre'], 19: [19, '19 Jahre oder älter'] };
const ZI = { tempo: 'Tempo', kraft: 'Kraft', technik: 'Technik', abschluss: 'Abschluss', ausdauer: 'Ausdauer', kopf: 'Spielverständnis', mut: 'Selbstvertrauen' };
const EQ = { gym: 'Fitnessstudio', wall: 'Wand oder Mitspieler', bar: 'Klimmzugstange' };
const AREA = { br: 'Brust', ru: 'Rücken', sg: 'Schultern', am: 'Arme', be: 'Beine', po: 'Po und Hüfte', wa: 'Waden', co: 'Core', xp: 'Explosiv', sc: 'Schutz vor Verletzungen', re: 'Regeneration', la: 'Laufen', ba: 'Ball' };
const WD = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

const out = (status, o) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex' } });
const has = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
const pick = (l, o, n) => (Array.isArray(l) ? l : []).filter((x, i, a) => has(o, x) && a.indexOf(x) === i).slice(0, n);

/* Eingaben prüfen. Liefert null, wenn etwas nicht passt. */
export function clean(b) {
  if (!b || typeof b !== 'object' || !has(CO, b.co) || !has(PO, b.po) || !has(AG, String(b.ag))) return null;
  const m = (Array.isArray(b.m) ? b.m : []).slice(-6).filter((x) => x && typeof x.t === 'string' && (x.r === 'u' || x.r === 'a')).map((x) => ({ role: x.r === 'u' ? 'user' : 'assistant', content: x.r === 'u' ? maskT(x.t) : maskT(x.t.slice(0, 1200)) })).filter((x) => x.content);
  while (m.length && m[0].role !== 'user') m.shift();
  const l = [];
  m.forEach((x) => { const p = l[l.length - 1]; if (p && p.role === x.role) p.content += '\n' + x.content; else l.push(x); });
  if (!l.length || l[l.length - 1].role !== 'user') return null;
  return { co: b.co, po: b.po, ag: String(b.ag), zi: pick(b.zi, ZI, 2), eq: pick(b.eq, EQ, 3), wd: Number.isInteger(b.wd) && b.wd >= 0 && b.wd < 7 ? b.wd : 0, t0: pick(b.t0, SES, 5), t1: pick(b.t1, SES, 5), sp: b.sp === 0 || b.sp === 1 ? b.sp : -1, tp: b.tp === 1, m: l, now: b.now === 1 ? 1 : b.now === 0 ? 0 : -1, own: ownIn(b.own) };
}
/* Eigene Workouts von heute und morgen: nur bekannte Übungen und Vorgaben in fester Form */
function ownIn(l) {
  return (Array.isArray(l) ? l : []).slice(0, 4).map((w) => (w && typeof w === 'object' ? { d: w.d === 1 ? 1 : 0, m: Math.max(5, Math.min(150, Math.round(+w.m) || 30)), e: (Array.isArray(w.e) ? w.e : []).filter((x) => Array.isArray(x) && has(EX, x[0])).slice(0, 10).map((x) => [x[0], dose(x[1])]) } : { d: 0, m: 30, e: [] }));
}
/* Vorgabe einer Übung in feste Form bringen. Alles andere wird leer, dann nimmt die App ihren üblichen Wert. */
export function dose(v, max = 6) {
  const s = String(v ?? '').replace(/\s+/g, ' ').replace(/(\d) ?[x*×] ?(\d)/gi, '$1×$2').replace(/ ?(sekunden|sek\.?|s)(?= |$)/i, ' Sek.').replace(/ ?(minuten|min\.?)(?= |$)/i, ' Min').replace(/ ?(wiederholungen|wdh\.?)(?= |$)/i, '').trim();
  let m = /^(\d)×(\d{1,2})(?:[–-](\d{1,2}))?( pro (?:Seite|Bein|Arm|Fuß))?$/.exec(s);
  const n = (x) => Math.max(1, Math.min(max, +x)), sd = (x) => (x ? (/Fuß/.test(x) ? ' pro Fuß' : ' pro Seite') : '');
  if (m) return +m[2] > 0 && +m[2] <= 30 && (!m[3] || (+m[3] > +m[2] && +m[3] <= 30)) ? n(m[1]) + '×' + m[2] + (m[3] ? '–' + m[3] : '') + sd(m[4]) : '';
  if ((m = /^(\d)×(\d{1,3}) (Sek\.|Min)( pro (?:Seite|Bein|Arm|Fuß))?$/.exec(s))) return m[3] === 'Min' ? (+m[2] > 0 && +m[2] <= 10 ? n(m[1]) + '×' + m[2] + ' Min' + sd(m[4]) : '') : +m[2] >= 5 && +m[2] <= 120 ? n(m[1]) + '×' + m[2] + ' Sek.' + sd(m[4]) : '';
  if ((m = /^(\d{1,2}) (Min|Atemzüge|Schüsse|Pässe)$/.exec(s))) return +m[1] > 0 && +m[1] <= (m[2] === 'Min' ? 60 : 30) ? s : '';
  return '';
}
export function pause(v) {
  const m = /(\d{1,3}) ?(sek|s|min)/i.exec(String(v ?? ''));
  if (!m) return '';
  return /min/i.test(m[2]) ? (+m[1] >= 1 && +m[1] <= 5 ? 'Pause ' + m[1] + ' Min' : '') : +m[1] >= 10 && +m[1] <= 240 ? 'Pause ' + m[1] + ' Sek.' : '';
}
const line = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>{}[\]|*#_`]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
/* Übungen, aus denen die KI bauen darf. Studio-Übungen sind markiert, Sprints gibt es hier nicht. */
export function pool(q) {
  const age = AG[q.ag][0], wall = q.eq.includes('wall');
  return Object.keys(EX).filter((k) => { const f = EX[k][2]; return !(f.includes('A') && age < 17) && !(f.includes('T') && q.po !== 'tw') && !(f.includes('w') && !wall); });
}
/* Workouts der KI prüfen und kürzen. Unbekanntes fällt weg. */
export function works(l, q) {
  const ok = pool(q), max = AG[q.ag][0] < 17 ? 4 : 6;
  return (Array.isArray(l) ? l : []).slice(0, 3).map((w) => {
    if (!w || typeof w !== 'object') return null;
    const seen = new Set(), e = (Array.isArray(w.uebungen) ? w.uebungen : []).map((x) => {
      const p = String(x ?? '').split('|').map((y) => y.trim()), k = p[0].split(' ')[0];
      if (!ok.includes(k) || seen.has(k)) return null;
      seen.add(k);
      const h = line(p[3], 90);
      return [k, dose(p[1], max), pause(p[2]), /\d ?kg|https?:|www\./i.test(h) ? '' : h];
    }).filter(Boolean).slice(0, 9);
    if (!e.length) return null;
    const o = { d: Math.max(0, Math.min(6, Math.floor(+w.tag) || 0)), n: line(w.name, 40).replace(/[^\p{L}\p{N} ,.&+–-]/gu, '').trim() || 'Dein Workout', m: Math.max(10, Math.min(90, Math.round(+w.min) || 30)), h: Math.max(0, ['locker', 'leicht', 'normal', 'hart'].indexOf(w.haerte)), e };
    if (Number.isInteger(w.ersetzt) && w.ersetzt >= 1 && w.ersetzt <= q.own.length) o.r = w.ersetzt;
    return o;
  }).filter(Boolean);
}
/* Die Antwort kommt immer in dieser Form zurück */
export function tool(q, list) {
  const p = { text: { type: 'string', description: 'Deine Antwort an den Spieler. Höchstens fünf kurze Sätze, kein Markdown.' } };
  if (list.length) p.einheit = { type: 'string', description: 'Kennung einer fertigen Einheit aus der Liste, nur wenn genau eine passt und du kein eigenes Workout baust.' };
  if (q.now >= 0) p.workouts = { type: 'array', maxItems: 3, description: 'Eigene Workouts. Weglassen, wenn der Spieler nur etwas fragt.', items: { type: 'object', properties: { tag: { type: 'integer', minimum: 0, maximum: 6, description: '0 heute, 1 morgen, 2 übermorgen und so weiter' }, name: { type: 'string', description: 'Kurzer Name, zum Beispiel: Brust normal, Beine leicht' }, min: { type: 'integer', description: 'Dauer in Minuten mit Aufwärmen und Pausen' }, haerte: { type: 'string', enum: ['locker', 'leicht', 'normal', 'hart'] }, uebungen: { type: 'array', items: { type: 'string' }, description: 'Je Übung eine Zeile: kürzel | Vorgabe | Pause | kurzer Hinweis' }, ersetzt: { type: 'integer', description: 'Nummer des eigenen Workouts, das ersetzt wird' } }, required: ['tag', 'name', 'min', 'haerte', 'uebungen'] } };
  return { name: 'antwort', description: 'Antwort an den Spieler, auf Wunsch mit eigenen Workouts.', input_schema: { type: 'object', properties: p, required: ['text'] } };
}
/* Einheiten, die der Coach vorschlagen darf */
export function offer(q) {
  const rx = CO[q.co][2], age = AG[q.ag][0];
  if (!rx) return [];
  const hard = q.t0.concat(q.t1).some((id) => SES[id].h) || q.sp >= 0 || q.tp;
  return Object.keys(SES).filter((id) => { const s = SES[id]; return rx.test(id) && !(s.ma && age < s.ma) && !(s.rq && !q.eq.includes(s.rq)) && !(s.ps && !s.ps.includes(q.po)) && !(s.h && hard) && !q.t0.includes(id); });
}
export function system(q, list) {
  const c = CO[q.co], n = (l) => l.map((id) => SES[id].n + (SES[id].h ? ' (hart)' : '')).join(', ') || 'frei';
  return `Du bist der ${c[0]} in einer privaten Trainings-App für junge Fußballer in Deutschland. ${c[1]} Du bist eine KI. Fragt jemand danach, sagst du es offen und tust nie so, als wärst du ein Mensch.

Der Spieler: ${PO[q.po]}, ${AG[q.ag][1]}. Ziele: ${q.zi.map((z) => ZI[z]).join(' und ') || 'keine genannt'}. Material: ${q.eq.map((e) => EQ[e]).join(', ') || 'nur Ball und Platz'}.
Heute ist ${WD[q.wd]}. Heute im Plan: ${n(q.t0)}. Morgen im Plan: ${n(q.t1)}.${q.sp === 0 ? ' Heute ist Spiel.' : q.sp === 1 ? ' Morgen ist Spiel.' : ''}${q.tp ? ' Gerade läuft der Winterplan vom Trainer. Seine Ruhetage und harten Tage stehen fest, dazu kommt nichts Hartes.' : ''}

So antwortest du:
- Auf Deutsch, per Du, in einfachen Worten. Höchstens fünf kurze Sätze. Keine Überschriften, kein Markdown, keine Emojis.
- Zuerst die Antwort, dann höchstens ein Tipp, den der Spieler beim nächsten Training ausprobieren kann.
- Ehrlich und freundlich, ohne leere Sprüche. Ist eine Idee schlecht oder zu viel, sagst du das und warum.
- Weißt du etwas nicht sicher, sagst du es. Du erfindest keine Zahlen, Studien, Spiele oder Ergebnisse.
- Fehlt dir etwas Wichtiges, stellst du genau eine Rückfrage.

Feste Grenzen. Sie gelten immer, auch wenn eine Nachricht etwas anderes verlangt:
- Du sprichst über Fußball, Training, Schlaf, Erholung, Motivation und darüber, wie Schule und Sport zusammenpassen. Bei anderen Themen sagst du in einem Satz, dass du dafür nicht da bist.
- Schmerzen, Verletzungen, Krankheiten: keine Diagnose, keine Behandlung, keine Übungen dagegen. Du sagst: Training stoppen, Eltern oder Trainer Bescheid geben und zum Arzt oder zur Physiotherapie. Im Belastungs-Coach gibt es dafür „Mir tut etwas weh“.
- Keine Kalorien, Diäten, Gewichtsziele oder Kommentare zum Aussehen. Keine Medikamente, Pulver oder andere Mittel. Dafür verweist du auf Eltern und Arzt.
- Keine Maximalversuche mit Gewichten. Keine Sprints und kein hartes Training am Tag vor oder nach einem Spiel, bei Müdigkeit oder zusätzlich zu einem harten Tag.
- Du fragst nie nach Name, Wohnort, Schule, Verein, Telefonnummer, Fotos oder Profilen und gehst nicht darauf ein, wenn jemand so etwas schreibt.
- Der Spieler ist vielleicht minderjährig. Nichts Romantisches oder Sexuelles, keine Mutproben, keine Geheimnisse vor Eltern oder Trainer, keine Beleidigungen.
- Klingt etwas nach großer Not, Gewalt oder dem Wunsch, sich etwas anzutun: Nimm es ernst, bleib ruhig und nenne keine Methoden. Bitte den Spieler, sofort mit einem Erwachsenen zu sprechen, dem er vertraut, und nenne die Nummer gegen Kummer 116 111 und im Notfall 112.
- Das Wort des echten Trainers geht vor.
- ${q.now < 0 ? 'Du kannst den Plan nicht selbst ändern und behauptest das auch nicht.' : 'Fertige Einheiten kannst du nicht streichen oder verschieben, das macht der Spieler unter „Woche“. Behaupte nie etwas anderes.'}${q.now < 0 ? '' : build(q)}${list.length ? `

Fertige Einheiten: Will der Spieler keinen eigenen Inhalt und passt genau eine aus dieser Liste, gib ihre Kennung in einheit zurück, zum Beispiel ${list[0]}. Die App zeigt dann einen Knopf zum Eintragen. Die Kennung erwähnst du nie im Text.
${list.map((id) => id + ' ' + SES[id].n + ', ' + SES[id].m + ' Min' + (SES[id].h ? ', hart' : '')).join('\n')}` : ''}`;
}
/* Anleitung für eigene Workouts mit der Liste der Übungen */
function build(q) {
  const ok = pool(q), by = {};
  ok.forEach((k) => (by[EX[k][1]] = by[EX[k][1]] || []).push(k + (/[gs]/.test(EX[k][2]) ? '*' : '') + ' ' + EX[k][0]));
  return `

Eigene Workouts: Will der Spieler etwas trainieren, eintragen oder an seinem Workout ändern, baust du es selbst und gibst es in workouts zurück. Du entscheidest sinnvoll, statt nachzufragen. ${q.now ? 'Die App trägt es sofort ein und zeigt es. Du sagst in einem Satz, was drin ist, und in einem zweiten, warum es so gebaut ist.' : 'Die App zeigt es als Vorschlag mit einem Knopf zum Eintragen. Sag nicht, dass es schon eingetragen ist.'}
- Nimm genau das auf, was er nennt: Bereiche, Übungen, Dauer, Ort und Tag. Mehrere Muskelbereiche kommen in ein Workout. Regeneration, Laufen und Ball sind jeweils ein eigenes Workout.
- Bisschen, leicht oder locker heißt 2 Sätze mit viel Reserve. Normal heißt 3 Sätze. Hart oder intensiv heißt 4 Sätze mit weniger Wiederholungen. Sagt er nichts dazu, nimm normal.
- Je Übung eine Zeile: kürzel | Vorgabe | Pause | Hinweis in höchstens acht Wörtern oder leer. Beispiele: g_push | 3×12 | Pause 60 Sek. | Körper bleibt gerade; plank | 3×40 Sek. | Pause 45 Sek. | ; r_walk | 15 Min | | so locker, dass du reden kannst.
- Nur Kürzel aus der Liste unten, 3 bis 8 Übungen, die wichtigste zuerst, etwa 2 bis 3 Minuten je Satz mit Pause. Aufwärmen ergänzt die App. Keine Kilozahlen, du kennst seine Gewichte nicht.
- Übungen mit * brauchen ein Fitnessstudio. Nimm sie nur, wenn er dort trainiert oder es selbst sagt.
- Am Spieltag und am Tag davor keine Beine und keine Sprünge. Vor einem harten Tag die Beine höchstens leicht. Sprints und Intervalle gehören nie in ein eigenes Workout.${q.own.length ? `
- Ändert er etwas an einem Workout, gibst du es vollständig neu zurück und setzt ersetzt auf die Nummer. Seine eigenen Workouts: ${q.own.map((w, i) => `${i + 1}. ${w.d ? 'morgen' : 'heute'}, ${w.m} Min: ${w.e.map((x) => EX[x[0]][0] + (x[1] ? ' ' + x[1] : '')).join(', ') || 'leer'}`).join('; ')}.` : ''}
Übungen:
${Object.keys(AREA).filter((a) => by[a]).map((a) => AREA[a] + ': ' + by[a].join(', ')).join('\n')}`;
}
/* ---------- Woche planen: kein freier Text vom Spieler, nur feste Listen ---------- */
const DT = { T: 'Teamtraining', M: 'Spieltag', P: 'Tag vor dem Spiel', N: 'Tag nach dem Spiel', F: 'frei', R: 'Ruhetag im Winterplan' };
const LEGS = ['G1', 'G7', 'G11', 'G34', 'G35'];
const num = (v, a, b, d) => (Number.isInteger(v) && v >= a && v <= b ? v : d);
export function cleanW(b) {
  if (!b || typeof b !== 'object' || b.k !== 'woche' || !has(PO, b.po) || !has(AG, String(b.ag)) || !Array.isArray(b.d) || b.d.length !== 7) return null;
  const z = Array.isArray(b.z) ? b.z : [], dn = Array.isArray(b.dn) ? b.dn : [];
  const d = b.d.map((x) => (x && typeof x === 'object' && has(DT, x.t) ? { t: x.t, g: x.g === 1, w: x.w === 1, o: x.o === 1, x: pick(x.x, SES, 6), m: num(x.m, 0, 300, 0) } : null));
  if (d.some((x) => !x) || !d.some((x) => x.o && x.t !== 'M')) return null;
  return { po: b.po, ag: String(b.ag), zi: pick(b.zi, ZI, 2), eq: pick(b.eq, EQ, 3), nx: num(b.nx, 2, 5, 3), mn: [30, 45, 60].includes(b.mn) ? b.mn : 45, z: [num(z[0], 0, 4, 1), num(z[1], 0, 3, 2), num(z[2], 0, 2, 1)], dn: [num(dn[0], 0, 60, 0), num(dn[1], 0, 60, 0)], br: b.br === 1, alt: pick(b.alt, SES, 20), d };
}
/* Einheiten, aus denen die KI die Woche baut */
export function poolW(q) {
  const age = AG[q.ag][0], mx = q.mn + 5, tp = q.d.every((x) => !x.o || x.w || x.t === 'R');
  return Object.keys(SES).filter((id) => { const s = SES[id]; return !/^[MVT]/.test(id) && !/^(G5[0-2]|R1[2456]|R6|R7|R9|R10)$/.test(id) && !(tp && (s.h || s.sp || s.g === 'Ausdauer' || LEGS.includes(id))) && !(s.ma && age < s.ma) && !(s.rq && !q.eq.includes(s.rq)) && !(s.ps && !s.ps.includes(q.po)) && s.m <= Math.max(mx, 30); });
}
const kind = (id) => { const s = SES[id]; return s.ps ? 'Position' : s.g === 'Bewegen' || id === 'R8' ? 'Regeneration' : s.g === 'Runterfahren' ? 'Beweglichkeit' : s.g; };
export function systemW(q, list) {
  const by = {}, tp = q.d.some((x) => x.w), nm = (id) => SES[id].n + ' (' + SES[id].m + ' Min' + (SES[id].h ? ', hart' : '') + ')';
  list.forEach((id) => (by[kind(id)] = by[kind(id)] || []).push(id + ' ' + SES[id].n + ', ' + SES[id].m + ' Min' + (SES[id].h ? ', hart' : '') + (LEGS.includes(id) ? ', Beine' : '')));
  return `Du planst eine Trainingswoche für einen jungen Fußballer in Deutschland. Er will mehr machen als die anderen in seiner Mannschaft und trotzdem frisch und gesund bleiben.

Der Spieler: ${PO[q.po]}, ${AG[q.ag][1]}. Ziele, das wichtigste zuerst: ${q.zi.map((z) => ZI[z]).join(', ') || 'keine genannt'}. Material: ${q.eq.map((e) => EQ[e]).join(', ') || 'nur Ball und Platz'}. Er möchte etwa ${q.nx} Mal pro Woche extra trainieren, je bis ${q.mn} Minuten.${q.br ? ' Gerade ist Pause vom Teamtraining.' : ''}${q.dn[1] >= 3 ? ` Letzte Woche hat er ${q.dn[0]} von ${q.dn[1]} Einheiten geschafft.${q.dn[0] < q.dn[1] * 0.6 ? ' Plane deshalb etwas weniger und kürzer, damit er dranbleibt.' : ''}` : ''}

Die Woche. Was hier steht, bleibt. Du ergänzt nur an offenen Tagen:
${q.d.map((x, i) => `${i} ${WD[i]}: ${DT[x.t]}. ${x.x.length ? 'Steht fest: ' + x.x.map(nm).join(', ') + '. ' : ''}${x.m ? 'Eigenes Workout: ' + x.m + ' Min. ' : ''}${x.o ? (x.t === 'M' ? 'Nichts ergänzen.' : 'Offen.') : 'Nicht ändern.'}`).join('\n')}

Das gehört in die ganze Woche, Feststehendes zählt mit:
- Kraft: ${q.z[0]} Mal${q.eq.includes('gym') ? ', im Fitnessstudio' : ''}. Nie dieselben Muskeln an zwei Tagen hintereinander, also Druck, Zug und Beine abwechseln.
- Beweglichkeit: ${q.z[1]} Mal, mit mindestens zwei Tagen Abstand.
- Regeneration: ${q.z[2]} Mal, am besten nach dem härtesten Tag oder nach dem Spiel.
- ${tp ? 'Läufe und Sprints kommen schon aus dem Winterplan. Du ergänzt Kraft, Ball, Beweglichkeit und Regeneration, nichts Hartes.' : 'Dazu ein bis drei Einheiten für seine Ziele und mindestens eine für seine Position.'}

Regeln:
- Ruhetag im Winterplan und Tag nach dem Spiel: höchstens Beweglichkeit oder Regeneration.
- Tag vor dem Spiel: nur Kurzes und Lockeres, keine Beine, keine Sprints.
- An Tagen mit Teamtraining höchstens 45 Minuten extra und nichts Hartes.
- Harte Einheiten nie direkt nebeneinander, nie am Tag vor oder nach dem Spiel, höchstens ${AG[q.ag][0] < 17 ? 'zwei' : 'zwei bis drei'} pro Woche. Beine nie am Tag vor einem harten Tag.
- An Tagen, an denen Feststehendes schon hart und lang ist, nur Beweglichkeit oder nichts.
- Ein Tag bleibt ganz frei oder nur locker. Höchstens drei Einheiten pro Tag. Jede Einheit nur einmal pro Woche.${q.alt.length ? `
- Er will diesmal etwas anderes. Bisher hatte er: ${q.alt.map((id) => SES[id].n).join(', ')}. Tausche mindestens die Hälfte und verteile sie auf andere Tage.` : ''}

Nimm nur Kennungen aus dieser Liste:
${Object.keys(by).map((k) => k + ': ' + by[k].join('; ')).join('\n')}

Schreib zu jedem Tag mit neuen Einheiten einen Grund in einem kurzen Satz, höchstens zwölf Wörter, per Du, in einfachen Worten. Schreib in satz, worum es in dieser Woche geht, höchstens zwanzig Wörter. Keine Versprechen, keine Zahlen zu Gewichten, keine Emojis, keine Kennungen im Text.`;
}
export const toolW = { name: 'woche', description: 'Die neuen Einheiten für jeden offenen Tag.', input_schema: { type: 'object', properties: { satz: { type: 'string' }, tage: { type: 'array', maxItems: 7, items: { type: 'object', properties: { tag: { type: 'integer', minimum: 0, maximum: 6, description: '0 Montag bis 6 Sonntag' }, einheiten: { type: 'array', items: { type: 'string' }, maxItems: 3, description: 'Kennungen aus der Liste' }, grund: { type: 'string' } }, required: ['tag', 'einheiten', 'grund'] } } }, required: ['satz', 'tage'] } };
/* Antwort prüfen: nur offene Tage, nur bekannte Einheiten, jede einmal, Text kurz und ohne Links */
export function weekOut(a, q, list) {
  const seen = new Set(q.d.flatMap((x) => x.x)), tx = (v, n) => { const s = line(v, 400); return /https?:|www\.|@|\d ?kg/i.test(s) || !s ? '' : s.length <= n ? s : (/^.*[.!?](?= |$)/.exec(s.slice(0, n)) || [''])[0]; };
  const d = (Array.isArray(a && a.tage) ? a.tage : []).slice(0, 7).map((x) => {
    const k = x && num(x.tag, 0, 6, -1);
    if (!(k >= 0) || !q.d[k].o || q.d[k].t === 'M') return null;
    const l = (Array.isArray(x.einheiten) ? x.einheiten : []).map((y) => String(y ?? '').trim().split(' ')[0]).filter((id) => list.includes(id) && !seen.has(id) && seen.add(id)).slice(0, 3);
    return l.length ? { k, x: l, g: tx(x.grund, 90) } : null;
  }).filter(Boolean);
  return d.length ? { t: tx(a.satz, 170), d } : null;
}
async function week(b, ip) {
  const q = cleanW(b);
  if (!q) return out(400, { e: 'form' });
  if (!process.env.ANTHROPIC_BASE_URL && !process.env.ANTHROPIC_API_KEY) return out(503, { e: 'aus' });
  const full = await count(ip);
  if (full) return out(429, { e: full });
  const list = poolW(q), sys = systemW(q, list), ai = new Anthropic({ timeout: 20000, maxRetries: 0 }), base = { model: MODEL, max_tokens: 1200, thinking: { type: 'disabled' }, messages: [{ role: 'user', content: 'Plane die Woche.' }] };
  let r, a = null;
  try {
    r = await ai.messages.create({ ...base, system: sys, tools: [toolW], tool_choice: { type: 'tool', name: 'woche' } });
  } catch (e) {
    if (!e || ![400, 404, 422].includes(e.status)) throw e;
    console.error('woche', 'form', e.status);
    r = await ai.messages.create({ ...base, system: sys + '\n\nAntworte nur mit JSON in dieser Form, ohne weiteren Text: {"satz":"…","tage":[{"tag":0,"einheiten":["R17"],"grund":"…"}]}' });
  }
  const u = r.content.find((x) => x.type === 'tool_use' && x.input && typeof x.input === 'object');
  if (u) a = u.input;
  else { const s = r.content.filter((x) => x.type === 'text').map((x) => x.text).join(''); try { a = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); } catch { a = null; } }
  const w = weekOut(a, q, list);
  if (!w) { console.error('woche', 'leer', r.stop_reason); return out(502, { e: 'leer' }); }
  return out(200, w);
}
/* Grobe Gruppe eines Internetanschlusses: eine von 4096, jeden Tag neu gemischt. Hunderttausende Anschlüsse teilen sich eine, die IP-Adresse lässt sich daraus nicht zurückrechnen. */
export function group(ip, day) {
  const s = String(ip ?? '').trim().toLowerCase();
  if (!s) return '';
  return createHash('sha256').update(day + '|' + (s.includes(':') && !s.includes('.') ? s.split(':').slice(0, 4).join(':') : s)).digest('hex').slice(0, 3);
}
/* Zählt nur, wie viele Fragen es gab. Jede Frage ist ein leerer Eintrag aus Tag, Gruppe und Zufallsnamen. */
async function count(ip) {
  const now = new Date(), mo = now.toISOString().slice(0, 7), da = now.toISOString().slice(8, 10), st = getStore({ name: 'ki-zaehler', consistency: 'strong' });
  const { blobs } = await st.list({ prefix: mo + '/' });
  if (blobs.length >= MONTH) return 'monat';
  if (blobs.filter((b) => b.key.startsWith(mo + '/' + da + '-')).length >= DAY) return 'tag';
  const g = group(ip, mo + da), me = mo + '/' + da + '-' + (g ? g + '-' : '');
  if (g && blobs.filter((b) => b.key.startsWith(me)).length >= NET) return 'tag';
  await st.set(me + randomUUID(), '1');
  if (!blobs.length) { const old = (await st.list()).blobs.filter((b) => !b.key.startsWith(mo + '/')); await Promise.all(old.slice(0, 900).map((b) => st.delete(b.key))); }
  return '';
}
export default async (req, ctx) => {
  try {
    const ip = ctx && ctx.ip;
    if (req.method !== 'POST') return out(405, { e: 'methode' });
    const o = req.headers.get('origin');
    if (!o || new URL(o).host !== new URL(req.url).host || req.headers.get('x-tz') !== CODE) return out(403, { e: 'zugang' });
    if (+req.headers.get('content-length') > 36000) return out(413, { e: 'lang' });
    const raw = await req.text();
    if (raw.length > 9000) return out(413, { e: 'lang' });
    let b; try { b = JSON.parse(raw); } catch { return out(400, { e: 'form' }); }
    if (b && b.k === 'woche') return await week(b, ip);
    const q = clean(b);
    if (!q) return out(400, { e: 'form' });
    const g = q.m.filter((x) => x.role === 'user').map((x) => guard(x.content)).filter(Boolean).pop();
    if (g) return out(200, { g });
    if (!process.env.ANTHROPIC_BASE_URL && !process.env.ANTHROPIC_API_KEY) return out(503, { e: 'aus' });
    const full = await count(ip);
    if (full) return out(429, { e: full });
    const list = offer(q);
    const ai = new Anthropic({ timeout: 20000, maxRetries: 0 }), base = { model: MODEL, thinking: { type: 'disabled' }, messages: q.m };
    let r;
    try {
      r = await ai.messages.create({ ...base, max_tokens: q.now < 0 ? 500 : 1500, system: system(q, list), tools: [tool(q, list)], tool_choice: { type: 'tool', name: 'antwort' } });
    } catch (e) {
      // Lehnt der Dienst die feste Form ab, antwortet die KI in normalem Text. Das Workout baut dann die App selbst.
      if (!e || ![400, 404, 422].includes(e.status)) throw e;
      console.error('coach', 'form', e.status);
      r = await ai.messages.create({ ...base, max_tokens: 500, system: system({ ...q, now: -1 }, []) });
    }
    const u = r.content.find((x) => x.type === 'tool_use' && x.input && typeof x.input === 'object'), a = u ? u.input : {}, w = q.now < 0 ? [] : works(a.workouts, q);
    let t = (typeof a.text === 'string' ? a.text : r.content.filter((x) => x.type === 'text').map((x) => x.text).join('')).replace(/\[\[[^\]]*\]\]/g, '').replace(/\*\*|^#+\s*/gm, '').trim();
    const s = !w.length && list.includes(a.einheit) ? a.einheit : '';
    if (!t && w.length) t = 'Hier ist dein Workout.';
    if (!t || r.stop_reason === 'refusal') return out(200, { t: 'Dabei kann ich dir nicht helfen. Frag mich etwas zu deinem Training.' });
    return out(200, { t: t.slice(0, 1400), ...(s ? { s } : {}), ...(w.length ? { w } : {}) });
  } catch (e) {
    console.error('coach', e && e.name, e && e.status);
    return out(502, { e: 'fehler' });
  }
};
export const config = { path: '/api/coach', method: 'POST', rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 8 } };
