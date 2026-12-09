<script lang="ts">
	import { kort } from './innehall';
	// Tre paneler. Den aktiva blir bred, de andra smala. Först är "Föreläser" öppen.
	const bilder = [
		{ src: '/bilder/profil-1600.webp', alt: 'Nicole Boman på en mörk scen i skinnjacka', pos: '60% 45%' },
		{ src: '/bilder/publik-1600.webp', alt: 'Nicole Boman föreläser omgiven av publik', pos: '50% 30%' },
		{ src: '/bilder/portratt-1600.webp', alt: 'Porträtt av Nicole Boman i rosa randig skjorta', pos: '50% 22%' }
	];
	let aktiv = $state(0);
</script>

<div class="tript">
	<header class="topp">
		<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
		<p class="via">{kort.via}</p>
	</header>

	<ul class="paneler">
		{#each kort.verb as v, i (v.href)}
			<li class="panel" class:aktiv={aktiv === i} onmouseenter={() => (aktiv = i)}>
				<img src={bilder[i].src} alt={bilder[i].alt} style:object-position={bilder[i].pos} loading={i === 0 ? 'eager' : 'lazy'} />
				<a href={v.href} target="_blank" rel="noopener noreferrer" onfocus={() => (aktiv = i)}>
					<span class="ord">{v.ord.charAt(0).toUpperCase() + v.ord.slice(1)}</span>
					<span class="sr-only"> {kort.nyFlik}</span>
				</a>
			</li>
		{/each}
	</ul>

	<footer class="nere">
		<p>… {kort.resten}</p>
		<p class="lankar">
			{#each kort.lankar as l (l.href)}<a href={l.href} target="_blank" rel="noopener noreferrer">{l.text}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
		</p>
	</footer>
</div>

<style>
	.tript {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		background: #0c0c0c;
		color: #f2efe9;
		font-family: 'Jost', sans-serif;
	}
	.topp,
	.nere {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 6px 24px;
		padding: 22px clamp(16px, 3vw, 44px);
	}
	.nere {
		padding-bottom: 60px;
		font-size: 1.15rem;
	}
	.namn {
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(1.5rem, 2.2vw, 2rem);
		letter-spacing: -0.02em;
	}
	.namn em {
		color: #ee5149;
		font-weight: 500;
	}
	.via {
		color: #b8b2a8;
	}
	.paneler {
		flex: 1;
		display: flex;
		gap: 6px;
		padding: 0 clamp(16px, 3vw, 44px);
		min-height: 62vh;
	}
	.panel {
		position: relative;
		flex: 1;
		overflow: hidden;
		transition: flex 0.9s cubic-bezier(0.2, 0.7, 0.1, 1);
		background: #000;
	}
	.panel.aktiv {
		flex: 4.2;
	}
	.panel img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	/* Ordet står i en svart list längst ner, så att det alltid går att läsa utan att fotot ändras */
	.panel a {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 12px;
		padding: 14px 18px 16px;
		background: #0c0c0c;
		color: #f2efe9;
		text-decoration: none;
	}
	.ord {
		font-family: 'Bodoni Moda', serif;
		font-weight: 500;
		font-size: clamp(1.4rem, 3.2vw, 3.2rem);
		line-height: 1;
		white-space: nowrap;
	}
	.aktiv .ord {
		font-style: italic;
		color: #ee5149;
	}
	.panel a:focus-visible {
		outline: 2px solid #ee5149;
		outline-offset: -4px;
	}
	.lankar {
		display: flex;
		gap: 24px;
	}
	.lankar a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: #ee5149;
		text-underline-offset: 0.3em;
	}
	@media (max-width: 720px) {
		.paneler {
			flex-direction: column;
			min-height: 120vh;
		}
		.ord {
			font-size: 1.8rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.panel {
			transition: none;
		}
	}
</style>
