var cpTenantDomain = "forter"; // replace with your subdomain
			var cpRouterName = "Demo_Inbound_Router"; // replace with the router's name
			window.addEventListener("message", function (event) {
				if (event.data.type === "hsFormCallback" && event.data.eventName === "onFormSubmit") {
					var lead = {};
					for (var key in event.data.data) {
						if (Array.isArray(event.data.data[key].value)) event.data.data[key].value = event.data.data[key].value.toString();
						lead[event.data.data[key].name] = event.data.data[key].value;
					}
					if (Object.keys(lead).length <= 1) {
						lead = event.data.data;
					}
					ChiliPiper.submit(cpTenantDomain, cpRouterName, {
						map: true,
						lead: lead
					});
				}
			});