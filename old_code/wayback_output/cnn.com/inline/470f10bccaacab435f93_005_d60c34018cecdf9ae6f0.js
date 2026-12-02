if (!window.WM.UserConsent.inUserConsentState(["data-share","data-store","content-person-prof","content-person","measure-ads","measure-content","product-develop"], { name: 'Optimizely' })) {
                window.optimizely = window.optimizely || [];
                window.optimizely.push({ type: 'disable' });
            }