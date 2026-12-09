<script lang="ts">
	import { kort } from './innehall';
	// En bild följer pekaren när man pekar på ett verb. Vid tangentbordsfokus står den bredvid ordet.
	const bilder = ['/bilder/profil-900.webp', '/bilder/publik-900.webp', '/bilder/portratt-900.webp'];
	let aktiv = $state<number | null>(null);
	let x = $state(0);
	let y = $state(0);
	function folj(e: MouseEvent) {
		x = e.clientX;
		y = e.clientY;
	}
	function vidOrd(e: FocusEvent, i: number) {
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		x = r.right;
		y = r.top;
		aktiv = i;
	}
</script>

<div class="sida" onmousemove={folj} role="presentation">
	<p class="text">
		<span class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></span>
		{#each kort.verb as v, i (v.href)}{#if i === 2}{' '}och{' '}{:else if i > 0},{' '}{:else}{' '}{/if}<a
				href={v.href}
				target="_blank"
				rel="noopener noreferrer"
				onmouseenter={() => (aktiv = i)}
				onmouseleave={() => (aktiv = null)}
				onfocus={(e) => vidOrd(e, i)}
				onblur={() => (aktiv = null)}>{v.ord.toLowerCase()}<span class="sr-only"> {kort.nyFlik}</span></a
			>{/each}
		{kort.resten} <span class="dov">Via Studio Stén, på svenska och engelska.</span>
	</p>

	<p class="lankar">
		{#each kort.lankar as l (l.href)}<a href={l.href} target="_blank" rel="noopener noreferrer">{l.text}<span class="sr-only"> {kort.nyFlik}</span></a>{/each}
	</p>

	{#each bilder as b, i (b)}
		<img class="folj" class:syns={aktiv === i} src={b} alt="" aria-hidden="true" style:left={`${x}px`} style:top={`${y}px`} />
	{/each}
</div>

<style>
	.sida {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 64px clamp(20px, 6vw, 96px) 72px;
		background: #f3efe8;
		color: #1a1817;
	}
	.text {
		font-family: 'Instrument Serif', serif;
		font-size: clamp(2.4rem, 6.6vw, 7.2rem);
		line-height: 1.02;
		letter-spacing: -0.015em;
		max-width: 19ch;
	}
	.namn em {
		color: #d22b2b;
	}
	.dov {
		color: #8a8279;
	}
	.text a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: #d22b2b;
		text-decoration-thickness: 0.05em;
		text-underline-offset: 0.12em;
		font-style: italic;
	}
	.text a:hover,
	.text a:focus-visible {
		color: #d22b2b;
		outline: none;
	}
	.lankar {
		margin-top: 48px;
		display: flex;
		gap: 24px;
		font-family: 'Jost', sans-serif;
	}
	.lankar a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: #d22b2b;
		text-underline-offset: 0.3em;
	}
	.folj {
		position: fixed;
		z-index: 5;
		width: clamp(160px, 20vw, 300px);
		aspect-ratio: 4 / 5;
		object-fit: cover;
		pointer-events: none;
		transform: translate(24px, -50%) rotate(-3deg) scale(0.96);
		opacity: 0;
		transition:
			opacity 0.3s ease,
			transform 0.4s ease;
		box-shadow: 0 18px 40px -16px rgb(0 0 0 / 0.4);
	}
	.folj.syns {
		opacity: 1;
		transform: translate(24px, -50%) rotate(-3deg) scale(1);
	}
	@media (hover: none) {
		.folj {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.folj {
			transition: none;
		}
	}
</style>
