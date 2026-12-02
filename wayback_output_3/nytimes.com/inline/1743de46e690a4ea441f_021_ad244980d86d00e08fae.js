Promise.all([
							NYTG.fetch("https://static01.nyt.com/newsgraphics/2020/03/16/coronavirus-maps/76add4f4e1a75d575472fc962e2c7919b29e7ebc/data/timeseries/en/USA.json"), NYTG.fetch("https://static01.nyt.com/newsgraphics/2020/03/16/coronavirus-maps/76add4f4e1a75d575472fc962e2c7919b29e7ebc/data/timeseries/en/NYT-World.json"), NYTG.fetch("https://static01.nyt.com/newsgraphics/2020/03/16/coronavirus-maps/76add4f4e1a75d575472fc962e2c7919b29e7ebc/data/timeseries/en/CAN.json"), NYTG.fetch("https://static01.nyt.com/newsgraphics/2020/03/16/coronavirus-maps/76add4f4e1a75d575472fc962e2c7919b29e7ebc/data/us_counties.json"), NYTG.fetch("https://static01.nyt.com/newsgraphics/2020/03/16/coronavirus-maps/76add4f4e1a75d575472fc962e2c7919b29e7ebc/data/vaccine_summary.json")
						]).then(function(data) {
							var target = document.querySelector('[data-component="cv1"]');
							var url = NYTG.VIRUS_ASSETS + '/build/js/dashboard.js';
							var props = { timeseries: data[0], timeseriesWorld: data[1], timeseriesCanada: data[2], counties: data[3], vaccine_summary: data[4], average_change_cases_two_weeks: "-39", average_change_deaths_two_weeks: "-18", average_change_cases_two_weeks_world: "-29", average_change_deaths_two_weeks_world: "-16", average_change_cases_two_weeks_can: "-32", average_change_deaths_two_weeks_can: "-44", us_maps: ["usa_map","vaccine_distribution"], int_maps: ["world_map","vaccine_map","usa_map"], show_county: true, type: "spotlight" }

							
							let component;

							NYTG.load(url).then((mod) => {
								const Component = mod.default;

								component = new Component({
									target,
									hydrate: true,
									props
								});
							});
						
						});