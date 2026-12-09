<script lang="ts">
	import { page } from '$app/state';
	import { text, sprakFran, lank } from '$lib/i18n';

	const sprak = $derived(sprakFran(page.params.lang));
	const t = $derived(text[sprak].press);

	// Vilken bio som senast kopierades, så att knappen kan säga "Kopierad" en stund
	let kopierad = $state<number | null>(null);
	async function kopiera(n: number, bio: string) {
		try {
			await navigator.clipboard.writeText(bio);
			kopierad = n;
			setTimeout(() => (kopierad = kopierad === n ? null : kopierad), 2000);
		} catch {}
	}
	const antalOrd = (s: string) => s.split(/\s+/).length;
</script>

<svelte:head>
	<title>{t.titel}</title>
	<meta name="description" content={t.beskrivning} />
	<meta property="og:title" content={t.titel} />
	<meta property="og:description" content={t.beskrivning} />
	<link rel="alternate" hreflang="en" href="https://www.nicoleboman.com/press" />
	<link rel="alternate" hreflang="sv" href="https://www.nicoleboman.com/sv/press" />
</svelte:head>

<div class="mx-auto w-full max-w-[760px] px-[clamp(20px,4vw,56px)] pt-[clamp(32px,8vh,96px)]">
	<a href={lank(sprak, '/')} class="lank text-grafit">← {t.tillbaka}</a>

	<h1 class="jatte mt-8 text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.1]">{t.rubrik}</h1>
	<p class="mt-4 leading-[1.6] text-grafit">{t.ingress}</p>

	<section class="mt-14" aria-labelledby="bio">
		<h2 id="bio" class="jatte text-[1.6rem]">{t.bioRubrik}</h2>
		{#each t.bios as b, n (b.namn)}
			<article class="mt-8 border-t border-linje pt-5">
				<div class="flex items-baseline justify-between gap-4">
					<h3 class="font-medium">{b.namn} <span class="font-normal text-grafit">· {antalOrd(b.text)} {t.ord}</span></h3>
					<button type="button" onclick={() => kopiera(n, b.text)} class="lank cursor-pointer" aria-live="polite">
						{kopierad === n ? t.kopierad : t.kopiera}<span class="sr-only"> {b.namn}</span>
					</button>
				</div>
				<p class="mt-3 leading-[1.7]">{b.text}</p>
			</article>
		{/each}
	</section>

	<section class="mt-16" aria-labelledby="bilder">
		<h2 id="bilder" class="jatte text-[1.6rem]">{t.bilderRubrik}</h2>
		<p class="mt-2 leading-[1.6] text-grafit">{t.bilderText}</p>
		<ul class="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
			{#each t.bilder as b (b.fil)}
				<li>
					<img src={b.tumme} alt={b.alt} loading="lazy" decoding="async" class="aspect-[4/5] w-full object-cover" />
					<a href={b.fil} download class="lank mt-2 inline-block">{t.ladda}<span class="sr-only">: {b.namn}</span></a>
					<span class="text-grafit" aria-hidden="true"> · {b.namn}</span>
				</li>
			{/each}
		</ul>
		<p class="mt-6 text-grafit">{t.fotoKredit}</p>
	</section>
</div>
