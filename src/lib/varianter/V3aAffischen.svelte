<script lang="ts">
	import { onMount } from 'svelte';
	import { kort } from './innehall';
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
</script>

<div class="affisch">
	<header class="topp">
		<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
		<p class="via">{kort.via}</p>
	</header>

	<ul class="verb" onmouseleave={() => peka(null)}>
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
					onblur={() => (aktiv = null)}>{v.ord}<span class="sr-only"> {kort.nyFlik}</span></a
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
		background: #d22b2b;
		color: #f6f4ef;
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
	}
	.verb {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		margin: 3vh 0;
	}
	.verb a {
		display: inline-block;
		font-family: 'Anton', 'Antonio', sans-serif;
		text-transform: uppercase;
		font-size: min(25vw, 23svh);
		line-height: 0.9;
		letter-spacing: -0.01em;
		color: #f6f4ef;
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
		outline: 3px solid #f6f4ef;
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
		color: #1a1817;
	}
	@media (prefers-reduced-motion: reduce) {
		.verb a {
			transition: none;
		}
	}
</style>
