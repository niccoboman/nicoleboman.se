<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import Affisch from './V3aAffischen.svelte';
	import Terminal from './V5aTerminalen.svelte';

	// Affischen är sidan. En liten >_ i hörnet (eller tangenten >) öppnar terminalen ovanpå.
	let oppen = $state(false);
	let knapp = $state<HTMLButtonElement>();
	let stang = $state<HTMLButtonElement>();

	function oppna() {
		oppen = true;
	}
	function stangTerminal() {
		oppen = false;
		knapp?.focus();
	}
	function tangent(e: KeyboardEvent) {
		if (e.key === 'Escape' && oppen) stangTerminal();
		else if (e.key === '>' && !oppen) oppna();
	}
	$effect(() => {
		if (oppen) stang?.focus();
	});
</script>

<svelte:window onkeydown={tangent} />

<Affisch />

<button bind:this={knapp} type="button" class="ppna" onclick={oppna} aria-label="Öppna terminalen" title="Öppna terminalen (>)">&gt;_</button>

{#if oppen}
	<div class="bakgrund" transition:fade={{ duration: 250 }} onclick={stangTerminal} role="presentation"></div>
	<div class="ruta" role="dialog" aria-modal="true" aria-label="Terminal" transition:scale={{ duration: 300, start: 0.96 }}>
		<button bind:this={stang} type="button" class="stang" onclick={stangTerminal}>stäng ✕</button>
		<Terminal inbaddad />
	</div>
{/if}

<style>
	.ppna {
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
		transition:
			background 0.2s,
			color 0.2s;
	}
	.ppna:hover,
	.ppna:focus-visible {
		background: var(--a-fg, #f6f4ef);
		color: var(--a-bg, #d22b2b);
		outline: none;
	}
	.bakgrund {
		position: fixed;
		inset: 0;
		z-index: 60;
		background: rgb(20 10 8 / 0.55);
	}
	.ruta {
		position: fixed;
		z-index: 70;
		left: 50%;
		top: 50%;
		translate: -50% -50%;
		width: min(920px, 94vw);
		max-height: 92svh;
		overflow: auto;
	}
	.stang {
		display: block;
		margin: 0 0 8px auto;
		font: 400 13px/1 'Fragment Mono', monospace;
		color: #f6f4ef;
		background: none;
		border: 0;
		padding: 6px 2px;
		cursor: pointer;
		text-decoration: underline;
		text-underline-offset: 0.3em;
	}
</style>
