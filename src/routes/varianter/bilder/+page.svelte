<script lang="ts">
	import { bilder } from '$lib/varianter/lek.svelte';
	// De fem bildvalen för terminalen, bredvid varandra. Klick öppnar terminalen med just den bilden.
</script>

<svelte:head><title>Välj bild – varianter</title><meta name="robots" content="noindex" /></svelte:head>

<main class="sida">
	<h1>Vilken bild ska terminalen visa?</h1>
	<p class="ingress">Klicka på en bild för att se den i terminalen.</p>
	<ol class="rad">
		{#each bilder as b, i (b.id)}
			<li>
				<a href={`/varianter/5a${b.id === 'scen' ? '' : '?b=' + b.id}`}>
					{#if b.src}
						<img src={b.src} alt={b.alt} style:object-position={b.pos} />
					{:else}
						<span class="tom">nicole@studiosten ~ %<br />bara text</span>
					{/if}
					<span class="namn">{i + 1}. {b.namn}</span>
				</a>
			</li>
		{/each}
	</ol>
</main>

<style>
	.sida {
		min-height: 100svh;
		padding: 48px clamp(16px, 4vw, 56px) 64px;
		background: #f6f4ef;
		color: #1a1817;
		font-family: 'Jost', sans-serif;
	}
	h1 {
		font: 800 clamp(1.8rem, 3vw, 2.6rem) / 1.1 'Bodoni Moda', serif;
		font-variation-settings: 'opsz' 18;
	}
	.ingress {
		margin-top: 8px;
		color: #6e665e;
	}
	.rad {
		margin-top: 32px;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 20px;
	}
	a {
		display: block;
		color: inherit;
		text-decoration: none;
	}
	img,
	.tom {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		background: #121110;
	}
	.tom {
		display: grid;
		place-items: center;
		text-align: center;
		color: #e9e4da;
		font: 400 13px/1.6 'Fragment Mono', monospace;
	}
	.namn {
		display: block;
		margin-top: 10px;
		font-size: 1.1rem;
		text-decoration: underline;
		text-decoration-color: #d22b2b;
		text-underline-offset: 0.3em;
	}
	a:hover .namn {
		color: #d22b2b;
	}
</style>
