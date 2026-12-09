<script lang="ts">
	import { kort } from './innehall';

	// En bild per verb. Den som pekas på (eller fokuseras) syns till höger.
	const bilder = [
		{ src: '/bilder/profil-900.webp', alt: 'Nicole Boman på en mörk scen i skinnjacka', pos: '58% 45%' },
		{ src: '/bilder/publik-900.webp', alt: 'Nicole Boman föreläser omgiven av publik', pos: '50% 30%' },
		{ src: '/bilder/portratt-900.webp', alt: 'Porträtt av Nicole Boman i rosa randig skjorta', pos: '50% 20%' }
	];
	let aktiv = $state(0);
</script>

<div class="sida">
	<header class="topp">
		<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
		<p class="via">{kort.via}</p>
	</header>

	<main class="mitt">
		<ul class="verb">
			{#each kort.verb as v, i (v.href)}
				<li>
					<a
						href={v.href}
						target="_blank"
						rel="noopener noreferrer"
						class:aktiv={aktiv === i}
						onmouseenter={() => (aktiv = i)}
						onfocus={() => (aktiv = i)}>{v.ord.charAt(0).toUpperCase() + v.ord.slice(1)}<span class="sr-only"> {kort.nyFlik}</span></a
					>
				</li>
			{/each}
		</ul>
		<figure class="bild">
			{#each bilder as b, i (b.src)}
				<img src={b.src} alt={aktiv === i ? b.alt : ''} class:syns={aktiv === i} style:object-position={b.pos} />
			{/each}
		</figure>
	</main>

	<footer class="nere">
		<p class="resten">… {kort.resten}</p>
		<p class="lankar">
			{#each kort.lankar as l (l.href)}<a href={l.href} target="_blank" rel="noopener noreferrer">{l.text}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
		</p>
	</footer>
</div>

<style>
	.sida {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		padding: 28px clamp(20px, 4vw, 56px) 72px;
		background: #f6f4ef;
		color: #1a1817;
		font-family: 'Jost', sans-serif;
	}
	.topp {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 8px 24px;
	}
	.namn {
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(1.6rem, 2.4vw, 2.2rem);
		letter-spacing: -0.02em;
	}
	.namn em {
		color: #d22b2b;
		font-weight: 500;
	}
	.via {
		color: #5f5a55;
	}
	.mitt {
		flex: 1;
		display: grid;
		grid-template-columns: 1fr minmax(200px, 30vw);
		align-items: center;
		gap: clamp(16px, 3vw, 48px);
		margin: clamp(24px, 5vh, 64px) 0;
	}
	.verb a {
		display: inline-block;
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(3.4rem, 11.5vw, 12rem);
		line-height: 0.92;
		letter-spacing: -0.04em;
		color: #1a1817;
		text-decoration: none;
		transition: color 0.35s ease;
	}
	.verb a.aktiv {
		color: #d22b2b;
		font-style: italic;
		font-weight: 500;
	}
	.verb a:focus-visible {
		outline: 2px solid #d22b2b;
		outline-offset: 6px;
	}
	.bild {
		position: relative;
		aspect-ratio: 4 / 5;
		background: #000;
	}
	.bild img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transition: opacity 0.6s ease;
	}
	.bild img.syns {
		opacity: 1;
	}
	.nere {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 12px 32px;
	}
	.resten {
		font-size: clamp(1.2rem, 2vw, 1.6rem);
	}
	.lankar {
		display: flex;
		gap: 24px;
	}
	.lankar a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: #d22b2b;
		text-underline-offset: 0.3em;
	}
	.lankar a:hover {
		color: #d22b2b;
	}
	@media (max-width: 720px) {
		.mitt {
			grid-template-columns: 1fr;
		}
		.bild {
			order: -1;
			max-width: 70%;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.bild img,
		.verb a {
			transition: none;
		}
	}
</style>
