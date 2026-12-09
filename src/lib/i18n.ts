// All text på den publika sidan, på engelska (standard) och svenska (/sv).
// Ändra text här – sidorna hämtar allt från den här filen.
// Sajten är ett digitalt visitkort: namn, en mening, länkar. Plus /press med bio och bilder.

export type Sprak = 'en' | 'sv';

export function sprakFran(param: string | undefined): Sprak {
	return param === 'sv' ? 'sv' : 'en';
}

// Bygger en länk i rätt språk, t.ex. lank('sv', '/press') -> '/sv/press', lank('en', '/') -> '/'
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
			portrattAlt: 'Portrait of Nicole Boman in a pink striped shirt against a woven wall hanging',
			// Varje verb länkar till Studio Sténs sida för just det
			verb: [
				{ ord: 'Speaks', href: 'https://studiosten.se/en/speaker' },
				{ ord: 'teaches', href: 'https://studiosten.se/en/courses' },
				{ ord: 'builds', href: 'https://studiosten.se/en/consulting' }
			],
			och: 'and',
			resten: 'with AI and agents.',
			via: 'AI consultant at Studio Stén. Talks in English and Swedish.',
			press: 'Bio and press photos'
		},

		press: {
			titel: 'Bio and press photos – Nicole Boman',
			beskrivning: 'Short, medium and long bio of Nicole Boman, plus press photos to download.',
			rubrik: 'Bio and press photos',
			ingress: 'For event programmes, invitations and articles. Copy what you need.',
			tillbaka: 'Back',
			bioRubrik: 'Bio',
			kopiera: 'Copy',
			kopierad: 'Copied',
			ord: 'words',
			bios: [
				{
					namn: 'Short',
					text: 'Nicole Boman is an AI consultant at Studio Stén in Stockholm. She speaks, teaches and builds with AI and agents, in English and Swedish.'
				},
				{
					namn: 'Medium',
					text: 'Nicole Boman is an AI consultant at Studio Stén in Stockholm. She speaks, teaches and builds with AI and agents for organisations in Sweden and abroad. Her starting point is the work, not the technology: what people do today, in which tools and under which rules. She gives talks in English and Swedish.'
				},
				{
					namn: 'Long',
					text: 'Nicole Boman is an AI consultant at Studio Stén in Stockholm, where she has worked with AI since 2024. She gives talks on AI and agents, from first steps with generative AI to agents that work alongside you. She trains teams in the tools they already use, whether that is Copilot, ChatGPT or Claude, and runs workshops where participants build their own tools with AI agents. Together with clients she maps where AI is worth using, sets up the tools and builds agents into existing workflows. Her starting point is always the work, not the technology: what people do today, in which tools and under which rules. She gives talks in English and Swedish.'
				}
			],
			bilderRubrik: 'Photos',
			bilderText: 'Free to use with the photo credit below.',
			ladda: 'Download',
			bilder: [
				{ fil: '/press/nicole-boman-portratt.jpg', tumme: '/bilder/portratt-900.webp', alt: 'Portrait of Nicole Boman in a pink striped shirt against a woven wall hanging', namn: 'Portrait' },
				{ fil: '/press/nicole-boman-scen.jpg', tumme: '/bilder/profil-900.webp', alt: 'Nicole Boman on a dark stage in a leather jacket, holding her phone', namn: 'On stage' },
				{ fil: '/press/nicole-boman-publik.jpg', tumme: '/bilder/publik-900.webp', alt: 'Nicole Boman speaking on a runway stage, surrounded by an audience', namn: 'With audience' }
			],
			fotoKredit: 'Photo: Glide Photos, Gustaf Kumlin'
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
			portrattAlt: 'Porträtt av Nicole Boman i rosa randig skjorta framför en vävd bonad',
			verb: [
				{ ord: 'Föreläser', href: 'https://studiosten.se/forsta' },
				{ ord: 'utbildar', href: 'https://studiosten.se/kunna' },
				{ ord: 'bygger', href: 'https://studiosten.se/bygga' }
			],
			och: 'och',
			resten: 'med AI och agenter.',
			via: 'AI-konsult i Studio Stén. Föreläser på svenska och engelska.',
			press: 'Bio och pressbilder'
		},

		press: {
			titel: 'Bio och pressbilder – Nicole Boman',
			beskrivning: 'Kort, mellan och lång bio om Nicole Boman, plus pressbilder att ladda ner.',
			rubrik: 'Bio och pressbilder',
			ingress: 'För eventprogram, inbjudningar och artiklar. Kopiera det du behöver.',
			tillbaka: 'Tillbaka',
			bioRubrik: 'Bio',
			kopiera: 'Kopiera',
			kopierad: 'Kopierad',
			ord: 'ord',
			bios: [
				{
					namn: 'Kort',
					text: 'Nicole Boman är AI-konsult i Studio Stén i Stockholm. Hon föreläser, utbildar och bygger med AI och agenter, på svenska och engelska.'
				},
				{
					namn: 'Mellan',
					text: 'Nicole Boman är AI-konsult i Studio Stén i Stockholm. Hon föreläser, utbildar och bygger med AI och agenter åt organisationer i Sverige och utomlands. Hennes utgångspunkt är arbetet, inte tekniken: vad människor gör i dag, i vilka verktyg och inom vilka regler. Hon föreläser på svenska och engelska.'
				},
				{
					namn: 'Lång',
					text: 'Nicole Boman är AI-konsult i Studio Stén i Stockholm och har arbetat med AI sedan 2024. Hon föreläser om AI och agenter, från de första stegen med generativ AI till agenter som arbetar tillsammans med dig. Hon utbildar team i de verktyg de redan har, oavsett om det är Copilot, ChatGPT eller Claude. Hon håller också workshoppar där deltagarna bygger egna verktyg med AI-agenter. Tillsammans med kunder kartlägger hon var AI är värt att använda, sätter upp verktygen och bygger in agenter i befintliga arbetsflöden. Utgångspunkten är alltid arbetet, inte tekniken: vad människor gör i dag, i vilka verktyg och inom vilka regler. Hon föreläser på svenska och engelska.'
				}
			],
			bilderRubrik: 'Bilder',
			bilderText: 'Fria att använda med fotografens namn nedan.',
			ladda: 'Ladda ner',
			bilder: [
				{ fil: '/press/nicole-boman-portratt.jpg', tumme: '/bilder/portratt-900.webp', alt: 'Porträtt av Nicole Boman i rosa randig skjorta framför en vävd bonad', namn: 'Porträtt' },
				{ fil: '/press/nicole-boman-scen.jpg', tumme: '/bilder/profil-900.webp', alt: 'Nicole Boman på en mörk scen i skinnjacka med mobilen i handen', namn: 'På scen' },
				{ fil: '/press/nicole-boman-publik.jpg', tumme: '/bilder/publik-900.webp', alt: 'Nicole Boman föreläser på en catwalkscen, omgiven av publik', namn: 'Med publik' }
			],
			fotoKredit: 'Foto: Glide Photos, Gustaf Kumlin'
		}
	}
} as const;
