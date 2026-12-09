<script lang="ts">
	import { lek, standard, paletter, typer, versaler, stilar, justeringar, horn, bilder } from './lek.svelte';

	// Panelen ändrar bara lek-objektet. Sidan som använder den skriver valen till adressen.
	let oppen = $state(true);
	const grupper = [
		{ nyckel: 'c', rubrik: 'Bokstäver', val: versaler },
		{ nyckel: 's', rubrik: 'Stil', val: stilar },
		{ nyckel: 'j', rubrik: 'Placering (affischen)', val: justeringar },
		{ nyckel: 'h', rubrik: 'Hörn (terminalen)', val: horn },
		{ nyckel: 'b', rubrik: 'Bild (terminalen)', val: bilder }
	] as const;
</script>

<aside class="panel" class:oppen aria-label="Lekpanel">
	<button type="button" class="vaxla" onclick={() => (oppen = !oppen)} aria-expanded={oppen}>
		{oppen ? 'Dölj panelen' : 'Färg · typsnitt · form'}
	</button>

	{#if oppen}
		<div class="innehall">
			<p class="rubrik">Färg</p>
			<div class="farger">
				{#each paletter as p (p.id)}
					<button type="button" class="farg" class:vald={lek.p === p.id} onclick={() => (lek.p = p.id)} aria-pressed={lek.p === p.id} title={p.namn}>
						<span class="prov" style:background={p.a.bg} style:color={p.a.fg}>Aa</span>
						<span class="namn">{p.namn}</span>
					</button>
				{/each}
			</div>

			<p class="rubrik">Typsnitt</p>
			<div class="val">
				{#each typer as t (t.id)}
					<button
						type="button"
						class:vald={lek.t === t.id}
						onclick={() => (lek.t = t.id)}
						aria-pressed={lek.t === t.id}
						style:font-family={t.font}
						style:font-weight={t.vikt}
						style:font-variation-settings={t.var}>{t.namn}</button
					>
				{/each}
			</div>

			{#each grupper as g (g.nyckel)}
				<p class="rubrik">{g.rubrik}</p>
				<div class="val">
					{#each g.val as v (v.id)}
						<button type="button" class:vald={lek[g.nyckel] === v.id} onclick={() => (lek[g.nyckel] = v.id)} aria-pressed={lek[g.nyckel] === v.id}>{v.namn}</button>
					{/each}
				</div>
			{/each}

			<button type="button" class="aterstall" onclick={() => Object.assign(lek, standard)}>Återställ</button>
		</div>
	{/if}
</aside>

<style>
	.panel {
		position: fixed;
		top: 12px;
		right: 12px;
		z-index: 200;
		width: 268px;
		max-height: calc(100svh - 24px);
		overflow: auto;
		font: 400 13px/1.3 'Jost', sans-serif;
		color: #1a1817;
		background: rgb(255 255 255 / 0.96);
		border-radius: 14px;
		box-shadow: 0 10px 40px -12px rgb(0 0 0 / 0.35);
	}
	.panel:not(.oppen) {
		width: auto;
	}
	.vaxla {
		display: block;
		width: 100%;
		padding: 10px 14px;
		text-align: left;
		font: 500 13px 'Jost', sans-serif;
		background: none;
		border: 0;
		cursor: pointer;
	}
	.innehall {
		padding: 0 14px 14px;
	}
	.rubrik {
		margin: 12px 0 6px;
		font-size: 11px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #7a7269;
	}
	.farger {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 6px;
	}
	.farg {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		padding: 4px;
		background: none;
		border: 1px solid transparent;
		border-radius: 8px;
		cursor: pointer;
	}
	.prov {
		display: grid;
		place-items: center;
		width: 100%;
		height: 30px;
		border-radius: 5px;
		font: 400 15px 'Anton', sans-serif;
		box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.08);
	}
	.farg .namn {
		font-size: 11px;
	}
	.val {
		display: flex;
		flex-wrap: wrap;
		gap: 5px;
	}
	.val button {
		padding: 5px 9px;
		font-size: 13px;
		background: #f3f0ea;
		border: 1px solid transparent;
		border-radius: 999px;
		cursor: pointer;
		color: #1a1817;
	}
	.vald,
	.val button.vald {
		border-color: #d22b2b;
	}
	.val button.vald {
		background: #fff;
	}
	.aterstall {
		margin-top: 14px;
		background: none;
		border: 0;
		padding: 4px 0;
		font: inherit;
		color: #7a7269;
		text-decoration: underline;
		cursor: pointer;
	}
</style>
