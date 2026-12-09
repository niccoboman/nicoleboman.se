<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import Affisch from './V3aAffischen.svelte';
	import Terminal from './V5aTerminalen.svelte';

	// Sidan börjar som terminalen. Sista kommandot "open affisch" tänder den röda affischen.
	// Går att hoppa över. Reducerad rörelse: affischen direkt.
	let fas = $state<'terminal' | 'affisch'>('terminal');
	let tyst = false;
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			tyst = true;
			fas = 'affisch';
		}
	});
	function klar() {
		setTimeout(() => (fas = 'affisch'), tyst ? 0 : 900);
	}
</script>

{#if fas === 'terminal'}
	<div class="terminal">
		<button type="button" class="hoppa" onclick={() => (fas = 'affisch')}>Hoppa över</button>
		<Terminal tillAffisch onKlar={klar} />
	</div>
{:else}
	<div class="affisch" in:fade={{ duration: 900, delay: 450 }}>
		<Affisch />
		<button type="button" class="igen" onclick={() => (fas = 'terminal')} aria-label="Spela terminalen igen">&gt;_</button>
	</div>
{/if}

<style>
	.terminal {
		position: relative;
	}
	.hoppa {
		position: absolute;
		top: 16px;
		right: clamp(16px, 3vw, 44px);
		z-index: 5;
		font: 500 14px/1 'Jost', sans-serif;
		color: var(--t-yta-fg, #1a1817);
		background: none;
		border: 0;
		padding: 8px 2px;
		cursor: pointer;
		text-decoration: underline;
		text-decoration-color: var(--t-acc, #d22b2b);
		text-underline-offset: 0.3em;
	}
	.igen {
		position: fixed;
		right: clamp(16px, 3vw, 44px);
		bottom: 18px;
		z-index: 50;
		padding: 8px 12px;
		font: 400 15px/1 'Fragment Mono', monospace;
		color: var(--a-fg, #f6f4ef);
		background: transparent;
		border: 1px solid var(--a-fg, #f6f4ef);
		border-radius: 6px;
		cursor: pointer;
	}
	.igen:hover,
	.igen:focus-visible {
		background: var(--a-fg, #f6f4ef);
		color: var(--a-bg, #d22b2b);
		outline: none;
	}
</style>
