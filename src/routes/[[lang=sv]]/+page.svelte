<script lang="ts">
	import { page } from '$app/state';
	import { text, sprakFran, lank } from '$lib/i18n';

	const sprak = $derived(sprakFran(page.params.lang));
	const g = $derived(text[sprak]);
	const t = $derived(g.start);
</script>

<svelte:head>
	<title>{t.titel}</title>
	<meta name="description" content={t.beskrivning} />
	<meta property="og:title" content={t.titel} />
	<meta property="og:description" content={t.beskrivning} />
	<link rel="alternate" hreflang="en" href="https://www.nicoleboman.com/" />
	<link rel="alternate" hreflang="sv" href="https://www.nicoleboman.com/sv" />
</svelte:head>

<!-- Visitkortet: porträttet och tre rader. Inget mer. -->
<section class="kort mx-auto my-auto grid w-full max-w-[1100px] items-center gap-10 px-[clamp(20px,4vw,56px)] pt-[clamp(32px,8vh,96px)] md:grid-cols-12 md:gap-12">
	<figure class="md:col-span-5">
		<img
			src="/bilder/portratt-900.webp"
			srcset="/bilder/portratt-900.webp 900w, /bilder/portratt-1600.webp 1600w"
			sizes="(min-width: 768px) 420px, 100vw"
			alt={t.portrattAlt}
			width="900"
			height="1350"
			fetchpriority="high"
			class="aspect-[4/5] w-full max-w-[420px] object-cover object-[50%_20%]"
		/>
	</figure>

	<div class="md:col-span-7">
		<h1 class="hero-namn jatte text-[clamp(3rem,6.4vw,5.5rem)] !leading-[1]">Nicole <em>Boman</em></h1>

		<p class="mt-6 max-w-[30ch] text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.45]">
			{#each t.verb as v, n (v.href)}{#if n === t.verb.length - 1}{' '}{t.och}{' '}{:else if n > 0},{' '}{/if}<a
					href={v.href}
					target="_blank"
					rel="noopener noreferrer"
					class="lank">{v.ord}<span class="sr-only"> {g.nyFlik}</span></a
				>{/each}
			{t.resten}
		</p>
		<p class="mt-3 max-w-[44ch] leading-[1.6] text-grafit">{t.via}</p>

		<ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2">
			<li><a href="https://www.linkedin.com/in/nicole-boman/" target="_blank" rel="noopener noreferrer" class="lank">LinkedIn<span class="sr-only"> {g.nyFlik}</span></a></li>
			<li><a href="https://bomannicole.substack.com/" target="_blank" rel="noopener noreferrer" class="lank">Substack<span class="sr-only"> {g.nyFlik}</span></a></li>
			<li><a href={lank(sprak, '/press')} class="lank">{t.press}</a></li>
		</ul>
	</div>
</section>
