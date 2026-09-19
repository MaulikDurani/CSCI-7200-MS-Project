var browseLinks = (function() {
    var _self = {
        defaultLinkType: 'seo',
        excludedKeys: ['category', 'root', 'dma', 'dma_id'],
        sortKeys: false,
        sortKeysArr: ['category', 'root', 'dma', 'dma_id', 'area', 'rdc_select', 'rds_smonth', 'rdc_sday', 'rdc_syear', 'rdc_emonth', 'rdc_eday', 'rcd_eyear', 'telval', 'type']
    };
    _self.genres = {
        "10001" : {
            "root_name" : "Music",
            "cat_10001" : "All Music",
            "Music" : 10001,
            "All Music" : 10001,
                "Alternative Rock" : 60,
                "cat_60" : "Alternative Rock",            
                "Cabaret" : 764,
                "cat_764" : "Cabaret",            
                "Classical" : 203,
                "cat_203" : "Classical",            
                "Comedy" : 51,
                "cat_51" : "Comedy",            
                "Country and Folk" : 2,
                "cat_2" : "Country and Folk",            
                "Dance/Electronic" : 201,
                "cat_201" : "Dance/Electronic",            
                "Festivals" : 766,
                "cat_766" : "Festivals",            
                "Hard Rock/Metal" : 200,
                "cat_200" : "Hard Rock/Metal",            
                "Jazz and Blues" : 4,
                "cat_4" : "Jazz and Blues",            
                "Latin" : 40,
                "cat_40" : "Latin",            
                "Miscellaneous" : 107,
                "cat_107" : "Miscellaneous",            
                "New Age and Spiritual" : 50,
                "cat_50" : "New Age and Spiritual",            
                "R&B/Urban Soul" : 202,
                "cat_202" : "R&B/Urban Soul",            
                "Rap and Hip-Hop" : 3,
                "cat_3" : "Rap and Hip-Hop",            
                "Rock and Pop" : 1,
                "cat_1" : "Rock and Pop",            
                "World Music" : 5,
                "cat_5" : "World Music",            
                "More Concerts" : 52,
                "cat_52" : "More Concerts"            
        },    
        "10004" : {
            "root_name" : "Sports",
            "cat_10004" : "All Sports",
            "Sports" : 10004,
            "All Sports" : 10004,
                "Baseball" : 10,
                "cat_10" : "Baseball",            
                "Basketball" : 7,
                "cat_7" : "Basketball",            
                "Boxing" : 33,
                "cat_33" : "Boxing",            
                "Bull Riding" : 61,
                "cat_61" : "Bull Riding",            
                "Competitions" : 206,
                "cat_206" : "Competitions",            
                "Curling" : 34,
                "cat_34" : "Curling",            
                "Field Sports" : 205,
                "cat_205" : "Field Sports",            
                "Football" : 8,
                "cat_8" : "Football",            
                "Golf" : 30,
                "cat_30" : "Golf",            
                "Handball" : 765,
                "cat_765" : "Handball",            
                "Hockey" : 9,
                "cat_9" : "Hockey",            
                "Lacrosse" : 35,
                "cat_35" : "Lacrosse",            
                "Mixed Martial Arts" : 830,
                "cat_830" : "Mixed Martial Arts",            
                "Motorsports" : 25,
                "cat_25" : "Motorsports",            
                "Rodeo" : 28,
                "cat_28" : "Rodeo",            
                "Skating" : 36,
                "cat_36" : "Skating",            
                "Soccer" : 11,
                "cat_11" : "Soccer",            
                "Sports Packages" : 267,
                "cat_267" : "Sports Packages",            
                "Tennis" : 31,
                "cat_31" : "Tennis",            
                "Volleyball" : 204,
                "cat_204" : "Volleyball",            
                "Wrestling" : 27,
                "cat_27" : "Wrestling",            
                "More Sports" : 102,
                "cat_102" : "More Sports"            
        },    
        "10002" : {
            "root_name" : "Arts & Theater",
            "cat_10002" : "All Arts & Theater",
            "Arts & Theater" : 10002,
            "All Arts & Theater" : 10002,
                "Broadway" : 16,
                "cat_16" : "Broadway",            
                "Off-Broadway" : 17,
                "cat_17" : "Off-Broadway",            
                "Ballet and Dance" : 12,
                "cat_12" : "Ballet and Dance",            
                "Classical" : 203,
                "cat_203" : "Classical",            
                "Comedy" : 51,
                "cat_51" : "Comedy",            
                "Film Festivals" : 645,
                "cat_645" : "Film Festivals",            
                "Museums and Exhibits" : 14,
                "cat_14" : "Museums and Exhibits",            
                "Musicals" : 207,
                "cat_207" : "Musicals",            
                "Opera" : 13,
                "cat_13" : "Opera",            
                "Plays" : 32,
                "cat_32" : "Plays",            
                "More Arts and Theater" : 53,
                "cat_53" : "More Arts and Theater"            
        },    
        "10003" : {
            "root_name" : "Family",
            "cat_10003" : "All Family",
            "Family" : 10003,
            "All Family" : 10003,
                "Children's Music and Theater" : 23,
                "cat_23" : "Children's Music and Theater",            
                "Circus" : 29,
                "cat_29" : "Circus",            
                "Fairs and Festivals" : 54,
                "cat_54" : "Fairs and Festivals",            
                "Family Attractions" : 19,
                "cat_19" : "Family Attractions",            
                "Ice Shows" : 22,
                "cat_22" : "Ice Shows",            
                "Magic Shows" : 209,
                "cat_209" : "Magic Shows",            
                "More Family" : 55,
                "cat_55" : "More Family"            
        },    
        "10005" : {
            "root_name" : "Miscellaneous",
            "cat_10005" : "All Miscellaneous",
            "Miscellaneous" : 10005,
            "All Miscellaneous" : 10005,
                "Audio Tours" : 240,
                "cat_240" : "Audio Tours",            
                "Camping" : 211,
                "cat_211" : "Camping",            
                "Casino" : 57,
                "cat_57" : "Casino",            
                "Concession Vouchers" : 239,
                "cat_239" : "Concession Vouchers",            
                "Cruise and Sightseeing" : 106,
                "cat_106" : "Cruise and Sightseeing",            
                "Dinner Package" : 238,
                "cat_238" : "Dinner Package",            
                "Donations" : 109,
                "cat_109" : "Donations",            
                "Expo/Convention" : 105,
                "cat_105" : "Expo/Convention",            
                "Gift Certificates" : 56,
                "cat_56" : "Gift Certificates",            
                "Hotel Reservations" : 210,
                "cat_210" : "Hotel Reservations",            
                "Lecture/Seminar" : 104,
                "cat_104" : "Lecture/Seminar",            
                "Merchandise" : 108,
                "cat_108" : "Merchandise",            
                "Merchandise Vouchers" : 242,
                "cat_242" : "Merchandise Vouchers",            
                "Movies" : 59,
                "cat_59" : "Movies",            
                "Parking" : 103,
                "cat_103" : "Parking",            
                "Restaurants" : 58,
                "cat_58" : "Restaurants",            
                "More Miscellaneous" : 0,
                "cat_0" : "More Miscellaneous"            
        }    
    };

    return {
        /**
         * @param int dma
         * @return string
         * @todo redevelop
         */
        getDmaZoneName: function (dma) {
            return "N. California/N. Nevada";
        },

        /**
         * @param int root
         * @param int category
         * @return string
         */
        getCategoryIdByName: function (root, name) {
            if (typeof _self.genres[root] == 'undefined') {
                return 0;
            }

            return _self.genres[root][name] || 0;
        },

        /**
         * @param int root
         * @param int category
         * @return string
         */
        getCategoryName: function (root, category) {
            if (typeof _self.genres[root] == 'undefined') {
                return '';
            }

            return _self.genres[root]['cat_' + category] || '';
        },

        /**
         * @param int root
         * @return string
         */
        getRootName: function (root) {
            return _self.genres[root] ? _self.genres[root]['root_name'] : '';
        },

        /**
         * Return urlified string
         *
         * @param string str
         * @return string suffix
         */
        transformUrlString: function (str, suffix) {
            var result = str.toLowerCase().replace(/^\s+|\s+$/g, '').replace(/&+/g, '-and-').replace(/\W+/g, '-');

            return result.length ? result + suffix : '';
        },

        /**
         * Compose seo link
         *
         * @param object obj
         * @param string linkType
         *
         * @return string
         */
        composeUrl: function (obj, linkType) {
            var result = '/browse', query;
            
            linkType = linkType || _self.defaultLinkType;
            
            obj.root = obj.root || 0;
            obj.rootName = obj.rootName || this.getRootName(obj.root);
            
            obj.category = obj.category || (obj.categoryName ? this.getCategoryIdByName(obj.root, obj.categoryName) : obj.root);
            obj.categoryName = obj.categoryName || this.getCategoryName(obj.root, obj.category);
            
            obj.dma = obj.dma || 0;
            obj.dmaName = obj.dmaName || this.getDmaZoneName(obj.dma);

            obj.queryParams = obj.queryParams || this.getQueryParams();
            
            if (linkType == 'seo') {
                if (obj.category) {
                    result += '/' + this.transformUrlString(obj.categoryName, '-') + 'catid-' + obj.category;
                }

                if (obj.root) {
                    result += '/' + this.transformUrlString(obj.rootName, '-') + 'rid-' + obj.root;
                
                    if (obj.dma) {
                        result += '/' + this.transformUrlString(obj.dmaName, '-') + 'dma-' + obj.dma;
                    }
                }
            } else {
                if (obj.category) {
                    obj.queryParams['category'] = obj.category;
                }
                
                if (obj.root) {
                    obj.queryParams['root'] = obj.root;
                }

                if (obj.dma) {
                    obj.queryParams['dma'] = obj.dma;
                }
            }

            query = $H(this.sortParameters(this.paramFilter(obj.queryParams, obj.excludeKeys || []))).toQueryString();
            return result + (query.length ? '?' + query : '');
        },

        /**
         * Compose URL and redirect to browse page
         *
         * @param object obj
         * @param string linkType
         */
        updateLocation: function (obj, linkType) {
            document.location = this.composeUrl(obj, linkType);
            return false;
        },

        /**
         * Sort query parameters
         *
         * @param object obj
         * @param array keys
         *
         * @return object
         */
        sortParameters: function (obj, keys) {
            var resultObj = {}, i = 0, l = 0;
            keys = keys || _self.sortKeysArr;
            l = keys.length;

            if (!_self.sortKeys || !l) {
                return obj;
            }

            for (; i < l; i++) {
                if (obj.hasOwnProperty(keys[i])) {
                    resultObj[keys[i]] = obj[keys[i]];
                }
            }

            return resultObj;
        },

        /**
         * Return current location path
         * Work only with /browse page
         *
         * @return object
         */
        getPathParams: function () {
            var path = location.pathname, result = {}, tmp;

            if (!/^\/browse/.test(path)) {
                return result;
            }

            tmp = path.match(/\/[\w-]*rid-([0-9]+)/);
            if (tmp && tmp.length) {
                result['root'] = tmp[1];
            }

            tmp = path.match(/\/[\w-]*catid-([0-9]+)/);
            if (tmp && tmp.length) {
                result['category'] = tmp[1];
            }

            tmp = path.match(/\/[\w-]*dma-([0-9]+)/);
            if (tmp && tmp.length) {
                result['dma'] = tmp[1];
            }

            return result;
        },

        /**
         * Return current query parameters
         *
         * @return object
         */
        getQueryParams: function () {
            return location.search ? document.URL.toQueryParams() : {};
        },

        /**
         * Clear query parameters
         *
         * @param object obj
         * @param array excludeKeys
         *
         * @return object
         */
        paramFilter: function (obj, excludeKeys) {
            var i;

            if (!excludeKeys || !excludeKeys.length) {
                excludeKeys = _self.excludedKeys;
            }

            i = excludeKeys.length;
            while (i--) {
                if (obj.hasOwnProperty(excludeKeys[i])) {
                    delete obj[excludeKeys[i]];
                }
            }

            return obj;
        }
    };
})();

/**
 * Transform form data to query params
 *
 * @param HTMLFormElement form
 * @return null redirect
 */
function submitBrowseForm(form) {
    var formData = jQuery(form).serializeArray(), object = {queryParams: {}};

    // Something Goes Wrong
    if (!formData || !formData.length) {
        return false;
    }

    formData.each(function (i) {
        if (i.name == 'category' || i.name == 'root' || i.name == 'dma') {
            object[i.name] = i.value;
        } else {
            object['queryParams'][i.name] = i.value;
        }
    });

    return browseLinks.updateLocation(object);
}