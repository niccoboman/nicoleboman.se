<script lang="ts">
	import { onMount } from 'svelte';
	import { kort } from './innehall';

	// Frågan skrivs i rutan, sedan kommer svaret ord för ord. Följdfrågorna är länkarna.
	const fraga = 'Vem är Nicole Boman?';
	const svar = 'Hon föreläser, utbildar och bygger med AI och agenter. Hon är AI-konsult i Studio Stén och föreläser på svenska och engelska.';
	const ord = svar.split(' ');
	const foljd = [
		{ text: 'Vad föreläser hon om?', href: kort.verb[0].href },
		{ text: 'Hur utbildar hon team?', href: kort.verb[1].href },
		{ text: 'Vad bygger hon?', href: kort.verb[2].href },
		{ text: 'Var finns hon?', href: kort.lankar[0].href },
		{ text: 'Vad skriver hon?', href: kort.lankar[1].href }
	];

	let skrivet = $state('');
	let visadeOrd = $state(0);
	let klar = $state(false);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			skrivet = fraga;
			visadeOrd = ord.length;
			klar = true;
			return;
		}
		let stopp = false;
		const vanta = (ms: number) => new Promise((r) => setTimeout(r, ms));
		(async () => {
			await vanta(600);
			for (const t of fraga) {
				if (stopp) return;
				skrivet += t;
				await vanta(55 + Math.random() * 50);
			}
			await vanta(700);
			for (let i = 1; i <= ord.length && !stopp; i++) {
				visadeOrd = i;
				await vanta(70);
			}
			await vanta(300);
			klar = true;
		})();
		return () => (stopp = true);
	});
</script>

<div class="sida">
	<div class="kolumn">
		<div class="ruta" aria-hidden="true">
			<span class="fraga">{skrivet}<span class="markor" class:borta={visadeOrd > 0}></span></span>
			<span class="skicka" class:pa={skrivet === fraga}>↑</span>
		</div>

		<!-- Svaret finns alltid i DOM:en för skärmläsare; ord som ännu inte "kommit" är bara osynliga -->
		<section class="svar">
			<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
			<p class="brod">
				{#each ord as o, i (i)}<span class:syns={i < visadeOrd}>{o}</span>{' '}{/each}
			</p>
			<img class:syns={klar} src="/bilder/profil-900.webp" alt="Nicole Boman på en mörk scen i skinnjacka med mobilen i handen" />
		</section>

		<nav class="foljd" class:syns={klar} aria-label="Följdfrågor">
			{#each foljd as f (f.href)}
				<a href={f.href} target="_blank" rel="noopener noreferrer" tabindex={klar ? 0 : -1}>{f.text}<span class="sr-only"> {kort.nyFlik}</span></a>
			{/each}
		</nav>
	</div>
</div>

<style>
	.sida {
		min-height: 100svh;
		background: #f6f4ef;
		color: #1a1817;
		font-family: 'Jost', sans-serif;
		padding: clamp(40px, 10vh, 120px) 20px 90px;
	}
	.kolumn {
		max-width: 680px;
		margin: 0 auto;
	}
	.ruta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		min-height: 64px;
		padding: 14px 14px 14px 24px;
		border: 1px solid #d9d3c9;
		border-radius: 18px;
		background: #fff;
		box-shadow: 0 8px 30px -18px rgb(40 30 20 / 0.35);
		font-size: 1.2rem;
	}
	.skicka {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background: #e2ded6;
		color: #fff;
		transition: background 0.3s;
	}
	.skicka.pa {
		background: #d22b2b;
	}
	.markor {
		display: inline-block;
		width: 2px;
		height: 1.2em;
		margin-left: 2px;
		vertical-align: -0.2em;
		background: #d22b2b;
		animation: blink 1s steps(1) infinite;
	}
	.markor.borta {
		display: none;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	.svar {
		margin-top: 48px;
	}
	.namn {
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		letter-spacing: -0.02em;
		line-height: 1;
	}
	.namn em {
		color: #d22b2b;
		font-weight: 500;
	}
	.brod {
		margin-top: 18px;
		font-size: clamp(1.15rem, 1.6vw, 1.35rem);
		line-height: 1.6;
	}
	.brod span {
		opacity: 0;
		transition: opacity 0.4s ease;
	}
	.brod span.syns {
		opacity: 1;
	}
	img {
		margin-top: 24px;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		object-position: 58% 45%;
		border-radius: 14px;
		opacity: 0;
		transition: opacity 0.8s ease;
	}
	img.syns {
		opacity: 1;
	}
	.foljd {
		margin-top: 28px;
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		opacity: 0;
		transition: opacity 0.6s ease;
	}
	.foljd.syns {
		opacity: 1;
	}
	.foljd a {
		padding: 9px 16px;
		border: 1px solid #d9d3c9;
		border-radius: 999px;
		color: #1a1817;
		text-decoration: none;
		background: #fbfaf7;
		transition:
			border-color 0.2s,
			color 0.2s;
	}
	.foljd a:hover,
	.foljd a:focus-visible {
		border-color: #d22b2b;
		color: #d22b2b;
		outline: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.markor {
			animation: none;
		}
		.brod span,
		img,
		.foljd {
			transition: none;
		}
	}
</style>
