import { start } from "https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/start-8671109e.js";
		start({
			target: document.querySelector('[data-hydrate="1j3yeap"]').parentNode,
			paths: {"base":"/interactive/2021","assets":"https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking"},
			session: {embedded:true},
			route: false,
			spa: false,
			trailing_slash: "never",
			hydrate: {
				status: 200,
				error: null,
				nodes: [
					import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/__layout.svelte-2c196e22.js"),
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/embeds/_type_-dashboard/index.html.svelte-dee2929c.js")
				],
				params: {type:"top-stories-minimal"},
				routeId: "embeds/[type]-dashboard.html"
			}
		});