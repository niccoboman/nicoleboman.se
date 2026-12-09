// Lekpanelen: färg, typsnitt och form för de fyra varianterna.
// Valen ligger i adressen (?p=rod&t=anton...) så att de följer med mellan varianter och in i mobilvyn.

export const paletter = [
	{ id: 'rod', namn: 'Röd', a: { bg: '#d22b2b', fg: '#f6f4ef', acc: '#1a1817' }, t: { yta: '#e9e5de', ytaFg: '#1a1817', bg: '#121110', list: '#1d1b1a', fg: '#e9e4da', acc: '#ee5149', dov: '#8f8880' } },
	{ id: 'svart', namn: 'Svart scen', a: { bg: '#0d0d0d', fg: '#f2efe9', acc: '#ee5149' }, t: { yta: '#000000', ytaFg: '#f2efe9', bg: '#0d0d0d', list: '#1a1a1a', fg: '#f2efe9', acc: '#ee5149', dov: '#8a8580' } },
	{ id: 'krita', namn: 'Krita', a: { bg: '#f6f4ef', fg: '#1a1817', acc: '#d22b2b' }, t: { yta: '#e9e5de', ytaFg: '#1a1817', bg: '#fbfaf7', list: '#ece8e1', fg: '#1a1817', acc: '#d22b2b', dov: '#7a7269' } },
	{ id: 'korsbar', namn: 'Körsbär', a: { bg: '#8a1c2b', fg: '#efdcd5', acc: '#f6f4ef' }, t: { yta: '#efdcd5', ytaFg: '#1a1817', bg: '#8a1c2b', list: '#74151f', fg: '#f6ebe6', acc: '#f3b6ad', dov: '#d9a9a5' } },
	{ id: 'rose', namn: 'Rosé', a: { bg: '#efdcd5', fg: '#8a1c2b', acc: '#1b1814' }, t: { yta: '#8a1c2b', ytaFg: '#f6ebe6', bg: '#efdcd5', list: '#e3c9c0', fg: '#1b1814', acc: '#8a1c2b', dov: '#7d625c' } },
	{ id: 'mossa', namn: 'Mossa', a: { bg: '#66704a', fg: '#f1ede4', acc: '#1a1817' }, t: { yta: '#f1ede4', ytaFg: '#1a1817', bg: '#2b2f20', list: '#363b28', fg: '#f1ede4', acc: '#c9d3a6', dov: '#9aa088' } }
] as const;

// Rubriktypsnitt: gäller verben på affischen och namnet i terminalen.
export const typer = [
	{ id: 'anton', namn: 'Anton', font: "'Anton', sans-serif", vikt: 400, var: 'normal' },
	{ id: 'smal', namn: 'Archivo smal', font: "'Archivo', sans-serif", vikt: 900, var: "'wdth' 62" },
	{ id: 'bred', namn: 'Archivo bred', font: "'Archivo', sans-serif", vikt: 800, var: "'wdth' 125" },
	{ id: 'bodoni', namn: 'Bodoni', font: "'Bodoni Moda', serif", vikt: 800, var: "'opsz' 18" },
	{ id: 'instrument', namn: 'Instrument Serif', font: "'Instrument Serif', serif", vikt: 400, var: 'normal' },
	{ id: 'jost', namn: 'Jost lätt', font: "'Jost', sans-serif", vikt: 300, var: 'normal' },
	{ id: 'mono', namn: 'Fragment Mono', font: "'Fragment Mono', monospace", vikt: 400, var: 'normal' }
] as const;

export const versaler = [
	{ id: 'upp', namn: 'VERSALER', varde: 'uppercase' },
	{ id: 'stor', namn: 'Stor bokstav', varde: 'none' },
	{ id: 'gem', namn: 'gemener', varde: 'lowercase' }
] as const;
export const stilar = [
	{ id: 'rak', namn: 'Rak', varde: 'normal' },
	{ id: 'kursiv', namn: 'Kursiv', varde: 'italic' }
] as const;
export const justeringar = [
	{ id: 'v', namn: 'Vänster', varde: 'flex-start' },
	{ id: 'c', namn: 'Mitten', varde: 'center' },
	{ id: 'h', namn: 'Höger', varde: 'flex-end' }
] as const;
export const horn = [
	{ id: 'rund', namn: 'Runda', varde: '10px' },
	{ id: 'skarp', namn: 'Skarpa', varde: '0px' },
	{ id: 'mjuk', namn: 'Mjuka', varde: '22px' }
] as const;

// Bilden som terminalen öppnar (open …). Bara godkända bilder ur static/bilder.
export const bilder = [
	{ id: 'scen', namn: 'Scen', fil: 'scen.webp', src: '/bilder/profil-900.webp', alt: 'Nicole Boman på en mörk scen i skinnjacka med mobilen i handen', pos: '58% 45%', ratio: '3 / 2' },
	{ id: 'svartvit', namn: 'Scen svartvit', fil: 'scen-svartvit.webp', src: '/bilder/scen-bw-1200.webp', alt: 'Nicole Boman på scen, svartvitt', pos: '50% 28%', ratio: '3 / 2' },
	{ id: 'publik', namn: 'Med publik', fil: 'publik.webp', src: '/bilder/publik-900.webp', alt: 'Nicole Boman föreläser omgiven av publik', pos: '50% 30%', ratio: '4 / 5' },
	{ id: 'portratt', namn: 'Porträtt', fil: 'portratt.webp', src: '/bilder/portratt-900.webp', alt: 'Porträtt av Nicole Boman i rosa randig skjorta', pos: '50% 18%', ratio: '4 / 5' },
	{ id: 'ingen', namn: 'Ingen bild', fil: '', src: '', alt: '', pos: '', ratio: '' }
] as const;
export const valdBild = () => bilder.find((b) => b.id === lek.b) ?? bilder[0];

export const standard = { p: 'rod', t: 'anton', c: 'upp', s: 'rak', j: 'v', h: 'rund', b: 'scen' };
export const lek = $state({ ...standard });

const hitta = <T extends { id: string }>(lista: readonly T[], id: string) => lista.find((x) => x.id === id) ?? lista[0];

export function lekStil() {
	const p = hitta(paletter, lek.p);
	const t = hitta(typer, lek.t);
	return [
		`--a-bg:${p.a.bg}`,
		`--a-fg:${p.a.fg}`,
		`--a-acc:${p.a.acc}`,
		`--t-yta:${p.t.yta}`,
		`--t-yta-fg:${p.t.ytaFg}`,
		`--t-bg:${p.t.bg}`,
		`--t-list:${p.t.list}`,
		`--t-fg:${p.t.fg}`,
		`--t-acc:${p.t.acc}`,
		`--t-dov:${p.t.dov}`,
		`--rub-font:${t.font}`,
		`--rub-vikt:${t.vikt}`,
		`--rub-var:${t.var}`,
		`--rub-case:${hitta(versaler, lek.c).varde}`,
		`--rub-stil:${hitta(stilar, lek.s).varde}`,
		`--rub-just:${hitta(justeringar, lek.j).varde}`,
		`--radie:${hitta(horn, lek.h).varde}`
	].join(';');
}

export function lasFran(sok: URLSearchParams) {
	for (const k of Object.keys(standard) as (keyof typeof standard)[]) {
		const v = sok.get(k);
		lek[k] = v ?? standard[k];
	}
}

export function somFraga() {
	const sok = new URLSearchParams();
	for (const k of Object.keys(standard) as (keyof typeof standard)[]) if (lek[k] !== standard[k]) sok.set(k, lek[k]);
	return sok.toString();
}
