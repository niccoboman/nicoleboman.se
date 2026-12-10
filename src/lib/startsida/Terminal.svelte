<script lang="ts">
	import { onMount } from 'svelte';
	import type { Sprak } from '$lib/i18n';
	import { text } from '$lib/i18n';

	// Startsidan som ett terminalfönster som skriver fram Nicole.
	// Allt innehåll finns i sidan från början (sökmotorer, skärmläsare, utan JavaScript).
	// Med JavaScript döljs det som inte "skrivits" än (klassen .js sätts i app.html) och skrivs fram ett kommando i taget.
	// Klick eller tangent visar allt direkt. Reducerad rörelse: allt syns på en gång.
	let { sprak }: { sprak: Sprak } = $props();
	const g = $derived(text[sprak]);
	const t = $derived(g.start);
	const k = $derived(t.terminal);
	const kommandon = $derived([k.vem, k.gor, k.bild, k.lankar]);

	let steg = $state(0); // antal färdiga kommandon
	let skrivet = $state(''); // det som hittills skrivits av pågående kommando
	let klar = $derived(steg >= 4);
	let stopp = false;
	let igang = $state(false); // false på servern och utan JavaScript: då visas allt färdigskrivet

	function visaAllt() {
		stopp = true;
		skrivet = '';
		steg = 4;
		sett();
	}
	// Introt spelas en gång per besök (flik). Kommer man tillbaka syns allt direkt.
	const NYCKEL = 'terminal-sett';
	function sett() {
		try {
			sessionStorage.setItem(NYCKEL, '1');
		} catch {}
	}
	function redanSett() {
		try {
			return sessionStorage.getItem(NYCKEL) === '1';
		} catch {
			return false;
		}
	}

	onMount(() => {
		igang = true;
		if (redanSett() || matchMedia('(prefers-reduced-motion: reduce)').matches) {
			visaAllt();
			return;
		}
		const vanta = (ms: number) => new Promise((r) => setTimeout(r, ms));
		(async () => {
			await vanta(600);
			for (let i = 0; i < 4 && !stopp; i++) {
				for (const tecken of kommandon[i]) {
					if (stopp) return;
					skrivet += tecken;
					await vanta(60 + Math.random() * 55);
				}
				await vanta(300);
				if (stopp) return;
				skrivet = '';
				steg = i + 1;
				await vanta(750);
			}
			sett();
		})();
		return () => (stopp = true);
	});

	const prompt = 'nicole@studiosten ~ %';
	// Kommandoraden: färdig, pågående (med det som skrivits) eller inte påbörjad
	const rad = (i: number) => (!igang || steg > i ? kommandon[i] : steg === i ? skrivet : '');
</script>

<svelte:window onkeydown={(e) => !klar && !e.metaKey && !e.ctrlKey && e.key !== 'Tab' && visaAllt()} />

