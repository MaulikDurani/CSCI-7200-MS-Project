{
			"@context": "http://schema.org",
			"@graph": [
				{
					"@type": "WebSite",
					"name": "Flickr",
					"url": "https://www.flickr.com",
					"potentialAction": {
						"@type": "SearchAction",
						"target": "https://www.flickr.com/search?text={search_term_string}&structured=yes",
						"query-input": "required name=search_term_string"
					}
				},
				{
					"@type": "Organization",
					"url": "http://www.flickr.com",
					"logo": "https://www.flickr.com/images/opensearch-flickr-logo.png"
				},
				{
					"@type": "Person",
					"name": "Flickr",
					"url": "https://www.flickr.com",
					"sameAs": [
						"https://www.facebook.com/flickr",
						"https://instagram.com/flickr",
						"https://flickr.tumblr.com",
						"https://twitter.com/flickr",
						"https://www.youtube.com/user/smugmug",
						"https://www.pinterest.com/flickr"
					]
				}
			]
		}