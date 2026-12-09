<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { kort } from './innehall';
	import { lek } from './lek.svelte';
	// Fotot som syns inuti bokstäverna i det ord man pekar på (background-clip: text). Fotot är orört.
	const bilder = ['/bilder/profil-1600.webp', '/bilder/publik-1600.webp', '/bilder/portratt-1600.webp'];
	const pos = ['60% 40%', '50% 30%', '50% 22%'];
	let aktiv = $state<number | null>(null);

	// Mobil (ingen mus eller smal skärm): fotot glider lugnt från ord till ord av sig självt.
	// Reducerad rörelse: inget byte, orden står krämvita.
	let automatisk = false;
	onMount(() => {
		const smal = matchMedia('(hover: none), (max-width: 720px)').matches;
		if (!smal || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		automatisk = true;
		let i = 0;
		aktiv = 0;
		const t = setInterval(() => {
			i = (i + 1) % 3;
			aktiv = i;
		}, 2600);
		return () => clearInterval(t);
	});
	const peka = (i: number | null) => {
		if (!automatisk) aktiv = i;
	};

	// Orden skalas så att det bredaste fyller raden, oavsett typsnitt, versaler eller kursiv.
	// Höjden sätter ett tak så att tre rader alltid får plats.
	let lista = $state<HTMLUListElement>();
	let storlek = $state('min(25vw, 23svh)');
	async function anpassa() {
		await tick();
		await document.fonts?.ready;
		const ul = lista;
		if (!ul) return;
		const ord = [...ul.querySelectorAll('a')] as HTMLElement[];
		const prov = '100px';
		ord.forEach((a) => (a.style.fontSize = prov));
		const bredast = Math.max(...ord.map((a) => a.getBoundingClientRect().width));
		ord.forEach((a) => (a.style.fontSize = ''));
		const plats = ul.clientWidth * 0.97;
		const px = Math.min((plats / bredast) * 100, window.innerHeight * 0.23);
		storlek = `${Math.floor(px)}px`;
	}
	$effect(() => {
		// Läs valen så att effekten körs om när de ändras
		void [lek.t, lek.c, lek.s];
		anpassa();
	});
	onMount(() => {
		const r = () => anpassa();
		addEventListener('resize', r);
		return () => removeEventListener('resize', r);
	});
</script>

<div class="affisch">
	<header class="topp">
		<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
		<p class="via">{kort.via}</p>
	</header>

	<ul class="verb" bind:this={lista} style:--storlek={storlek} onmouseleave={() => peka(null)}>
		{#each kort.verb as v, i (v.href)}
			<li>
				<a
					href={v.href}
					target="_blank"
					rel="noopener noreferrer"
					class:aktiv={aktiv === i}
					style:--bild={`url(${bilder[i]})`}
					style:--pos={pos[i]}
					onmouseenter={() => peka(i)}
					onfocus={() => (aktiv = i)}
					onblur={() => (aktiv = null)}>{v.ord.charAt(0).toUpperCase() + v.ord.slice(1)}<span class="sr-only"> {kort.nyFlik}</span></a
				>
			</li>
		{/each}
	</ul>

	<footer class="nere">
		<p class="resten"><em>{kort.resten}</em></p>
		<p class="lankar">
			{#each kort.lankar as l (l.href)}<a href={l.href} target="_blank" rel="noopener noreferrer">{l.text}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
		</p>
	</footer>
</div>

<style>
	.affisch {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		padding: 24px clamp(16px, 3vw, 44px) 64px;
		background: var(--a-bg, #d22b2b);
		color: var(--a-fg, #f6f4ef);
		font-family: 'Jost', sans-serif;
	}
	.topp {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 6px 24px;
	}
	.namn {
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(1.5rem, 2.2vw, 2rem);
		letter-spacing: -0.02em;
	}
	.namn em {
		font-weight: 500;
		color: var(--a-acc, inherit);
	}
	.verb {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: var(--rub-just, flex-start);
		margin: 3vh 0;
	}
	.verb a {
		display: inline-block;
		font-family: var(--rub-font, 'Anton'), sans-serif;
		font-weight: var(--rub-vikt, 400);
		font-variation-settings: var(--rub-var, normal);
		font-style: var(--rub-stil, normal);
		text-transform: var(--rub-case, uppercase);
		font-size: var(--storlek);
		line-height: 0.95;
		letter-spacing: -0.01em;
		padding-right: 0.06em;
		color: var(--a-fg, #f6f4ef);
		text-decoration: none;
		background-image: var(--bild);
		background-size: cover;
		background-position: var(--pos);
		-webkit-background-clip: text;
		background-clip: text;
		transition: color 0.9s ease;
	}
	.verb a.aktiv {
		color: transparent;
	}
	.verb a:focus-visible {
		outline: 3px solid var(--a-fg, #f6f4ef);
		outline-offset: 4px;
	}
	.nere {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 12px 32px;
	}
	.resten {
		font-family: 'Bodoni Moda', serif;
		font-size: clamp(1.6rem, 3vw, 2.6rem);
	}
	.lankar {
		display: flex;
		gap: 24px;
	}
	.lankar a {
		color: inherit;
		text-decoration: underline;
		text-underline-offset: 0.3em;
	}
	.lankar a:hover {
		color: var(--a-acc, #1a1817);
	}
	@media (prefers-reduced-motion: reduce) {
		.verb a {
			transition: none;
		}
	}
</style>
