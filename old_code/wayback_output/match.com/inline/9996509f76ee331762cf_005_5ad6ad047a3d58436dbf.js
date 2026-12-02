$jq(document).ready(function () {
            try {
                MatchCore.CPX.Environment("Production");
                MatchCore.CPX.CurrentUser.MachineId("cd53c720-40c0-446a-aea8-df98cb615414");
            } catch(e){ }
			MatchCore.CPX.TrackingID(0);
			MatchCore.CPX.BannerID(0);
			MatchCore.CPX.CpServer("https://securecp.match.com/");
			MatchCore.CPX.CpResourceRoot("");
            var PageId = "cpx/en-us/match/IndexPage_3935_200/";
		    var slash1 = /^\/\s+/, slash2 = /\/$/;
		    PageId = PageId.replace(slash1, "").replace(slash2,"");
		    MatchCore.CPX.PageID(PageId);
		    MatchCore.CPX.PageVersion("200");
			MatchCore.CPX.Mauth("MAuth3~72099a63-8b30-4088-85dc-95eaca840d38~04273c2e-54f1-4c78-b4ff-684dbf8d4e2a~dW30iRbbembz40GjJpKZYaUjmZYDt9jG0");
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