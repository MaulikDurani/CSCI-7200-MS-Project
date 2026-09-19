$jq(document).ready(function () {
            try {
                MatchCore.CPX.Environment("Production");
                MatchCore.CPX.CurrentUser.MachineId("b58b37c8-0ee5-441c-a029-bd61fe5dbdab");
            } catch(e){ }
			MatchCore.CPX.TrackingID(0);
			MatchCore.CPX.BannerID(0);
			MatchCore.CPX.CpServer("https://securecp.match.com/");
			MatchCore.CPX.CpResourceRoot("");
            var PageId = "cpx/en-us/match/IndexPage_2173_200/";
		    var slash1 = /^\/\s+/, slash2 = /\/$/;
		    PageId = PageId.replace(slash1, "").replace(slash2,"");
		    MatchCore.CPX.PageID(PageId);
		    MatchCore.CPX.PageVersion("200");
			MatchCore.CPX.Mauth("MAuth3~72099a63-8b30-4088-85dc-95eaca840d38~2af3f1a8-c4e6-44b8-a912-69cb9b1e10bc~RL1zh4G3tZRv0HqQIjxijS5xbYnX0czd0");
			MatchCore.CPX.CurrentUser.RegisteredDomain(false);
			MatchCore.CPX.CurrentUser.Handle("");
			MatchCore.CPX.CurrentUser.Registered(false);
			MatchCore.CPX.CurrentUser.Subscribed(false);
			MatchCore.CPX.CurrentUser.LoggedIn(false);
			MatchCore.CPX.CurrentUser.EmailAddress("");
			MatchCore.CPX.CurrentUser.Token("");
			MatchCore.CPX.CurrentUser.ready();
			
			var showMessages = false;
			var serverMessages = [];
			if (showMessages) {
				$jq(document).ready(function() {
					MatchCore.CPX.Messaging.show(serverMessages);
				});
			}
            MatchCore.CPX.ready();
		});