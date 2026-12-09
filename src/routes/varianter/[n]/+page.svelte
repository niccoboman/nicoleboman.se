<script lang="ts">
	import type { Component } from 'svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import LekPanel from '$lib/varianter/LekPanel.svelte';
	import { lek, lekStil, lasFran, somFraga } from '$lib/varianter/lek.svelte';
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

	// Valen i lekpanelen läses från adressen och skrivs tillbaka dit när de ändras
	let redo = $state(false);
	onMount(() => {
		lasFran(page.url.searchParams);
		redo = true;
	});
	const fraga = $derived.by(() => {
		void [lek.p, lek.t, lek.c, lek.s, lek.j, lek.h, lek.b];
		const q = somFraga();
		return q ? `?${q}` : '';
	});
	$effect(() => {
		if (!redo || iRam) return;
		const q = fraga;
		// Routern är inte alltid igång vid första körningen; då ligger valen redan i adressen
		try {
			replaceState(`${page.url.pathname}${q}`, {});
		} catch {}
	});
</script>

<svelte:head><title>{v.namn} – varianter</title><meta name="robots" content="noindex" /></svelte:head>

<div class="lek" style={lekStil()}>{#key `${v.id}-${lek.b}`}<Variant />{/key}</div>

{#if !iRam}<LekPanel />{/if}

{#if !iRam}
	<nav aria-label="Varianter" class="variant-etikett">
		<a href={`/varianter/${forra}${fraga}`} aria-label="Föregående variant">←</a>
		<a href={`/varianter${fraga}`}>{v.namn}</a>
		<a href={`/varianter/${nasta}${fraga}`} aria-label="Nästa variant">→</a>
		<a href={`/varianter/mobil${fraga}`}>Mobil</a>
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
