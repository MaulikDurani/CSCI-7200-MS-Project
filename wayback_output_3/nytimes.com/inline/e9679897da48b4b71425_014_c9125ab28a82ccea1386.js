import { start } from "https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/start-06e50e15.js";
			const target = document.querySelector('#svelte-1rl062s');
			target.removeAttribute('id');
			start({
				target,
				paths: {"base":"/interactive/2021","assets":"https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking"},
				session: {},
				host: location.host,
				route: false,
				spa: false,
				trailing_slash: "never",
				hydrate: {
					status: 200,
					error: null,
					nodes: [
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/__layout.svelte-44f906bd.js"),
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/embeds/[type]-dashboard/index.html.svelte-9b8ad726.js")
					],
					page: {
						host: location.host, // TODO this is redundant
						path: "\u002Fembeds\u002Ftop-stories-dashboard.html",
						query: new URLSearchParams(""),
						params: {type:"top-stories"}
					}
				}
			});