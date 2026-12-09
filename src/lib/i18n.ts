// All text på den publika sidan, på engelska (standard) och svenska (/sv).
// Ändra text här – sidorna hämtar allt från den här filen.

export type Sprak = 'en' | 'sv';

export function sprakFran(param: string | undefined): Sprak {
	return param === 'sv' ? 'sv' : 'en';
}

// Bygger en länk i rätt språk, t.ex. lank('sv', '/#om') -> '/sv#om', lank('en', '/#arbete') -> '/#arbete'
export function lank(sprak: Sprak, sti: string) {
	if (sprak === 'en') return sti;
	return sti === '/' ? '/sv' : sti.startsWith('/#') ? `/sv${sti.slice(1)}` : `/sv${sti}`;
}

export const text = {
	en: {
		nav: { om: 'About', arbete: 'Work', kontakt: 'Contact' },
		hoppa: 'Skip to content',
		sprakbyte: { etikett: 'SV', namn: 'Svenska', lang: 'sv' },
		tema: { tillMork: 'Dark mode', tillLjus: 'Light mode' },
		huvudmeny: 'Main menu',
		meny: { oppna: 'Menu', stang: 'Close' },
		nyFlik: '(opens in a new tab)',
		ogAlt: 'Nicole Boman on stage, black and white',

		start: {
			titel: 'Nicole Boman – keynote speaker, AI educator and AI consultant',
			beskrivning: 'Nicole Boman – keynote speaker, AI educator and AI consultant. I help organisations put AI and agents to work in everyday tasks.',
			heroAlt: 'Nicole Boman on stage in a leather jacket, gesturing to the audience, black and white',
			titlar: 'Keynote speaker, AI educator and AI consultant',
			intro: "I'm Nicole. I talk about AI on stage and build with it in between.",

			om: {
				etikett: 'About',
				stycken: [
					'I translate AI into your everyday work. From the first prompt to agents that do the work for you. On stage, in the classroom or at your office.',
					'What you learn should be usable the day after.'
				],
				bildAlt: 'Nicole Boman speaking on a runway stage, surrounded by an audience',
				portrattAlt: 'Portrait of Nicole Boman in a pink striped shirt against a woven wall hanging'
			},

			bevis: {
				etikett: 'In the room',
				siffror: '170+ talks, courses and workshops since 2025, for more than 40 organisations.',
				citatEtikett: 'From course participants, translated from Swedish',
				citat: [
					'Deeply knowledgeable, a great teacher, inspiring.',
					'Absolutely one of the best courses I have ever taken.'
				],
			},

			arbete: {
				etikett: 'Work',
				scenAlt: 'Nicole Boman on a dark stage in a leather jacket, holding her phone, audience in the foreground',
				via: 'via',
				rad: 'Keynotes, training, AI mapping and one-to-one coaching',
				studio: 'https://studiosten.se/en/speaker'
			}
		},

		kontakt: {
			etikett: 'Contact',
			rubrik: 'Contact',
			linkedin: 'Message me on LinkedIn',
			sverige: 'Sweden',
			sprakResor: 'Talks in English and Swedish · Based in Sweden, available worldwide',
			foto: 'Photo: Glide Photos, Gustaf Kumlin'
		},
	},

	sv: {
		nav: { om: 'Om', arbete: 'Arbete', kontakt: 'Kontakt' },
		hoppa: 'Hoppa till innehållet',
		sprakbyte: { etikett: 'EN', namn: 'English', lang: 'en' },
		tema: { tillMork: 'Mörkt läge', tillLjus: 'Ljust läge' },
		huvudmeny: 'Huvudmeny',
		meny: { oppna: 'Meny', stang: 'Stäng' },
		nyFlik: '(öppnas i en ny flik)',
		ogAlt: 'Nicole Boman på scen, svartvitt',

		start: {
			titel: 'Nicole Boman – keynote speaker, AI-utbildare och AI-konsult',
			beskrivning: 'Nicole Boman – keynote speaker, AI-utbildare och AI-konsult. Jag hjälper organisationer att använda AI och agenter i vardagen.',
			heroAlt: 'Nicole Boman på scen i skinnjacka, gestikulerar mot publiken, svartvitt',
			titlar: 'Keynote speaker, AI-utbildare och AI-konsult',
			intro: 'Jag är Nicole. Jag pratar AI på scen och bygger med den däremellan.',

			om: {
				etikett: 'Om',
				stycken: [
					'Jag översätter AI till ert vardagsjobb. Från första prompten till agenter som gör jobbet åt er. På scen, i utbildningssalen eller på ert kontor.',
					'Det ni lär er ska gå att använda dagen efter.'
				],
				bildAlt: 'Nicole Boman föreläser på en catwalkscen, omgiven av publik',
				portrattAlt: 'Porträtt av Nicole Boman i rosa randig skjorta framför en vävd bonad'
			},

			bevis: {
				etikett: 'I rummet',
				siffror: '170+ föreläsningar, kurser och workshops sedan 2025, för mer än 40 organisationer.',
				citatEtikett: 'Från kursdeltagare',
				citat: [
					'Djupt kunnig, pedagogisk, inspirerande.',
					'Det är absolut en av de bästa kurserna jag någonsin gått.'
				],
			},

			arbete: {
				etikett: 'Arbete',
				scenAlt: 'Nicole Boman på en mörk scen i skinnjacka med mobilen i handen, publik i förgrunden',
				via: 'via',
				rad: 'Föreläsningar, utbildningar, AI-kartläggning och coachning',
				studio: 'https://studiosten.se/forsta'
			}
		},

		kontakt: {
			etikett: 'Kontakt',
			rubrik: 'Kontakt',
			linkedin: 'Skriv till mig på LinkedIn',
			sverige: 'Sverige',
			sprakResor: 'Föreläser på svenska och engelska · Bor i Sverige, reser gärna',
			foto: 'Foto: Glide Photos, Gustaf Kumlin'
		},
	}
} as const;
