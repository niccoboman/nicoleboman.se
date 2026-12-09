<script lang="ts">
	import { kort } from './innehall';

	// Rutorna på kontaktarket. Den andra är "vald" och ringas in med rödpenna.
	const rutor = [
		{ src: '/bilder/scen-bw-1200.webp', alt: 'Nicole Boman på scen, svartvitt', nr: '11', pos: '50% 30%' },
		{ src: '/bilder/profil-900.webp', alt: 'Nicole Boman på en mörk scen i skinnjacka med mobilen i handen', nr: '12', pos: '58% 45%' },
		{ src: '/bilder/publik-900.webp', alt: 'Nicole Boman föreläser omgiven av publik', nr: '13', pos: '50% 35%' },
		{ src: '/bilder/portratt-900.webp', alt: 'Porträtt av Nicole Boman i rosa randig skjorta', nr: '14', pos: '50% 22%' }
	];
</script>

<svelte:head>
	<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap" rel="stylesheet" />
</svelte:head>

<div class="ark">
	<header class="huvud">
		<h1 class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></h1>
		<p class="mening">
			{#each kort.verb as v, i (v.href)}{#if i === 2}{' '}och{' '}{:else if i > 0},{' '}{/if}<a href={v.href} target="_blank" rel="noopener noreferrer">{v.ord}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
			{kort.resten}
		</p>
	</header>

	<div class="remsa">
		<p class="kant" aria-hidden="true"><span>▸ 11</span><span>11A</span><span>▸ 12</span><span>12A</span><span>▸ 13</span><span>13A</span><span>▸ 14</span></p>
		<ul class="rutor">
			{#each rutor as r, i (r.nr)}
				<li class="ruta" class:vald={i === 1}>
					<img src={r.src} alt={r.alt} style:object-position={r.pos} loading={i === 1 ? 'eager' : 'lazy'} />
					{#if i === 1}
						<!-- Rödpennan: en handritad ellips runt den valda rutan -->
						<svg class="penna" viewBox="0 0 300 220" preserveAspectRatio="none" aria-hidden="true">
							<path d="M40 30 C 120 -6, 250 4, 284 70 C 312 132, 262 208, 150 212 C 52 216, -4 170, 10 104 C 20 58, 70 26, 150 20" />
						</svg>
						<span class="anteckning" aria-hidden="true">den här ✓</span>
					{/if}
				</li>
			{/each}
		</ul>
		<p class="kant" aria-hidden="true"><span>NB · 2026</span><span>Glide Photos</span><span>Gustaf Kumlin</span></p>
	</div>

	<footer class="nere">
		<p>{kort.via}</p>
		<p class="lankar">
			{#each kort.lankar as l (l.href)}<a href={l.href} target="_blank" rel="noopener noreferrer">{l.text}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
		</p>
	</footer>
</div>

<style>
	.ark {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: clamp(28px, 5vh, 56px);
		padding: clamp(32px, 6vh, 72px) clamp(20px, 5vw, 72px) 72px;
		background: #161514;
		color: #f2efe9;
		font-family: 'Jost', sans-serif;
	}
	.namn {
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: clamp(2.6rem, 6vw, 5rem);
		line-height: 1;
		letter-spacing: -0.03em;
	}
	.namn em {
		color: #ee5149;
		font-weight: 500;
	}
	.mening {
		margin-top: 14px;
		font-size: clamp(1.1rem, 1.7vw, 1.4rem);
		line-height: 1.45;
		max-width: 40ch;
	}
	.remsa {
		background: #0b0b0b;
		padding: 10px clamp(10px, 1.6vw, 18px);
		border-radius: 2px;
	}
	.kant {
		display: flex;
		justify-content: space-between;
		font: 400 11px/1 'Fragment Mono', monospace;
		color: #d9b36a; /* filmkantens bärnstenstext */
		opacity: 0.85;
		padding: 6px 2px;
		letter-spacing: 0.06em;
	}
	.rutor {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: clamp(6px, 1vw, 12px);
	}
	.ruta {
		position: relative;
		aspect-ratio: 3 / 2;
		background: #000;
	}
	.ruta img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border: 3px solid #e9e6df;
	}
	.penna {
		position: absolute;
		inset: -18% -10%;
		width: 120%;
		height: 136%;
		overflow: visible;
		pointer-events: none;
	}
	.penna path {
		fill: none;
		stroke: #e03a2f;
		stroke-width: 5;
		stroke-linecap: round;
		stroke-dasharray: 1000;
		stroke-dashoffset: 1000;
		animation: rita 1.4s 0.5s ease-out forwards;
		vector-effect: non-scaling-stroke;
	}
	@keyframes rita {
		to {
			stroke-dashoffset: 0;
		}
	}
	.anteckning {
		position: absolute;
		right: -6%;
		top: -36%;
		font: 600 clamp(1.2rem, 2vw, 1.7rem) / 1 'Caveat', cursive;
		color: #e03a2f;
		transform: rotate(-6deg);
		opacity: 0;
		animation: syns 0.4s 1.8s ease forwards;
	}
	@keyframes syns {
		to {
			opacity: 1;
		}
	}
	.nere {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 12px 32px;
		color: #b8b2a8;
	}
	.lankar {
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
		.rutor {
			grid-template-columns: repeat(2, 1fr);
			row-gap: 28px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.penna path {
			animation: none;
			stroke-dashoffset: 0;
		}
		.anteckning {
			animation: none;
			opacity: 1;
		}
	}
</style>
