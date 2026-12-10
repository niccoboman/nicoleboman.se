<script lang="ts">
	import { page } from '$app/state';
	import { text, sprakFran } from '$lib/i18n';
	import { startsida } from '$lib/startsida/val';
	import Terminal from '$lib/startsida/Terminal.svelte';
	import Affisch from '$lib/startsida/Affisch.svelte';

	const sprak = $derived(sprakFran(page.params.lang));
	const t = $derived(text[sprak].start);

	const bas = 'https://www.nicoleboman.com';
	const adress = $derived(sprak === 'sv' ? `${bas}/sv` : `${bas}/`);

	// Beskriver Nicole som person för sökmotorer. Hon konsultar via Studio Stén, så ingen arbetsgivare anges.
	const person = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: 'Nicole Boman',
			url: adress,
			image: `${bas}/bilder/scen-bw-1200.webp`,
			jobTitle: sprak === 'sv' ? 'AI-konsult, föreläsare och utbildare' : 'AI consultant, speaker and educator',
			description: t.beskrivning,
			knowsAbout: sprak === 'sv' ? ['Generativ AI', 'AI-agenter'] : ['Generative AI', 'AI agents'],
			knowsLanguage: ['sv', 'en'],
			address: { '@type': 'PostalAddress', addressCountry: 'SE' },
			sameAs: ['https://www.linkedin.com/in/nicole-boman/', 'https://bomannicole.substack.com/']
		}).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<title>{t.titel}</title>
	<meta name="description" content={t.beskrivning} />
	<meta property="og:title" content={t.titel} />
	<meta property="og:description" content={t.beskrivning} />
	<meta property="og:locale" content={sprak === 'sv' ? 'sv_SE' : 'en_GB'} />
	<link rel="canonical" href={adress} />
	<link rel="alternate" hreflang="en" href="{bas}/" />
	<link rel="alternate" hreflang="sv" href="{bas}/sv" />
	<link rel="alternate" hreflang="x-default" href="{bas}/" />
	{@html `<script type="application/ld+json">${person}</script>`}
</svelte:head>

<!-- Startsidan väljs i src/lib/startsida/val.ts -->
{#if startsida === 'affisch'}
	<Affisch {sprak} />
{:else}
	<Terminal {sprak} />
{/if}
