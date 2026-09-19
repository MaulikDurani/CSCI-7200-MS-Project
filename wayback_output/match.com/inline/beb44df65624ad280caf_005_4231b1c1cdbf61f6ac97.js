$jq(document).ready(function () {
            try {
                MatchCore.CPX.Environment("Production");
                MatchCore.CPX.CurrentUser.MachineId("1dc2638f-eea9-47fa-a5ca-8e9d4828cba1");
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
			MatchCore.CPX.Mauth("MAuth3~72099a63-8b30-4088-85dc-95eaca840d38~d33c0495-e396-48e3-ad07-8e9a57c730ed~gu_z9xt8WKDPUV36d2cqD1PToMn_9xbb0");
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