<div class="bord">
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div class="fonster" onclick={() => !klar && visaAllt()}>
		<div class="list" aria-hidden="true"><span></span><span></span><span></span><b>nicole — zsh</b></div>
		<div class="skal">
			<p class="dov" aria-hidden="true">{k.senast}</p>

			<!-- 1. whoami -->
			<p class="kommando" class:dold={steg < 0} aria-hidden="true"><span class="prompt">{prompt}</span> {rad(0)}{#if igang && steg === 0}<span class="markor"></span>{/if}</p>
			<h1 class="namn" class:dold={steg < 1}>Nicole <em>Boman</em></h1>

			<!-- 2. cat -->
			<p class="kommando" class:dold={steg < 1} aria-hidden="true"><span class="prompt">{prompt}</span> {rad(1)}{#if igang && steg === 1}<span class="markor"></span>{/if}</p>
			<p class="svar" class:dold={steg < 2}>
				{#each t.verb as v, i (v.href)}{#if i === t.verb.length - 1}{' '}{t.och}{' '}{:else if i > 0},{' '}{/if}{i === 0 ? v.ord : v.ord.toLowerCase()}{/each}
				{t.resten}<br /><span class="dov">{t.via}</span>
			</p>

			<!-- 3. open bild -->
			<p class="kommando" class:dold={steg < 2} aria-hidden="true"><span class="prompt">{prompt}</span> {rad(2)}{#if igang && steg === 2}<span class="markor"></span>{/if}</p>
			<img class:dold={steg < 3} src="/bilder/scen-bw-1200.webp" srcset="/bilder/scen-bw-1200.webp 1200w, /bilder/scen-bw-2160.webp 2160w" sizes="(min-width: 700px) 380px, 80vw" alt={k.bildAlt} width="1200" height="800" />

			<!-- 4. ls -->
			<p class="kommando" class:dold={steg < 3} aria-hidden="true"><span class="prompt">{prompt}</span> {rad(3)}{#if igang && steg === 3}<span class="markor"></span>{/if}</p>
			<ul class="ls" class:dold={steg < 4}>
				{#each t.verb as v, i (v.href)}<li><a href={v.href} target="_blank" rel="noopener noreferrer" tabindex={igang && !klar ? -1 : undefined}>{k.lankNamn[i]}<span class="sr-only">, Studio Stén {g.nyFlik}</span></a></li>{/each}
				<li><a href="https://www.linkedin.com/in/nicole-boman/" target="_blank" rel="noopener noreferrer" tabindex={igang && !klar ? -1 : undefined}>linkedin<span class="sr-only"> {g.nyFlik}</span></a></li>
				<li><a href="https://bomannicole.substack.com/" target="_blank" rel="noopener noreferrer" tabindex={igang && !klar ? -1 : undefined}>substack<span class="sr-only"> {g.nyFlik}</span></a></li>
			</ul>

			<p class="kommando" class:dold={!klar} aria-hidden="true"><span class="prompt">{prompt}</span> <span class="markor"></span></p>
		</div>
	</div>
	<button type="button" class="hoppa" class:borta={!igang || klar} onclick={visaAllt}>{k.hoppa}</button>
</div>

<style>
	.bord {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 14px;
		padding: clamp(24px, 6vh, 64px) clamp(10px, 4vw, 56px) 0;
	}
	.fonster {
		width: min(920px, 100%);
		background: #121110;
		color: #e9e4da;
		border-radius: 10px;
		overflow: hidden;
		box-shadow: 0 30px 70px -24px rgb(30 20 10 / 0.55);
		font: 400 clamp(13px, 1.2vw, 16px) / 1.7 'Fragment Mono', ui-monospace, monospace;
	}
	.list {
		display: flex;
		align-items: center;
		gap: 7px;
		padding: 11px 14px;
		background: #1d1b1a;
	}
	.list span {
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: #3a3735;
	}
	.list span:first-child {
		background: #d22b2b;
	}
	.list b {
		flex: 1;
		text-align: center;
		font-weight: 400;
		color: #8f8880;
		margin-right: 40px;
	}
	.skal {
		padding: 18px clamp(14px, 2.4vw, 28px) 26px;
		min-height: min(560px, 70svh);
	}
	.skal > * + * {
		margin-top: 6px;
	}
	/* Det som inte skrivits fram än. Bara när JavaScript körs; annars syns allt.
	   Genomskinligt i stället för dolt, så att skärmläsare kan läsa allt direkt. */
	:global(.js) .dold {
		opacity: 0;
		pointer-events: none;
	}
	.prompt {
		color: #ee5149;
	}
	.dov {
		color: #a39b92;
	}
	.namn {
		font-family: 'Anton', sans-serif;
		font-weight: 400;
		text-transform: uppercase;
		font-size: clamp(2.4rem, 6vw, 4.6rem);
		line-height: 1.05;
		margin: 8px 0 14px;
	}
	.namn em {
		font-style: normal;
		color: #ee5149;
	}
	.svar {
		margin-bottom: 12px;
	}
	img {
		width: min(380px, 80%);
		height: auto;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		object-position: 50% 28%;
		margin: 8px 0 14px;
	}
	.ls {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 28px;
		margin-bottom: 8px;
	}
	.ls a {
		display: inline-block;
		padding: 3px 0;
		min-height: 24px;
		color: #e9e4da;
		text-decoration: underline;
		text-decoration-color: #ee5149;
		text-underline-offset: 0.3em;
	}
	.ls a:hover,
	.ls a:focus-visible {
		color: #ee5149;
	}
	.markor {
		display: inline-block;
		width: 0.6em;
		height: 1.15em;
		vertical-align: -0.2em;
		background: #e9e4da;
		animation: blink 1.1s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	.hoppa.borta {
		visibility: hidden;
	}
	.hoppa {
		font: 400 13px/1 'Jost', sans-serif;
		color: var(--color-grafit);
		background: none;
		border: 0;
		padding: 6px 2px;
		cursor: pointer;
		text-decoration: underline;
		text-decoration-color: var(--color-rod);
		text-underline-offset: 0.3em;
	}
	@media (prefers-reduced-motion: reduce) {
		.markor {
			animation: none;
		}
	}
</style>
