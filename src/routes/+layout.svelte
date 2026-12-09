<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { text, sprakFran } from '$lib/i18n';

	let { children } = $props();

	const isHub = $derived(page.url.pathname.startsWith('/hub'));

	const sprak = $derived(sprakFran(page.params.lang));
	const t = $derived(text[sprak]);

	// <html lang> sätts på servern (hooks.server.ts). Vid språkbyte i webbläsaren laddas inte sidan om,
	// så språket måste uppdateras här också – annars läser skärmläsare med fel uttal.
	$effect(() => {
		document.documentElement.lang = isHub ? 'sv' : sprak;
	});

	// Samma sida på det andra språket: / <-> /sv
	const andraSprak = $derived.by(() => {
		const sti = page.url.pathname;
		if (sprak === 'sv') return sti.replace(/^\/sv/, '') || '/';
		return sti === '/' ? '/sv' : `/sv${sti}`;
	});
</script>

<svelte:head>
	{#if !isHub}
		<!-- Delningsbild för LinkedIn, Slack m.m. Titel och beskrivning sätts per sida. -->
		<meta property="og:type" content="website" />
		<meta property="og:site_name" content="Nicole Boman" />
		<meta property="og:url" content={`https://www.nicoleboman.com${page.url.pathname}`} />
		<meta property="og:image" content="https://www.nicoleboman.com/og.jpg" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content={t.ogAlt} />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

{#if isHub}
	{@render children()}
{:else}
	<!-- Visitkortet: inget sidhuvud, ingen meny. Innehållet och en tyst rad längst ner. -->
	<div class="publik flex min-h-svh flex-col font-arkiv">
		<a
			href="#innehall"
			class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-svart focus:px-3 focus:py-2 focus:text-krita"
			>{t.hoppa}</a
		>

		<main id="innehall" tabindex="-1" class="flex flex-1 flex-col outline-none">
			{@render children()}
		</main>

		<footer class="fot flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-[clamp(20px,4vw,56px)] pb-6 pt-10 text-grafit">
			<span>© {new Date().getFullYear()} Nicole Boman · {t.sverige}</span>
			<span class="flex flex-wrap gap-x-6 gap-y-2">
				<span>{t.foto}</span>
				<a href={andraSprak} hreflang={t.sprakbyte.lang} lang={t.sprakbyte.lang} class="lank !text-grafit hover:!text-rod">{t.sprakbyte.etikett}</a>
			</span>
		</footer>
	</div>
{/if}
