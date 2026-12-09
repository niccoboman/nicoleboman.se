<script lang="ts">
	import type { Component } from 'svelte';
	import { page } from '$app/state';
	import { varianter } from '$lib/varianter/innehall';
	import V3a from '$lib/varianter/V3aAffischen.svelte';
	import V5a from '$lib/varianter/V5aTerminalen.svelte';
	import K1 from '$lib/varianter/VK1AffischMedTerminal.svelte';
	import K2 from '$lib/varianter/VK2TerminalTillAffisch.svelte';

	const komponenter: Record<string, Component<any>> = { '3a': V3a, '5a': V5a, k1: K1, k2: K2 };
	const i = $derived(Math.max(0, varianter.findIndex((x) => x.id === page.params.n)));
	const v = $derived(varianter[i]);
	const Variant = $derived(komponenter[v.id]);
	const forra = $derived(varianter[(i - 1 + varianter.length) % varianter.length].id);
	const nasta = $derived(varianter[(i + 1) % varianter.length].id);
	// I mobilförhandsvisningen (iframe) visas ingen etikett
	const iRam = $derived(page.url.searchParams.has('ram'));
</script>

<svelte:head><title>{v.namn} – varianter</title><meta name="robots" content="noindex" /></svelte:head>

{#key v.id}<Variant />{/key}

{#if !iRam}
	<nav aria-label="Varianter" class="variant-etikett">
		<a href={`/varianter/${forra}`} aria-label="Föregående variant">←</a>
		<a href="/varianter">{v.namn}</a>
		<a href={`/varianter/${nasta}`} aria-label="Nästa variant">→</a>
	</nav>
{/if}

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
