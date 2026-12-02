{
					__sveltekit_1kg55mk = {
						base: new URL(".", location).pathname.slice(0, -1),
						env: {"PUBLIC_BIRDKIT_CSS_SCOPED_CLASS":"g-weather-hp-strip","PUBLIC_BIRDKIT_PROJECT_SLUG":"weather-hp-strip"}
					};

					const element = document.querySelector('[data-birdkit-hydrate="ab19bfeb3aff1c3b"]');

					const data = [null,{"type":"data","data":{body:[{type:"svelte",value:{component:"WeatherModules",marginInline:false,maxWidth:"1000px",wrapper:false,theme:"v1",modules:[{module:"WeatherCardToday",use_overrides:false,props:{credit:"Source: Tomorrow.io"}},{module:"WeatherCardHeat",use_overrides:false,props:{}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"rain",props:{}},{module:"WeatherCardAirQuality",use_overrides:false,props:{}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"wind",props:{}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"hail",props:{}}]}}],theme:"news",sheets:{},scoopProps:{uri:"nyt://embeddedinteractive/557659e5-f688-5fe8-bdc0-ed9d03c1fa1e",slug:"weather-hp-strip-hp-strip"}},"uses":{"url":1}}];

					Promise.all([
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/82047557-6d4f-4843-a25b-12d273003b54/_assets/_app/immutable/entry/start.86ebf7c6.js"),
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/82047557-6d4f-4843-a25b-12d273003b54/_assets/_app/immutable/entry/app.faffb728.js")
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