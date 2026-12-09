// Samma innehåll i alla fem designvarianter – bara formen skiljer.
export const kort = {
	namn: ['Nicole', 'Boman'],
	verb: [
		{ ord: 'Föreläser', href: 'https://studiosten.se/forsta' },
		{ ord: 'utbildar', href: 'https://studiosten.se/kunna' },
		{ ord: 'bygger', href: 'https://studiosten.se/bygga' }
	],
	resten: 'med AI och agenter.',
	via: 'AI-konsult i Studio Stén. Föreläser på svenska och engelska.',
	lankar: [
		{ text: 'LinkedIn', href: 'https://www.linkedin.com/in/nicole-boman/' },
		{ text: 'Substack', href: 'https://bomannicole.substack.com/' }
	],
	nyFlik: '(öppnas i en ny flik)'
};

export const varianter = [
	{ id: '1', namn: 'Visitkortet', ide: 'Ett riktigt kort av tjockt papper. Vänd det och scenbilden finns på baksidan.' },
	{ id: '2', namn: 'Kontaktarket', ide: 'Fotografens kontaktark från scenen. En ruta inringad med rödpenna.' },
	{ id: '3', namn: 'Verben', ide: 'Tre ord som fyller skärmen. Peka på ett och bilden från just det dyker upp.' },
	{ id: '3a', namn: 'Verben: Affischen', ide: 'Röd affisch, smala versaler. Peka på ett ord och fotot syns inuti bokstäverna.' },
	{ id: '3b', namn: 'Verben: Triptyken', ide: 'Tre paneler, en per verb. Den du pekar på öppnar sig, de andra drar ihop sig.' },
	{ id: '3c', namn: 'Verben: Meningen', ide: 'En enda stor mening. Peka på ett verb och en bild följer med pekaren.' },
	{ id: '4', namn: 'Strålkastaren', ide: 'Svart scen. En strålkastare följer musen och lyser fram dig.' },
	{ id: '5', namn: 'README', ide: 'Sajten som en textfil, så som du skriver till dina agenter.' },
	{ id: '5a', namn: 'README: Terminalen', ide: 'Ett terminalfönster som skriver fram dig: whoami, cat, ls.' },
	{ id: '5b', namn: 'README: Prompten', ide: '"Vem är Nicole Boman?" Svaret skrivs fram, följdfrågorna är länkarna.' },
	{ id: '5c', namn: 'README: nicole.yaml', ide: 'En konfigurationsfil i affischstorlek. Bara typografi.' }
];
