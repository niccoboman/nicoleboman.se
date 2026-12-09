<script lang="ts">
	import { kort } from './innehall';
	// Sajten som en markdown-fil. Riktiga rubriker och listor under ytan; #, - och radnummer är bara dekor.
	const visa = (href: string) => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
	const stor = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
</script>

<div class="redigerare">
	<div class="flik" aria-hidden="true"><span class="prick"></span>nicole-boman / <b>README.md</b></div>

	<div class="fil">
		<h1 class="rad"><span class="md">#</span> {kort.namn[0]} {kort.namn[1]}</h1>
		<p class="rad tom"></p>
		<p class="rad">{kort.verb.map((v) => v.ord).join(', ').replace(/, (?=[^,]*$)/, ' och ')} {kort.resten}</p>
		<p class="rad tom"></p>
		<p class="rad"><span class="md">![</span>Nicole på scen<span class="md">](</span>scen.webp<span class="md">)</span></p>
		<figure class="rad bildrad">
			<img src="/bilder/profil-900.webp" alt="Nicole Boman på en mörk scen i skinnjacka med mobilen i handen" />
		</figure>
		<p class="rad tom"></p>
		<h2 class="rad"><span class="md">##</span> Var jag finns</h2>
		<p class="rad tom"></p>
		<ul>
			{#each kort.verb as v (v.href)}
				<li class="rad"><span class="md">-</span> {stor(v.ord)} <span class="md">→</span> <a href={v.href} target="_blank" rel="noopener noreferrer">{visa(v.href)}<span class="sr-only"> {kort.nyFlik}</span></a></li>
			{/each}
			{#each kort.lankar as l (l.href)}
				<li class="rad"><span class="md">-</span> {l.text} <span class="md">→</span> <a href={l.href} target="_blank" rel="noopener noreferrer">{visa(l.href)}<span class="sr-only"> {kort.nyFlik}</span></a></li>
			{/each}
		</ul>
		<p class="rad tom"></p>
		<h2 class="rad"><span class="md">##</span> Övrigt</h2>
		<p class="rad tom"></p>
		<p class="rad">{kort.via}</p>
		<p class="rad"><span class="markor" aria-hidden="true"></span></p>
	</div>
</div>

<style>
	.redigerare {
		min-height: 100svh;
		background: #f6f4ef;
		color: #1a1817;
		font: 400 clamp(14px, 1.25vw, 17px) / 1.85 'Fragment Mono', ui-monospace, monospace;
		padding: clamp(24px, 6vh, 72px) clamp(12px, 4vw, 56px) 80px;
	}
	.flik {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		padding: 8px 16px;
		border: 1px solid #e2ded6;
		border-bottom: 0;
		background: #fbfaf7;
		color: #5f5a55;
		font-size: 0.85em;
	}
	.flik b {
		color: #1a1817;
		font-weight: 400;
	}
	.prick {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #d22b2b;
	}
	.fil {
		counter-reset: rad;
		border: 1px solid #e2ded6;
		background: #fbfaf7;
		padding: 20px 0;
		max-width: 980px;
	}
	.rad {
		counter-increment: rad;
		display: block;
		position: relative;
		padding-left: 4.5em;
		padding-right: 1.5em;
		min-height: 1.85em;
		font: inherit;
		/* rubriker får samma storlek; det är en textfil */
	}
	.rad::before {
		content: counter(rad);
		position: absolute;
		left: 0;
		width: 3em;
		text-align: right;
		color: #b9b2a8;
	}
	h1.rad {
		font-weight: 400;
		font-size: 1.9em;
		line-height: 1.5;
		font-family: 'Bodoni Moda', serif;
		font-variation-settings: 'opsz' 18;
		letter-spacing: -0.01em;
		/* Indraget räknat i textens vanliga storlek, inte rubrikens */
		padding-left: calc(4.5em / 1.9);
	}
	h1.rad::before {
		font: 400 clamp(14px, 1.25vw, 17px) / 2.9 'Fragment Mono', monospace;
	}
	h1.rad .md {
		font-family: 'Fragment Mono', monospace;
		font-size: 0.55em;
		vertical-align: middle;
	}
	h2.rad {
		font-weight: 400;
	}
	.md {
		color: #d22b2b;
	}
	.bildrad {
		counter-increment: none;
	}
	.bildrad::before {
		content: '';
	}
	.bildrad img {
		width: min(360px, 70%);
		aspect-ratio: 3 / 2;
		object-fit: cover;
		object-position: 58% 45%;
		margin: 8px 0 4px;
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
	.markor {
		display: inline-block;
		width: 0.6em;
		height: 1.2em;
		vertical-align: -0.2em;
		background: #d22b2b;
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
	@media (max-width: 600px) {
		.rad {
			padding-left: 3em;
			padding-right: 0.8em;
		}
		.rad::before {
			width: 2em;
		}
		h1.rad {
			padding-left: calc(3em / 1.9);
		}
	}
</style>
