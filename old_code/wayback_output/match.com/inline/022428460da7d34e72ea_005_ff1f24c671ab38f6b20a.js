$jq(document).ready(function () {
            try {
                MatchCore.CPX.Environment("Production");
                MatchCore.CPX.CurrentUser.MachineId("9e724445-5a21-456d-a8b0-014800533b19");
            } catch(e){ }
			MatchCore.CPX.TrackingID(0);
			MatchCore.CPX.BannerID(0);
			MatchCore.CPX.CpServer("https://securecp.match.com/");
			MatchCore.CPX.CpResourceRoot("");
            var PageId = "cpx/en-us/match/IndexPage_3617_200/";
		    var slash1 = /^\/\s+/, slash2 = /\/$/;
		    PageId = PageId.replace(slash1, "").replace(slash2,"");
		    MatchCore.CPX.PageID(PageId);
		    MatchCore.CPX.PageVersion("200");
			MatchCore.CPX.Mauth("MAuth3~72099a63-8b30-4088-85dc-95eaca840d38~27190e82-5ed3-4cd0-baa0-41a13ba93342~lZLcfhDbLeEKSvDfL533fII40N5_LIZz0");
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