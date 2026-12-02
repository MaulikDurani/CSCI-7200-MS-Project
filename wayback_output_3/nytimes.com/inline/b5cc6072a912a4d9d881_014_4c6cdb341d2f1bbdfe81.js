import { start } from "https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/start-19af5afd.js";
		start({
			target: document.querySelector('[data-hydrate="je5jt5"]').parentNode,
			paths: {"base":"/interactive/2021","assets":"https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking"},
			session: {embedded:true},
			route: false,
			spa: false,
			trailing_slash: "never",
			hydrate: {
				status: 200,
				error: null,
				nodes: [
					import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/__layout.svelte-cbf39943.js"),
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/embeds/_type_-dashboard/index.html.svelte-77691c41.js")
				],
				params: {type:"spotlight"},
				routeId: "embeds/[type]-dashboard.html"
			}
		});