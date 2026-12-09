<script lang="ts">
	import { page } from '$app/state';
	import { text, sprakFran } from '$lib/i18n';
	import { startsida } from '$lib/startsida/val';
	import Terminal from '$lib/startsida/Terminal.svelte';
	import Affisch from '$lib/startsida/Affisch.svelte';

	const sprak = $derived(sprakFran(page.params.lang));
	const t = $derived(text[sprak].start);
</script>

<svelte:head>
	<title>{t.titel}</title>
	<meta name="description" content={t.beskrivning} />
	<meta property="og:title" content={t.titel} />
	<meta property="og:description" content={t.beskrivning} />
	<link rel="alternate" hreflang="en" href="https://www.nicoleboman.com/" />
	<link rel="alternate" hreflang="sv" href="https://www.nicoleboman.com/sv" />
</svelte:head>

<!-- Startsidan väljs i src/lib/startsida/val.ts -->
{#if startsida === 'affisch'}
	<Affisch {sprak} />
{:else}
	<Terminal {sprak} />
{/if}
