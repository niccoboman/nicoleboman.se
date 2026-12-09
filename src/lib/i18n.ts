// All text på den publika sidan, på engelska (standard) och svenska (/sv).
// Ändra text här – sidorna hämtar allt från den här filen.
// Sajten är ett digitalt visitkort: namn, en mening, länkar.

export type Sprak = 'en' | 'sv';

export function sprakFran(param: string | undefined): Sprak {
	return param === 'sv' ? 'sv' : 'en';
}

// Bygger en länk i rätt språk, t.ex. lank('sv', '/') -> '/sv', lank('en', '/') -> '/'
export function lank(sprak: Sprak, sti: string) {
	if (sprak === 'en') return sti;
	return sti === '/' ? '/sv' : `/sv${sti}`;
}

export const text = {
	en: {
		hoppa: 'Skip to content',
		sprakbyte: { etikett: 'Svenska', lang: 'sv' },
		nyFlik: '(opens in a new tab)',
		ogAlt: 'Nicole Boman on stage, black and white',
		sverige: 'Sweden',
		foto: 'Photo: Glide Photos, Gustaf Kumlin',

		start: {
			titel: 'Nicole Boman – speaks, teaches and builds with AI and agents',
			beskrivning: 'Nicole Boman speaks, teaches and builds with AI and agents. AI consultant at Studio Stén, Sweden.',
			bildAlt: 'Nicole Boman on a dark stage in a leather jacket, holding her phone',
			// Varje verb länkar till Studio Sténs sida för just det
			verb: [
				{ ord: 'Speaks', href: 'https://studiosten.se/en/speaker' },
				{ ord: 'teaches', href: 'https://studiosten.se/en/courses' },
				{ ord: 'builds', href: 'https://studiosten.se/en/consulting' }
			],
			och: 'and',
			resten: 'with AI and agents.',
			via: 'AI consultant at Studio Stén. Talks in English and Swedish.',
			// Terminalen på startsidan
			terminal: {
				senast: 'Last login: today on ttys001',
				vem: 'whoami',
				gor: 'cat what-i-do.txt',
				bild: 'open stage.webp',
				lankar: 'ls links/',
				lankNamn: ['speaks/', 'teaches/', 'builds/'],
				bildAlt: 'Nicole Boman on stage in a leather jacket, black and white',
				hoppa: 'Show everything'
			}
		}
	},

	sv: {
		hoppa: 'Hoppa till innehållet',
		sprakbyte: { etikett: 'English', lang: 'en' },
		nyFlik: '(öppnas i en ny flik)',
		ogAlt: 'Nicole Boman på scen, svartvitt',
		sverige: 'Sverige',
		foto: 'Foto: Glide Photos, Gustaf Kumlin',

		start: {
			titel: 'Nicole Boman – föreläser, utbildar och bygger med AI och agenter',
			beskrivning: 'Nicole Boman föreläser, utbildar och bygger med AI och agenter. AI-konsult i Studio Stén.',
			bildAlt: 'Nicole Boman på en mörk scen i skinnjacka med mobilen i handen',
			verb: [
				{ ord: 'Föreläser', href: 'https://studiosten.se/forsta' },
				{ ord: 'utbildar', href: 'https://studiosten.se/kunna' },
				{ ord: 'bygger', href: 'https://studiosten.se/bygga' }
			],
			och: 'och',
			resten: 'med AI och agenter.',
			via: 'AI-konsult i Studio Stén. Föreläser på svenska och engelska.',
			terminal: {
				senast: 'Last login: i dag på ttys001',
				vem: 'whoami',
				gor: 'cat gör.txt',
				bild: 'open scen.webp',
				lankar: 'ls länkar/',
				lankNamn: ['föreläser/', 'utbildar/', 'bygger/'],
				bildAlt: 'Nicole Boman på scen i skinnjacka, svartvitt',
				hoppa: 'Visa allt'
			}
		}
	}
} as const;
