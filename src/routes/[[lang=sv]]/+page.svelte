<script lang="ts">
	import { page } from '$app/state';
	import { reveal } from '$lib/reveal';
	import { flyg } from '$lib/flyg';
	import { text, sprakFran, lank } from '$lib/i18n';

	const sprak = $derived(sprakFran(page.params.lang));
	const g = $derived(text[sprak]);
	const t = $derived(g.start);


	// Citatraden: streckarna under visar vilket citat som syns och hoppar dit vid klick.
	let citatRad = $state<HTMLDivElement>();
	let aktivtCitat = $state(0);
	function visatCitat() {
		const r = citatRad;
		if (!r) return;
		const bredd = (r.firstElementChild as HTMLElement).offsetWidth + 32;
		aktivtCitat = Math.min(t.bevis.citat.length - 1, Math.round(r.scrollLeft / bredd));
	}
	function tillCitat(n: number) {
		const el = citatRad?.children[n] as HTMLElement | undefined;
		if (el && citatRad) citatRad.scrollTo({ left: el.offsetLeft - citatRad.offsetLeft, behavior: 'smooth' });
	}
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
		<p class="roller etikett text-grafit start-in">
			{#each t.roller as r, n (r)}{#if n > 0}<span class="mx-2 text-rod" aria-hidden="true">·</span>{/if}{r}{/each}
		</p>
		<h1 class="hero-namn jatte start-in mt-auto pt-16 text-[clamp(4.2rem,24vw,6.5rem)] leading-[0.92] md:text-[clamp(4.2rem,10.5vw,11.5rem)]" style="animation-delay:0.1s">
			<!-- Namnet glider ner i meningen "Jag är Nicole …" när man scrollar -->
			<span class="relative z-20 inline-block" use:flyg={sprak}>Nicole</span><br /><em>Boman</em><span class="sr-only"> – {t.titlar}</span>
		</h1>
		<ul class="start-in mt-10 flex gap-x-6" style="animation-delay:0.2s">
			<li><a href="https://www.linkedin.com/in/nicole-boman/" target="_blank" rel="noopener noreferrer" class="etikett streck inline-block py-1.5 text-svart">LinkedIn<span class="sr-only"> {g.nyFlik}</span></a></li>
			<li><a href="https://bomannicole.substack.com/" target="_blank" rel="noopener noreferrer" class="etikett streck inline-block py-1.5 text-svart">Substack<span class="sr-only"> {g.nyFlik}</span></a></li>
		</ul>
	</div>
	<figure class="start-in max-md:-mx-[clamp(16px,3vw,40px)] md:col-span-5 md:col-start-8" style="animation-delay:0.15s">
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
<section id="om" class="om mt-[clamp(96px,14vh,168px)] scroll-mt-6 px-[clamp(16px,3vw,40px)]" use:reveal>
	<p class="etikett reveal text-grafit">{t.om.etikett}</p>
	<div class="mt-8 grid gap-10 md:grid-cols-12 md:gap-8">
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
		<div class="flex flex-col gap-12 max-md:contents md:col-span-6 md:col-start-7 md:justify-between">
			<p class="jatte ord-in max-md:order-1 text-[clamp(2rem,3.4vw,3.4rem)] leading-[1.12]">
				<span class="sr-only">{t.intro}</span>
				<span aria-hidden="true"
					>{#each t.intro.split(' ') as o, n (n)}{#if o.startsWith('Nicole')}<span data-namn-mal>Nicole</span>{o.slice(6)}{:else}<span>{o}</span>{/if}{' '}{/each}</span
				>
			</p>
			<div class="max-w-[46ch] max-md:order-3 text-[clamp(1.1rem,1.45vw,1.35rem)]">
				<p class="ingress reveal !text-[length:inherit]">{t.om.stycken[0]}</p>
				<p class="ingress reveal mt-5 !text-[length:inherit] text-grafit"><em>{t.om.stycken[1]}</em></p>
			</div>
		</div>
	</div>
</section>

<!-- Scenen: siffror och citat till vänster, scenbilden till höger som tonar ut i det svarta.
     Ingen säljtext – uppdragen går via Studio Stén. Svart i båda lägena. -->
<section class="scen mt-[clamp(96px,14vh,168px)] overflow-hidden" use:reveal>
	<div class="grid md:grid-cols-12">
		<div class="relative z-10 flex min-w-0 flex-col justify-end px-[clamp(16px,3vw,40px)] pb-[clamp(48px,8vh,96px)] max-md:order-2 max-md:-mt-10 md:col-span-5 md:pt-[clamp(56px,10vh,120px)]">
			<dl class="grid grid-cols-2 gap-4 md:gap-8">
				{#each t.bevis.siffror as s (s.tal)}
					<div class="scen-linje reveal pt-6">
						<dt class="sr-only">{s.text}</dt>
						<dd class="siffra text-[clamp(1.9rem,2.6vw,2.6rem)] leading-none">{s.tal}{s.av}</dd>
						<dd class="etikett scen-dov mt-3 max-w-[36ch] leading-[1.7]">{s.text}</dd>
					</div>
				{/each}
			</dl>
			<figure class="scen-linje reveal mt-12 min-w-0 pt-6">
				<!-- Rutan skrollar i sidled och måste därför gå att nå med tangentbordet -->
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<div
					bind:this={citatRad}
					onscroll={visatCitat}
					class="citatrad flex snap-x snap-mandatory gap-8 overflow-x-auto"
					tabindex="0"
					role="region"
					aria-label={t.bevis.citatEtikett}
				>
					{#each t.bevis.citat as c, n (n)}
						<blockquote class="w-full shrink-0 snap-start">
							<p class="jatte text-[clamp(1.25rem,1.6vw,1.6rem)] leading-[1.3]"><em>”{c}”</em></p>
						</blockquote>
					{/each}
				</div>
				<figcaption class="mt-4 flex items-center justify-between gap-4">
					<span class="etikett scen-dov">{t.bevis.citatEtikett}</span>
					<span class="flex gap-1">
						{#each t.bevis.citat as _, n (n)}
							<button type="button" onclick={() => tillCitat(n)} aria-label={`${n + 1} / ${t.bevis.citat.length}`} aria-current={aktivtCitat === n} class="grid h-6 w-7 cursor-pointer place-items-center">
								<span class="block h-px w-5 transition-colors {aktivtCitat === n ? 'bg-[#f6f4ef]' : 'bg-[#f6f4ef]/30'}"></span>
							</button>
						{/each}
					</span>
				</figcaption>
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

<!-- Arbete: det Nicole gör, som en lugn lista. Länkarna går till Studio Stén. -->
<section id="arbete" class="mt-[clamp(80px,12vh,140px)] scroll-mt-6 px-[clamp(16px,3vw,40px)]" use:reveal>
	<p class="etikett reveal text-grafit">{t.arbete.etikett}</p>
	<ul class="mt-6">
		{#each [...t.arbete.poster.map((a) => ({ id: a.nr, titel: a.titel, text: a.text, href: a.href, lank: a.lank })), { id: 'coachning', titel: t.coachning.etikett, text: `${t.coachning.text} ${t.coachning.kort}`, href: 'https://studiosten.se/coachning', lank: t.coachning.boka }] as a (a.id)}
			<li id={a.id === 'coachning' ? 'coachning' : undefined} class="reveal grid scroll-mt-6 gap-3 border-t border-linje py-8 md:grid-cols-12 md:items-baseline md:gap-8">
				<h3 class="jatte text-[clamp(1.8rem,2.4vw,2.4rem)] md:col-span-4">{a.titel}</h3>
				<p class="max-w-[46ch] text-[1.05rem] leading-[1.6] text-grafit md:col-span-5">{a.text}</p>
				<p class="md:col-span-3 md:text-right">
					<a href={a.href} target="_blank" rel="noopener noreferrer" class="lank">{a.lank}<span class="sr-only"> {g.nyFlik}</span></a>
					<span class="block pt-1 text-[0.85rem] text-grafit">{t.arbete.via} Studio Stén</span>
				</p>
			</li>
		{/each}
	</ul>
</section>

<style>
	/* Inledningen tonar in när sidan laddas */
	:global(.js) .start-in {
		animation: start-in 1.2s ease both;
	}
	@keyframes start-in {
		from {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(.js) .start-in {
			animation: none;
		}
	}
</style>
