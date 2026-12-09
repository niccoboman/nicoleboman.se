<script lang="ts">
	import { kort } from './innehall';
	// En YAML-fil i affischstorlek. Nycklar i grafit, värden i bläck, kommentarer och tecken i rött.
	const visa = (href: string) => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
</script>

<div class="sida">
	<p class="fil" aria-hidden="true">nicole.yaml</p>
	<h1 class="sr-only">Nicole Boman</h1>
	<pre class="yaml"><span class="k">namn</span><span class="t">:</span> <span class="namn">{kort.namn[0]} <em>{kort.namn[1]}</em></span>
<span class="k">gör</span><span class="t">:</span>
{#each kort.verb as v (v.href)}<span class="t">  - </span><a href={v.href} target="_blank" rel="noopener noreferrer">{v.ord.toLowerCase()}<span class="sr-only"> {kort.nyFlik}</span></a><span class="c">  # {visa(v.href)}</span>
{/each}<span class="k">med</span><span class="t">:</span> <span class="t">[</span>AI<span class="t">,</span> agenter<span class="t">]</span>
<span class="k">via</span><span class="t">:</span> Studio Stén
<span class="k">språk</span><span class="t">:</span> <span class="t">[</span>svenska<span class="t">,</span> engelska<span class="t">]</span>
<span class="k">hitta</span><span class="t">:</span>
{#each kort.lankar as l (l.href)}<span class="t">  </span><span class="k">{l.text.toLowerCase()}</span><span class="t">: </span><a href={l.href} target="_blank" rel="noopener noreferrer">{visa(l.href)}<span class="sr-only"> {kort.nyFlik}</span></a>
{/each}</pre>
</div>

<style>
	.sida {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 48px clamp(16px, 5vw, 80px) 80px;
		background: #f6f4ef;
		color: #1a1817;
		overflow-x: auto;
	}
	.fil {
		font: 400 14px/1 'Fragment Mono', monospace;
		color: #8a8279;
		margin-bottom: 2.4vh;
	}
	.yaml {
		font: 400 clamp(15px, 2.9vw, 46px) / 1.45 'Fragment Mono', ui-monospace, monospace;
		letter-spacing: -0.02em;
		white-space: pre;
	}
	.k {
		color: #6e665e;
	}
	.t {
		color: #d22b2b;
	}
	.c {
		color: #d22b2b;
		opacity: 0.75;
		font-size: 0.5em;
		letter-spacing: 0;
	}
	.namn {
		font-family: 'Bodoni Moda', serif;
		font-weight: 800;
		font-variation-settings: 'opsz' 18;
		font-size: 1.5em;
		letter-spacing: -0.03em;
		line-height: 1;
	}
	.namn em {
		color: #d22b2b;
		font-weight: 500;
	}
	a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: #d22b2b;
		text-decoration-thickness: 0.06em;
		text-underline-offset: 0.18em;
	}
	a:hover {
		color: #d22b2b;
	}
</style>
