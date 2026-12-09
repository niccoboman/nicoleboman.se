<script lang="ts">
	import { onMount } from 'svelte';
	import { kort } from './innehall';
	import { valdBild } from './lek.svelte';

	// Kommandona skrivs fram ett tecken i taget; svaret syns direkt efter. Reducerad rörelse: allt syns på en gång.
	// inbaddad: utan egen bakgrund (för rutan ovanpå affischen).
	// tillAffisch: sista kommandot är "open affisch" och då anropas onKlar.
	let { inbaddad = false, tillAffisch = false, onKlar = () => {} }: { inbaddad?: boolean; tillAffisch?: boolean; onKlar?: () => void } = $props();
	// Bilden väljs i lekpanelen; "Ingen bild" tar bort open-kommandot. Läses en gång när terminalen startar.
	const bild = valdBild();
	const kommandon = tillAffisch
		? ['whoami', 'cat gör.txt', 'ls länkar/', 'open affisch']
		: ['whoami', 'cat gör.txt', ...(bild.src ? [`open ${bild.fil}`] : []), 'ls länkar/'];
	let steg = $state(0); // hur många kommandon som är klara
	let skrivet = $state(''); // det som skrivits av pågående kommando

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			steg = kommandon.length;
			if (tillAffisch) onKlar();
			return;
		}
		let stopp = false;
		const vanta = (ms: number) => new Promise((r) => setTimeout(r, ms));
		(async () => {
			await vanta(700);
			for (let k = 0; k < kommandon.length && !stopp; k++) {
				for (const tecken of kommandon[k]) {
					skrivet += tecken;
					await vanta(70 + Math.random() * 60);
				}
				await vanta(350);
				skrivet = '';
				steg = k + 1;
				await vanta(900);
			}
			if (!stopp && tillAffisch) onKlar();
		})();
		return () => (stopp = true);
	});
	const prompt = 'nicole@studiosten ~ %';
</script>

<div class="bord" class:inbaddad>
	<div class="fonster">
		<div class="list" aria-hidden="true"><span></span><span></span><span></span><b>nicole — zsh</b></div>
		<div class="skal">
			<p class="dov" aria-hidden="true">Last login: i dag på ttys001</p>

			{#each kommandon as k, i (k)}
				{#if steg > i}
					<p aria-hidden="true"><span class="prompt">{prompt}</span> {k}</p>
					{#if k === 'whoami'}
						<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
					{:else if k === 'cat gör.txt'}
						<p class="svar">{kort.verb.map((v) => v.ord).join(', ').replace(/, (?=[^,]*$)/, ' och ')} {kort.resten}<br /><span class="dov">{kort.via}</span></p>
					{:else if k === `open ${bild.fil}`}
						<img src={bild.src} alt={bild.alt} style:object-position={bild.pos} style:aspect-ratio={bild.ratio} class:hog={bild.ratio === '4 / 5'} />
					{:else if k === 'ls länkar/'}
						<ul class="ls">
							{#each kort.verb as v (v.href)}<li><a href={v.href} target="_blank" rel="noopener noreferrer">{v.ord.toLowerCase()}/<span class="sr-only"> {kort.nyFlik}</span></a></li>{/each}
							{#each kort.lankar as l (l.href)}<li><a href={l.href} target="_blank" rel="noopener noreferrer">{l.text.toLowerCase()}<span class="sr-only"> {kort.nyFlik}</span></a></li>{/each}
						</ul>
					{:else}
						<p class="dov">Öppnar affisch…</p>
					{/if}
				{:else if steg === i}
					<p aria-hidden="true"><span class="prompt">{prompt}</span> {skrivet}<span class="markor"></span></p>
				{/if}
			{/each}
			{#if steg === kommandon.length}
				<p aria-hidden="true"><span class="prompt">{prompt}</span> <span class="markor"></span></p>
			{/if}
		</div>
	</div>
</div>

<style>
	.bord {
		min-height: 100svh;
		display: grid;
		place-items: center;
		padding: 40px clamp(10px, 4vw, 56px) 72px;
		background: var(--t-yta, #e9e5de);
	}
	.bord.inbaddad {
		min-height: 0;
		padding: 0;
		background: none;
	}
	.fonster {
		width: min(920px, 100%);
		background: var(--t-bg, #121110);
		color: var(--t-fg, #e9e4da);
		border-radius: var(--radie, 10px);
		overflow: hidden;
		box-shadow: 0 30px 70px -24px rgb(30 20 10 / 0.55);
		font: 400 clamp(13px, 1.2vw, 16px) / 1.7 'Fragment Mono', ui-monospace, monospace;
	}
	.list {
		display: flex;
		align-items: center;
		gap: 7px;
		padding: 11px 14px;
		background: var(--t-list, #1d1b1a);
	}
	.list span {
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: var(--t-dov, #3a3735);
		opacity: 0.5;
	}
	.list span:first-child {
		background: var(--t-acc, #d22b2b);
		opacity: 1;
	}
	.list b {
		flex: 1;
		text-align: center;
		font-weight: 400;
		color: var(--t-dov, #8f8880);
		margin-right: 40px;
	}
	.skal {
		padding: 18px clamp(14px, 2.4vw, 28px) 26px;
		min-height: 520px;
	}
	.skal > * + * {
		margin-top: 6px;
	}
	.prompt {
		color: var(--t-acc, #ee5149);
	}
	.dov {
		color: var(--t-dov, #8f8880);
	}
	.namn {
		font-family: var(--rub-font, 'Bodoni Moda'), serif;
		font-weight: var(--rub-vikt, 800);
		font-variation-settings: var(--rub-var, 'opsz' 18);
		font-style: var(--rub-stil, normal);
		text-transform: var(--rub-case, none);
		font-size: clamp(2.4rem, 6vw, 4.6rem);
		line-height: 1.05;
		letter-spacing: -0.02em;
		margin: 8px 0 14px;
	}
	.namn em {
		color: var(--t-acc, #ee5149);
		font-weight: 500;
	}
	.svar {
		margin-bottom: 12px;
	}
	img {
		width: min(380px, 80%);
		aspect-ratio: 3 / 2;
		object-fit: cover;
		object-position: 58% 45%;
		margin: 8px 0 14px;
	}
	img.hog {
		width: min(240px, 60%);
	}
	.ls {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 28px;
		margin-bottom: 8px;
	}
	.ls a {
		color: var(--t-fg, #e9e4da);
		text-decoration: underline;
		text-decoration-color: var(--t-acc, #ee5149);
		text-underline-offset: 0.3em;
	}
	.ls a:hover {
		color: var(--t-acc, #ee5149);
	}
	.markor {
		display: inline-block;
		width: 0.6em;
		height: 1.15em;
		vertical-align: -0.2em;
		background: var(--t-fg, #e9e4da);
		animation: blink 1.1s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.markor {
			animation: none;
		}
	}
</style>
