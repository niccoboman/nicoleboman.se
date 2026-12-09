<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import { varianter } from '$lib/varianter/innehall';
	import LekPanel from '$lib/varianter/LekPanel.svelte';
	import { lek, lasFran, somFraga } from '$lib/varianter/lek.svelte';
	// Alla fyra i telefonstorlek bredvid varandra (390 × 844, som en iPhone).
	let nyckel = $state(0);
	let redo = $state(false);
	onMount(() => {
		lasFran(page.url.searchParams);
		redo = true;
	});
	const fraga = $derived.by(() => {
		void [lek.p, lek.t, lek.c, lek.s, lek.j, lek.h, lek.b];
		return somFraga();
	});
	$effect(() => {
		if (!redo) return;
		try {
			replaceState(`/varianter/mobil${fraga ? '?' + fraga : ''}`, {});
		} catch {}
	});
</script>

<svelte:head><title>Mobil – varianter</title><meta name="robots" content="noindex" /></svelte:head>

<main class="mobilsida">
	<header>
		<h1>Mobil</h1>
		<p><a href={`/varianter${fraga ? '?' + fraga : ''}`}>← Alla varianter</a> · <button type="button" onclick={() => nyckel++}>Spela om alla</button></p>
	</header>
	<div class="rad">
		{#each varianter as v (v.id)}
			<figure>
				<div class="telefon">
					{#key `${nyckel}${fraga}`}<iframe src={`/varianter/${v.id}?ram${fraga ? '&' + fraga : ''}`} title={v.namn} width="390" height="844"></iframe>{/key}
				</div>
				<figcaption>{v.namn}</figcaption>
			</figure>
		{/each}
	</div>
</main>

<LekPanel />

<style>
	.mobilsida {
		min-height: 100svh;
		background: #2a2826;
		color: #f2efe9;
		font-family: 'Jost', sans-serif;
		padding: 32px 300px 48px 32px;
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 28px;
	}
	h1 {
		font: 500 1.4rem 'Bodoni Moda', serif;
	}
	a,
	button {
		color: inherit;
		background: none;
		border: 0;
		font: inherit;
		cursor: pointer;
		text-decoration: underline;
		text-decoration-color: #ee5149;
		text-underline-offset: 0.3em;
	}
	.rad {
		display: flex;
		gap: 36px;
		overflow-x: auto;
		padding-bottom: 12px;
	}
	figure {
		flex: none;
	}
	.telefon {
		width: 406px;
		padding: 8px;
		border-radius: 46px;
		background: #0b0b0b;
		box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.6);
	}
	iframe {
		display: block;
		width: 390px;
		height: 844px;
		border: 0;
		border-radius: 38px;
		background: #fff;
	}
	figcaption {
		margin-top: 14px;
		text-align: center;
	}
</style>
