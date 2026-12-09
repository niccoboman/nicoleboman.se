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
	{ id: '3a', namn: 'Affischen', ide: 'Röd affisch, smala versaler. Peka på ett ord och fotot syns inuti bokstäverna. På mobilen glider fotot själv från ord till ord.' },
	{ id: '5a', namn: 'Terminalen', ide: 'Ett terminalfönster som skriver fram dig: whoami, cat, open, ls.' },
	{ id: 'k1', namn: 'Affischen med terminal', ide: 'Affischen är sidan. En liten >_ i hörnet (eller tangenten >) öppnar terminalen ovanpå.' },
	{ id: 'k2', namn: 'Terminalen till affischen', ide: 'Sidan börjar som terminalen. Sista kommandot "open affisch" tänder den röda affischen. Går att hoppa över.' }
];
