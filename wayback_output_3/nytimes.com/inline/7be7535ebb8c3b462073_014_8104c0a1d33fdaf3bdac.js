import { start } from "https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/start-faa9d7c6.js";
		start({
			target: document.querySelector('[data-hydrate="17a7bwu"]').parentNode,
			paths: {"base":"/interactive/2021","assets":"https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking"},
			session: {embedded:true},
			route: false,
			spa: false,
			trailing_slash: "never",
			hydrate: {
				status: 200,
				error: null,
				nodes: [
					import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/__layout.svelte-6f12ed75.js"),
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/embeds/_type_-dashboard/index.html.svelte-fcd58005.js")
				],
				params: {type:"top-stories"},
				routeId: "embeds/[type]-dashboard.html"
			}
		});