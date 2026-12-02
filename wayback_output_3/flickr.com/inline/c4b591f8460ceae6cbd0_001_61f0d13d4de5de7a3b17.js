window.DARLA_CONFIG = {
			/* event configuration */
			events:
			{
				"AGOF":
				{
					name: "AGOF",
					ps: "RS"
				}
			},
	
			/* render and page-lifecycle configuration */
			positions: {
				"RS": {
					id: "RS",
					dest: "tgtRS",
					hcpx: 1,
					wcpx: 1,
					h: 1,
					w: 1,
					supports: false
				},
				"LREC": {
					dest: "tgtLREC",
					clean: "boxLREC",
					w: 300,
					h: 250
				}
			}
	    };