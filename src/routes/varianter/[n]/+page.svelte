<script lang="ts">
	import { page } from '$app/state';
	import type { Component } from 'svelte';
	import { varianter } from '$lib/varianter/innehall';
	import V1 from '$lib/varianter/V1Visitkortet.svelte';
	import V2 from '$lib/varianter/V2Kontaktarket.svelte';
	import V3 from '$lib/varianter/V3Verben.svelte';
	import V3a from '$lib/varianter/V3aAffischen.svelte';
	import V3b from '$lib/varianter/V3bTriptyken.svelte';
	import V3c from '$lib/varianter/V3cMeningen.svelte';
	import V4 from '$lib/varianter/V4Stralkastaren.svelte';
	import V5 from '$lib/varianter/V5Readme.svelte';
	import V5a from '$lib/varianter/V5aTerminalen.svelte';
	import V5b from '$lib/varianter/V5bPrompten.svelte';
	import V5c from '$lib/varianter/V5cYaml.svelte';

	const komponenter: Record<string, Component<any>> = { '1': V1, '2': V2, '3': V3, '3a': V3a, '3b': V3b, '3c': V3c, '4': V4, '5': V5, '5a': V5a, '5b': V5b, '5c': V5c };
	const i = $derived(Math.max(0, varianter.findIndex((x) => x.id === page.params.n)));
	const v = $derived(varianter[i]);
	const Variant = $derived(komponenter[v.id]);
	const forra = $derived(varianter[(i - 1 + varianter.length) % varianter.length].id);
	const nasta = $derived(varianter[(i + 1) % varianter.length].id);
</script>

<svelte:head><title>{v.id}. {v.namn} – varianter</title><meta name="robots" content="noindex" /></svelte:head>

{#key v.id}<Variant />{/key}

<!-- Liten etikett så att varianten syns i skärmdumpar och går att bläddra -->
<nav aria-label="Varianter" class="variant-etikett">
	<a href={`/varianter/${forra}`} aria-label="Föregående variant">←</a>
	<a href="/varianter">{v.id} · {v.namn}</a>
	<a href={`/varianter/${nasta}`} aria-label="Nästa variant">→</a>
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
