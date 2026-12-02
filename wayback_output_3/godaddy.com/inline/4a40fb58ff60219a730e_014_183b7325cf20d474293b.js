(function() {
    const onelinkGenerator =  new window.AF.OneLinkUrlGenerator(
      {
          pidKeysList: ["af_pid", "utm_source"],
          campaignKeysList: ["af_campaign", "utm_campaign"],
          pidStaticValue: "website_organic",
          campaignStaticValue: "unknown",
          gclIdParam: "af_sub1",
        oneLinkURL: "https://over.onelink.me/FVXM/"
      }
    );

      const customParameters = [["utm_medium", "utm_medium"], ["utm_content", "utm_content"]];
      customParameters.forEach(param => {
        onelinkGenerator.setCustomParameter(...param);
      });

    const url = onelinkGenerator.generateUrl();

    window.onload = function () {
      const buttons = "ee9d3db4-4f12-4a71-9e5e-614d1681de25,c3feaf1f-6edb-493e-b4e1-ca5847d7cb47,334db692-36dc-4f53-9bbe-a131a4771afa,85f4bc50-6e32-46cb-bd9b-97d5cde2980f,f87ce43d-4428-4410-ad5e-2be2b70a912b,c567d4ab-70b5-49f2-84da-d7c73f65093a,d6f7ae5c-03cf-4afd-a4a4-3957e333b9ee".split(",");
      buttons.forEach(button => {
        document.querySelector(`#id-${button}`)?.setAttribute("href", url);
      });
    }
  })();