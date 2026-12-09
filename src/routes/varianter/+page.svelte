<script lang="ts">
	import { varianter } from '$lib/varianter/innehall';
</script>

<svelte:head><title>Fem varianter – Nicole Boman</title><meta name="robots" content="noindex" /></svelte:head>

<main class="mx-auto max-w-[720px] px-6 py-20 font-arkiv">
	<h1 class="jatte text-[2.6rem]">Fem varianter</h1>
	<p class="mt-3 text-grafit">Samma innehåll, fem former. Klicka in på en, bläddra med pilarna längst ner.</p>
	<ol class="mt-12">
		{#each varianter as v (v.id)}
			<li class="border-t border-linje py-5">
				<a href={`/varianter/${v.id}`} class="lank text-[1.3rem]">{v.id}. {v.namn}</a>
				<p class="mt-1 text-grafit">{v.ide}</p>
			</li>
		{/each}
	</ol>
</main>
