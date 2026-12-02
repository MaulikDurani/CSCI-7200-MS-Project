var LeagueHubBuilder=function(a){function b(a){var d,b=a.split("&"),c={},e=b.length;for(d=0;e>d;d++){var f=decodeURIComponent(b[d]).split("="),g=f[0],h=f[1];c[g]=h}return delete c.preview,c}function c(a){if(a.redirectUrl){var b=a.redirectUrl;b+="?";var c=[];for(var d in a){if("redirectUrl"===d)continue;c.push(d+"="+encodeURIComponent(a[d]))}return b+=c.join("&")}}return this.params=b(a),this.uri=c(this.params),this};
        var LHB = new LeagueHubBuilder( window.location.search.replace(/^\?/, '') );
        (function() {
            var leagueHubCopyNodes = $('[data-lh]');
            var i, len = leagueHubCopyNodes.length;
            for (i = 0; i < len; i++) {
                var element = leagueHubCopyNodes[i];
                var lhData = $(element).data('lh');
                $(element).text(LHB.params[lhData]);
            }
        })();