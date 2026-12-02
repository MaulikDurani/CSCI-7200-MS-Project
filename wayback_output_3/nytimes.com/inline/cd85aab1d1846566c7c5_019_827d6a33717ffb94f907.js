import { start } from "https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/start-514a14cb.js";
			start({
				target: document.querySelector("#svelte"),
				paths: {"base":"/interactive/2021/us","assets":"https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking"},
				session: {},
				host: location.host,
				route: false,
				hydrate: {
					status: 200,
					error: null,
					nodes: [
						import("https://static01.nyt.com/newsgraphics/2021/coronavirus-tracking/_app/pages/embeds/[type]-dashboard/index.html.svelte-dd5b1430.js")
					],
					page: {
						host: location.host, // TODO this is redundant
						path: "/embeds/top-stories-dashboard.html",
						query: new URLSearchParams(""),
						params: {"type":"top-stories"}
					}
				}
			});