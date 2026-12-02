{
					__sveltekit_19zilbo = {
						base: new URL(".", location).pathname.slice(0, -1),
						env: {"PUBLIC_BIRDKIT_CSS_SCOPED_CLASS":"g-weather-hp-strip","PUBLIC_BIRDKIT_PROJECT_SLUG":"weather-hp-strip"}
					};

					const element = document.querySelector('[data-birdkit-hydrate="5bfe9410eb4b00ad"]');

					const data = [null,{"type":"data","data":{body:[{type:"svelte",value:{component:"WeatherModules",marginInline:false,maxWidth:"1000px",wrapper:false,theme:"v1",modules:[{module:"WeatherCardToday",use_overrides:false,props:{credit:"Source: Tomorrow.io"}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"rain",props:{}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"wssi",props:{}},{module:"WeatherCardWindChill",use_overrides:false,props:{}},{module:"WeatherCardAirQuality",use_overrides:false,props:{}}]}}],theme:"news",sheets:{},scoopProps:{uri:"nyt://embeddedinteractive/557659e5-f688-5fe8-bdc0-ed9d03c1fa1e",slug:"weather-hp-strip-hp-strip"}},"uses":{"url":1}}];

					Promise.all([
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/24efff5a-6c24-4c27-9086-eb4e66c6d28d/_assets/_app/immutable/entry/start.a33b0d3a.js"),
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/24efff5a-6c24-4c27-9086-eb4e66c6d28d/_assets/_app/immutable/entry/app.f776c198.js")
					]).then(([kit, app]) => {
						kit.start(app, element, {
							node_ids: [0, 3],
							data,
							form: null,
							error: null,
							params: {},
							route: {"id":"/hp-strip"}
						});
					});
				}