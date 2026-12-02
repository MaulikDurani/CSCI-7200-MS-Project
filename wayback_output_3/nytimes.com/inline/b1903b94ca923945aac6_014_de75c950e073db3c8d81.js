import { start } from "https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/start-80b931c6.js";
		start({
			target: document.querySelector('[data-hydrate="aswbfk"]').parentNode,
			paths: {"base":"/interactive/2021","assets":"https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking"},
			session: {embedded:true},
			route: false,
			spa: false,
			trailing_slash: "never",
			hydrate: {
				status: 200,
				error: null,
				nodes: [
					import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/__layout.svelte-de49e994.js"),
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/embeds/_type_-dashboard/index.html.svelte-b745444f.js")
				],
				params: {type:"top-stories-minimal"},
				routeId: "embeds/[type]-dashboard.html"
			}
		});