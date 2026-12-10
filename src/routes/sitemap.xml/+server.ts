// Sitemap med de två språkversionerna av startsidan. Hubben är privat och ligger inte med.
export const prerender = true;

const bas = 'https://www.nicoleboman.com';
const sidor = [`${bas}/`, `${bas}/sv`];

export function GET() {
	const lankar = sidor
		.map(
			(loc) => `	<url>
		<loc>${loc}</loc>
		<xhtml:link rel="alternate" hreflang="en" href="${bas}/" />
		<xhtml:link rel="alternate" hreflang="sv" href="${bas}/sv" />
		<xhtml:link rel="alternate" hreflang="x-default" href="${bas}/" />
	</url>`
		)
		.join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${lankar}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
