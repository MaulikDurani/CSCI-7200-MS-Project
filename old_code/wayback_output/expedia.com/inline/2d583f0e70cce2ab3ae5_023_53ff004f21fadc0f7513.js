$LAB.queueWait(function(){
                    function closeRewardsBanner() {
                        document.cookie = "closerewardsbanner=1; path=/";
                    }

                    $(document).on('click', '#join-rewards-close-btn', closeRewardsBanner);
                }
        );