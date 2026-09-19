define("adtoolkit-user-info", ['gc/pageModel', 'storefrontPageModel'], function(pageModel, storefrontPageModel) {
                    var userinfo = {}, user = pageModel.user || {};
                    if (user.hasOwnProperty("expUserId")) {
                        userinfo.memberId = user.expUserId;
                    }
                    if (storefrontPageModel.hasOwnProperty("guid")) {
                        userinfo.userId = storefrontPageModel.guid;
                    }
                    if (storefrontPageModel.hasOwnProperty("userInteraction")
                            && storefrontPageModel.userInteraction.hasOwnProperty("context")
                            && storefrontPageModel.userInteraction.context.hasOwnProperty("clientInfo")
                            && storefrontPageModel.userInteraction.context.clientInfo.hasOwnProperty("requestMadeByBot")) {
                        userinfo.isBot = "" + storefrontPageModel.userInteraction.context.clientInfo.requestMadeByBot;
                    }
                    return userinfo;
                });