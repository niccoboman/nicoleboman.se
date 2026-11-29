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
			titel: 'Nicole Boman – AI consultant, AI educator and keynote speaker',
			beskrivning: 'Nicole Boman – AI consultant, AI educator and keynote speaker. I help organisations put AI and agents to work in everyday tasks.',
			heroAlt: 'Nicole Boman on stage in a leather jacket, gesturing to the audience, black and white',
			titlar: 'AI consultant, AI educator and keynote speaker',
			roller: ['Keynote speaker', 'AI and agents'],
			intro: "I'm Nicole. I talk about AI on stage and build with it at home.",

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
				siffror: [
					{ tal: '170+', av: '', text: 'talks, courses and workshops since 2025' },
					{ tal: '40+', av: '', text: 'organisations' }
				],
				citatEtikett: 'From course participants, translated from Swedish',
				citat: [
					'Deeply knowledgeable, a great teacher, inspiring.',
					'Nicole had fantastic energy combined with deep knowledge of the subject. 10/10!',
					'An incredibly professional course leader with drive, passion and energy all day long!',
					'Absolutely one of the best courses I have ever taken.'
				],
			},

			arbete: {
				etikett: 'Work',
				scenAlt: 'Nicole Boman on a dark stage in a leather jacket, holding her phone, audience in the foreground',
				via: 'via',
				rad: 'Keynotes, training, AI mapping and 1:1 coaching',
				studio: 'https://studiosten.se/en/'
			}
		},

		kontakt: {
			etikett: 'Contact',
			rubrik: ['Shall we', 'talk?'],
			text: 'Message me on LinkedIn. I reply faster than a chatbot. Almost.',
			linkedin: 'Slide into my DMs',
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
			titel: 'Nicole Boman – AI-konsult, AI-utbildare och keynote speaker',
			beskrivning: 'Nicole Boman – AI-konsult, AI-utbildare och keynote speaker. Jag hjälper organisationer att använda AI och agenter i vardagen.',
			heroAlt: 'Nicole Boman på scen i skinnjacka, gestikulerar mot publiken, svartvitt',
			titlar: 'AI-konsult, AI-utbildare och keynote speaker',
			roller: ['Keynote speaker', 'AI och agenter'],
			intro: 'Jag är Nicole. Jag pratar AI på scen och bygger med den hemma.',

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
				siffror: [
					{ tal: '170+', av: '', text: 'föreläsningar, kurser och workshops sedan 2025' },
					{ tal: '40+', av: '', text: 'organisationer' }
				],
				citatEtikett: 'Från kursdeltagare',
				citat: [
					'Djupt kunnig, pedagogisk, inspirerande.',
					'Nicole hade fantastisk energi kombinerat med djup kunskap om ämnet. 10/10!',
					'Otroligt proffsig kursledare som hade driv, passion och energi genom hela dagen!',
					'Det är absolut en av de bästa kurserna jag någonsin gått.'
				],
			},

			arbete: {
				etikett: 'Arbete',
				scenAlt: 'Nicole Boman på en mörk scen i skinnjacka med mobilen i handen, publik i förgrunden',
				via: 'via',
				rad: 'Föreläsningar, utbildningar, AI-kartläggning och coachning',
				studio: 'https://studiosten.se/'
			}
		},

		kontakt: {
			etikett: 'Kontakt',
			rubrik: ['Ska vi', 'prata?'],
			text: 'Skriv på LinkedIn. Jag svarar snabbare än en chattbot. Nästan.',
			linkedin: 'Hör av dig på LinkedIn',
			sverige: 'Sverige',
			sprakResor: 'Föreläser på svenska och engelska · Bor i Sverige, reser gärna',
			foto: 'Foto: Glide Photos, Gustaf Kumlin'
		},
	}
} as const;
