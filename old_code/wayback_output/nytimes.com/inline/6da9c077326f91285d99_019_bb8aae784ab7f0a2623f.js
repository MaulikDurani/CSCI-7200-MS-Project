import { start } from "https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/start-c40ed9ca.js";
		start({
			target: document.querySelector('[data-hydrate="12yukke"]').parentNode,
			paths: {"base":"/interactive/2021","assets":"https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking"},
			session: {embedded:true},
			route: false,
			spa: false,
			trailing_slash: "never",
			hydrate: {
				status: 200,
				error: null,
				nodes: [
					import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/__layout.svelte-d38a6bf1.js"),
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/embeds/_type_-dashboard/index.html.svelte-6f2c213a.js")
				],
				params: {type:"spotlight"},
				routeId: "embeds/[type]-dashboard.html"
			}
		});