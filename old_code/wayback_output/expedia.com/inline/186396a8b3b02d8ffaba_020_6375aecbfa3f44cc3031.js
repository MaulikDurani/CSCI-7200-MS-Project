define("adtoolkit-user-info", ['gc/pageModel', 'storefrontPageModel'], function(pageModel, storefrontPageModel) {
                    var userinfo = {};
                    if (window.user.hasOwnProperty("expUserId")) {
                        userinfo.memberId = window.user.expUserId;
                    }
                    if (window.hasOwnProperty("guid")) {
                        userinfo.userId = window.guid;
                    }
                    if (storefrontPageModel.hasOwnProperty("userInteraction")
                            && storefrontPageModel.userInteraction.hasOwnProperty("context")
                            && storefrontPageModel.userInteraction.context.hasOwnProperty("clientInfo")
                            && storefrontPageModel.userInteraction.context.clientInfo.hasOwnProperty("requestMadeByBot")) {
                        userinfo.isBot = "" + storefrontPageModel.userInteraction.context.clientInfo.requestMadeByBot;
                    }
                    return userinfo;
                });