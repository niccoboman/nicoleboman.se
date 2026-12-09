<script lang="ts">
	import { kort } from './innehall';
	// Kortet vänds med knappen. Båda sidorna finns alltid i DOM:en; baksidan är bara bilden.
	let vand = $state(false);
</script>

<div class="bord">
	<div class="scen-kort" class:vand>
		<!-- Framsidan -->
		<article class="sida fram" aria-hidden={vand}>
			<p class="hornet">Studio Stén</p>
			<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
			<p class="mening">
				{#each kort.verb as v, i (v.href)}{#if i === 2}{' '}och{' '}{:else if i > 0},{' '}{/if}<a href={v.href} target="_blank" rel="noopener noreferrer" tabindex={vand ? -1 : 0}>{v.ord}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
				{kort.resten}
			</p>
			<p class="fot">
				<span>Föreläser på svenska och engelska</span>
				<span class="lankar">
					{#each kort.lankar as l (l.href)}<a href={l.href} target="_blank" rel="noopener noreferrer" tabindex={vand ? -1 : 0}>{l.text}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
				</span>
			</p>
		</article>
		<!-- Baksidan: scenbilden kant i kant -->
		<div class="sida bak" aria-hidden={!vand}>
			<img src="/bilder/profil-1600.webp" alt="Nicole Boman på en mörk scen i skinnjacka med mobilen i handen" />
		</div>
	</div>

	<button type="button" class="vand-knapp" onclick={() => (vand = !vand)} aria-pressed={vand}>
		{vand ? 'Vänd tillbaka' : 'Vänd kortet'}
	</button>
</div>

<style>
	.bord {
		min-height: 100svh;
		display: grid;
		place-items: center;
		align-content: center;
		gap: 36px;
		padding: 48px 20px 80px;
		/* Ett ljust linnebord under kortet */
		background:
			radial-gradient(ellipse at 50% 40%, #efebe4 0%, #e3ded5 70%, #d9d3c9 100%);
		perspective: 1600px;
	}
	.scen-kort {
		position: relative;
		width: min(780px, 92vw);
		aspect-ratio: 85 / 55;
		transform-style: preserve-3d;
		transform: rotate(-1.6deg);
		transition: transform 1.1s cubic-bezier(0.2, 0.7, 0.1, 1);
	}
	.scen-kort.vand {
		transform: rotate(1.2deg) rotateY(180deg);
	}
	.sida {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		border-radius: 3px;
		overflow: hidden;
		/* Tjockt papper: flera mjuka skuggor och en tunn ljus kant */
		box-shadow:
			0 1px 0 rgb(255 255 255 / 0.8) inset,
			0 1px 2px rgb(40 30 20 / 0.12),
			0 6px 14px rgb(40 30 20 / 0.1),
			0 24px 48px -12px rgb(40 30 20 / 0.28);
	}
	.fram {
		background: #fbfaf6;
		color: #1a1817;
		padding: clamp(20px, 5.5%, 40px);
		display: flex;
		flex-direction: column;
	}
	.bak {
		transform: rotateY(180deg);
		background: #000;
	}
	.bak img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 58% 45%;
	}
	.hornet {
		align-self: flex-end;
		font: 500 clamp(9px, 1.6vw, 11px) / 1 'Jost', sans-serif;
		letter-spacing: 0.04em;
		color: #6e665e;
	}
	.namn {
		margin-top: auto;
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(2rem, 7.4vw, 3.4rem);
		line-height: 0.95;
		letter-spacing: -0.03em;
		/* Lätt prägling, som tryckt i papperet */
		text-shadow: 0 1px 0 rgb(255 255 255 / 0.9), 0 -1px 0 rgb(0 0 0 / 0.06);
	}
	.namn em {
		color: #d22b2b;
		font-weight: 500;
	}
	.mening {
		margin-top: 0.8em;
		max-width: 30ch;
		font: 400 clamp(0.85rem, 2vw, 1.1rem) / 1.45 'Jost', sans-serif;
	}
	.fot {
		margin-top: auto;
		padding-top: 1em;
		display: flex;
		justify-content: space-between;
		gap: 1em;
		flex-wrap: wrap;
		font: 400 clamp(9px, 1.7vw, 12px) / 1.4 'Jost', sans-serif;
		color: #6e665e;
	}
	.lankar {
		display: flex;
		gap: 1.2em;
	}
	a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: #d22b2b;
		text-underline-offset: 0.25em;
	}
	a:hover {
		color: #d22b2b;
	}
	.vand-knapp {
		font: 500 14px/1 'Jost', sans-serif;
		color: #1a1817;
		background: none;
		border: 0;
		padding: 10px 4px;
		cursor: pointer;
		text-decoration: underline;
		text-decoration-color: #d22b2b;
		text-underline-offset: 0.3em;
	}
	@media (prefers-reduced-motion: reduce) {
		.scen-kort {
			transition: none;
		}
	}
</style>
