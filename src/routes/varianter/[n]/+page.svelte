<script lang="ts">
	import { page } from '$app/state';
	import { varianter } from '$lib/varianter/innehall';
	import V1 from '$lib/varianter/V1Visitkortet.svelte';
	import V2 from '$lib/varianter/V2Kontaktarket.svelte';
	import V3 from '$lib/varianter/V3Verben.svelte';
	import V4 from '$lib/varianter/V4Stralkastaren.svelte';
	import V5 from '$lib/varianter/V5Readme.svelte';

	const komponenter = [V1, V2, V3, V4, V5];
	const n = $derived(Math.min(5, Math.max(1, Number(page.params.n) || 1)));
	const v = $derived(varianter[n - 1]);
	const Variant = $derived(komponenter[n - 1]);
</script>

<svelte:head><title>{n}. {v.namn} – varianter</title><meta name="robots" content="noindex" /></svelte:head>

<Variant />

<!-- Liten etikett så att varianten syns i skärmdumpar och går att bläddra -->
<nav aria-label="Varianter" class="variant-etikett">
	<a href={`/varianter/${n === 1 ? 5 : n - 1}`} aria-label="Föregående variant">←</a>
	<a href="/varianter">{n}/5 · {v.namn}</a>
	<a href={`/varianter/${n === 5 ? 1 : n + 1}`} aria-label="Nästa variant">→</a>
</nav>

<style>
	.variant-etikett {
		position: fixed;
		left: 12px;
		bottom: 12px;
		z-index: 100;
		display: flex;
		gap: 2px;
		font: 500 12px/1 'Jost', sans-serif;
		background: rgb(255 255 255 / 0.92);
		color: #1a1817;
		border-radius: 999px;
		box-shadow: 0 1px 6px rgb(0 0 0 / 0.18);
	}
	.variant-etikett a {
		padding: 8px 10px;
		color: inherit;
		text-decoration: none;
	}
	.variant-etikett a:hover {
		color: #d22b2b;
	}
</style>
