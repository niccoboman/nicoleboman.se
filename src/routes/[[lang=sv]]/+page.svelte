<script lang="ts">
	import { page } from '$app/state';
	import { flyg } from '$lib/flyg';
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

<!-- Inledning: namnet och titlarna till vänster, porträttet till höger -->
<section class="grid min-h-[calc(100svh-64px)] gap-10 px-[clamp(16px,3vw,40px)] pb-8 pt-[clamp(24px,6vh,72px)] md:grid-cols-12 md:gap-8">
	<div class="flex flex-col md:col-span-7">
		<h1 class="hero-namn jatte text-[clamp(4.2rem,24vw,6.5rem)] leading-[0.92] md:text-[clamp(4.2rem,10.5vw,11.5rem)]">
			<!-- Namnet glider ner i meningen "Jag är Nicole …" när man scrollar -->
			<span class="relative z-20 inline-block" use:flyg={sprak}>Nicole</span><br /><em>Boman</em>
		</h1>
		<p class="roller ingress mt-6">{t.titlar}</p>
		<ul class="mt-10 flex gap-x-6 md:mt-auto">
			<li><a href="https://www.linkedin.com/in/nicole-boman/" target="_blank" rel="noopener noreferrer" class="etikett streck inline-block py-1.5 text-svart">LinkedIn<span class="sr-only"> {g.nyFlik}</span></a></li>
			<li><a href="https://bomannicole.substack.com/" target="_blank" rel="noopener noreferrer" class="etikett streck inline-block py-1.5 text-svart">Substack<span class="sr-only"> {g.nyFlik}</span></a></li>
		</ul>
	</div>
	<figure class="max-md:-mx-[clamp(16px,3vw,40px)] md:col-span-5 md:col-start-8">
		<img
			src="/bilder/scen-bw-1200.webp"
			srcset="/bilder/scen-bw-1200.webp 1200w, /bilder/scen-bw-2160.webp 2160w"
			sizes="(min-width: 768px) 40vw, 100vw"
			alt={t.heroAlt}
			width="1200"
			height="800"
			fetchpriority="high"
			class="aspect-[4/5] w-full object-cover object-[50%_30%] md:aspect-auto md:h-[calc(100svh-64px-clamp(24px,6vh,72px)-2rem)]"
		/>
	</figure>
</section>

<!-- Om: porträttet och introt -->
<section id="om" class="om mt-[clamp(96px,14vh,168px)] scroll-mt-6 px-[clamp(16px,3vw,40px)]">
	<h2 class="sr-only">{t.om.etikett}</h2>
	<div class="grid gap-10 md:grid-cols-12 md:gap-8">
		<figure class="bild max-md:order-2 max-md:w-[82%] max-md:justify-self-end md:col-span-5">
			<img
				src="/bilder/portratt-900.webp"
				srcset="/bilder/portratt-900.webp 900w, /bilder/portratt-1600.webp 1600w"
				sizes="(min-width: 768px) 40vw, 100vw"
				alt={t.om.portrattAlt}
				width="900"
				height="1350"
				loading="lazy"
				decoding="async"
				class="aspect-[4/5] w-full object-cover object-[50%_20%]"
			/>
		</figure>
		<!-- Meningen överst, brödtexten i höjd med bildens underkant.
		     Mobil: meningen, sedan porträttet, sedan brödtexten, så att två bilder inte hamnar i rad. -->
		<div class="flex flex-col gap-12 max-md:contents md:col-span-6 md:col-start-7">
			<p class="jatte max-md:order-1 text-[clamp(2rem,3.4vw,3.4rem)] leading-[1.12]">
				<span class="sr-only">{t.intro}</span>
				<span aria-hidden="true"
					>{#each t.intro.split(' ') as o, n (n)}{#if o.startsWith('Nicole')}<span data-namn-mal>Nicole</span>{o.slice(6)}{:else}<span>{o}</span>{/if}{' '}{/each}</span
				>
			</p>
			<div class="max-w-[46ch] max-md:order-3 text-[clamp(1.1rem,1.45vw,1.35rem)]">
				<p class="ingress !text-[length:inherit]">{t.om.stycken[0]} {t.om.stycken[1]}</p>
			</div>
		</div>
	</div>
</section>

<!-- Scenen: siffror och citat till vänster, scenbilden till höger som tonar ut i det svarta.
     Ingen säljtext – uppdragen går via Studio Stén. Svart i båda lägena. -->
<section class="scen mt-[clamp(96px,14vh,168px)] overflow-hidden">
	<div class="grid md:grid-cols-12">
		<div class="relative z-10 flex min-w-0 flex-col justify-end px-[clamp(16px,3vw,40px)] pb-[clamp(48px,8vh,96px)] max-md:order-2 max-md:-mt-10 md:col-span-5 md:pt-[clamp(56px,10vh,120px)]">
			<p class="jatte text-[clamp(1.4rem,1.9vw,1.9rem)] leading-[1.3]">{t.bevis.siffror}</p>
			<figure class="mt-12">
				{#each t.bevis.citat as c, n (n)}
					<blockquote class={n > 0 ? 'mt-6' : ''}>
						<p class="jatte text-[clamp(1.15rem,1.5vw,1.5rem)] leading-[1.35] scen-dov"><em>{sprak === 'en' ? `“${c}”` : `”${c}”`}</em></p>
					</blockquote>
				{/each}
				<figcaption class="mt-4 text-[0.9375rem] scen-dov">– {t.bevis.citatEtikett}</figcaption>
			</figure>
		</div>
		<figure class="scen-bild max-md:order-1 md:col-span-7 md:col-start-6">
			<img
				src="/bilder/profil-1600.webp"
				srcset="/bilder/profil-900.webp 900w, /bilder/profil-1600.webp 1600w"
				sizes="(min-width: 768px) 58vw, 100vw"
				alt={t.arbete.scenAlt}
				width="1600"
				height="1067"
				loading="lazy"
				decoding="async"
				class="h-full w-full object-cover object-[45%_50%]"
			/>
		</figure>
	</div>
</section>

<!-- Arbete: en enda rad om vad Nicole gör. Uppdragen går via Studio Stén. -->
<section id="arbete" class="mt-[clamp(80px,12vh,140px)] scroll-mt-6 px-[clamp(16px,3vw,40px)]">
	<div class="grid md:grid-cols-12 md:gap-8">
		<h2 class="sr-only">{t.arbete.etikett}</h2>
		<p class="jatte text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[1.2] md:col-span-6 md:col-start-7">
			{t.arbete.rad}, <span class="text-grafit">{t.arbete.via}</span>
			<a href={t.arbete.studio} target="_blank" rel="noopener noreferrer" class="lank">Studio Stén<span class="sr-only"> {g.nyFlik}</span></a>.
		</p>
	</div>
</section>

