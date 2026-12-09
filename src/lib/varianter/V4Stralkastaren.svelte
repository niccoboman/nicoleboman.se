<script lang="ts">
	import { onMount } from 'svelte';
	import { kort } from './innehall';

	// Strålkastaren följer musen mjukt (lerp). Utan mus, eller med reducerad rörelse, står den still på Nicole.
	let scen = $state<HTMLDivElement>();
	onMount(() => {
		const el = scen!;
		const stilla = matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches;
		let x = 0.6, y = 0.45, mx = 0.6, my = 0.45, ram = 0;
		const satt = () => {
			el.style.setProperty('--x', `${x * 100}%`);
			el.style.setProperty('--y', `${y * 100}%`);
		};
		satt();
		if (stilla) return;
		const flytta = (e: PointerEvent) => {
			const r = el.getBoundingClientRect();
			mx = (e.clientX - r.left) / r.width;
			my = (e.clientY - r.top) / r.height;
		};
		const loop = () => {
			x += (mx - x) * 0.06;
			y += (my - y) * 0.06;
			satt();
			ram = requestAnimationFrame(loop);
		};
		el.addEventListener('pointermove', flytta);
		ram = requestAnimationFrame(loop);
		return () => {
			el.removeEventListener('pointermove', flytta);
			cancelAnimationFrame(ram);
		};
	});
</script>

<div class="scen" bind:this={scen}>
	<img class="foto" src="/bilder/profil-1600.webp" alt="Nicole Boman på en mörk scen i skinnjacka med mobilen i handen" />
	<div class="ljuskagla" aria-hidden="true"></div>

	<div class="text">
		<h1 class="namn">{kort.namn[0]}<br /><em>{kort.namn[1]}</em></h1>
		<p class="mening">
			{#each kort.verb as v, i (v.href)}{#if i === 2}{' '}och{' '}{:else if i > 0},{' '}{/if}<a href={v.href} target="_blank" rel="noopener noreferrer">{v.ord}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
			{kort.resten}
		</p>
		<p class="via">{kort.via}</p>
		<p class="lankar">
			{#each kort.lankar as l (l.href)}<a href={l.href} target="_blank" rel="noopener noreferrer">{l.text}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
		</p>
	</div>
</div>

<style>
	.scen {
		--x: 60%;
		--y: 45%;
		position: relative;
		min-height: 100svh;
		overflow: hidden;
		background: #000;
		color: #f2efe9;
		font-family: 'Jost', sans-serif;
		cursor: crosshair;
	}
	.foto {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 62% 45%;
		/* Bara det strålkastaren träffar syns. Själva fotot är orört. */
		-webkit-mask-image: radial-gradient(circle min(34vmax, 460px) at var(--x) var(--y), #000 35%, rgb(0 0 0 / 0.08) 100%);
		mask-image: radial-gradient(circle min(34vmax, 460px) at var(--x) var(--y), #000 35%, rgb(0 0 0 / 0.08) 100%);
	}
	/* Ett svagt varmt sken i kanten av ljuskäglan, som en riktig strålkastare */
	.ljuskagla {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(circle min(34vmax, 460px) at var(--x) var(--y), rgb(255 236 210 / 0.06) 0%, transparent 70%);
	}
	.text {
		position: absolute;
		left: clamp(20px, 5vw, 72px);
		bottom: clamp(56px, 10vh, 110px);
		max-width: min(560px, 88vw);
		z-index: 2;
	}
	.namn {
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(3.2rem, 8vw, 7rem);
		line-height: 0.9;
		letter-spacing: -0.03em;
	}
	.namn em {
		color: #ee5149;
		font-weight: 500;
	}
	.mening {
		margin-top: 22px;
		font-size: clamp(1.15rem, 1.7vw, 1.45rem);
		line-height: 1.45;
	}
	.via {
		margin-top: 10px;
		color: #b8b2a8;
	}
	.lankar {
		margin-top: 22px;
		display: flex;
		gap: 24px;
	}
	a {
		color: #f2efe9;
		text-decoration: underline;
		text-decoration-color: #ee5149;
		text-underline-offset: 0.3em;
	}
	a:hover {
		color: #ee5149;
	}
	@media (max-width: 720px) {
		.foto {
			object-position: 60% 30%;
		}
		.text {
			bottom: 64px;
		}
	}
</style>
