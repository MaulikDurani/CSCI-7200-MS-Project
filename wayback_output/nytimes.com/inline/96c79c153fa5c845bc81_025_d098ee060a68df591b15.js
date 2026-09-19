{
					__sveltekit_1pmy4n1 = {
						base: new URL(".", location).pathname.slice(0, -1),
						env: {"PUBLIC_BIRDKIT_CSS_SCOPED_CLASS":"g-weather-hp-strip","PUBLIC_BIRDKIT_PROJECT_SLUG":"weather-hp-strip"}
					};

					const element = document.querySelector('[data-birdkit-hydrate="caca67c5bba418ed"]');

					const data = [null,{"type":"data","data":{body:[{type:"svelte",value:{component:"WeatherModules",marginInline:false,maxWidth:"1000px",wrapper:false,theme:"v1",useFallbackModules:true,modules:[{module:"WeatherCardToday",use_overrides:false,props:{credit:"Source: Tomorrow.io"}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"rain",props:{}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"wssi",props:{}},{module:"WeatherCardWindChill",use_overrides:false,props:{}},{module:"WeatherCardAirQuality",use_overrides:false,props:{}}]}}],theme:"news",sheets:{},scoopProps:{uri:"nyt://embeddedinteractive/557659e5-f688-5fe8-bdc0-ed9d03c1fa1e",slug:"weather-hp-strip-hp-strip"}},"uses":{"url":1}}];

					Promise.all([
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/fe920f91-f0d4-456c-a578-db5abb164488/_assets/_app/immutable/entry/start.59154eb0.js"),
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/fe920f91-f0d4-456c-a578-db5abb164488/_assets/_app/immutable/entry/app.7e006f1f.js")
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