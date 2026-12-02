{
					__sveltekit_y2fg36 = {
						base: new URL(".", location).pathname.slice(0, -1),
						env: {"PUBLIC_BIRDKIT_CSS_SCOPED_CLASS":"g-weather-hp-strip","PUBLIC_BIRDKIT_PROJECT_SLUG":"weather-hp-strip"}
					};

					const element = document.querySelector('[data-birdkit-hydrate="6cc674762740a849"]');

					const data = [null,{"type":"data","data":{body:[{type:"svelte",value:{component:"WeatherModules",marginInline:false,maxWidth:"1000px",wrapper:false,theme:"v1",modules:[{module:"WeatherCardToday",use_overrides:false,props:{credit:"Source: Tomorrow.io"}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"rain",props:{}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"wind",props:{}},{module:"WeatherCardRisk",use_overrides:false,hazard_type:"hail",props:{}},{module:"WeatherCardHeat",use_overrides:false,props:{}},{module:"WeatherCardAirQuality",use_overrides:false,props:{}}]}}],theme:"news",sheets:{},scoopProps:{uri:"nyt://embeddedinteractive/557659e5-f688-5fe8-bdc0-ed9d03c1fa1e",slug:"weather-hp-strip-hp-strip"}},"uses":{"url":1}}];

					Promise.all([
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/3c09873f-719a-4d37-990f-54c0dd23b8ca/_assets/_app/immutable/entry/start.e7b243ae.js"),
						import("https://static01.nytimes.com/newsgraphics/weather-hp-strip/3c09873f-719a-4d37-990f-54c0dd23b8ca/_assets/_app/immutable/entry/app.1c09f15d.js")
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