function getUrlVars() {
        var vars = {};
        var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
          vars[key] = value;
        });

        return vars;
      };
      var em1 =  getUrlVars()["em1"];
      var cn1 =  getUrlVars()["cn1"];
      (function(d,w,t,u,o,s,v) {
        w[o] = w[o] || function() {
          (w[o].q = w[o].q || []).push(arguments)
        };
        s = d.createElement("script");
        s.async = 1;
        s.src = u;
        v = d.getElementsByTagName(t)[0];
        v.parentNode.insertBefore(s, v);
      })(document,window,"script","//image.sendsay.ru/js/target/tracking.js","sndsy");

      sndsy("init", { fid: "nic", v: "1.0" });
      sndsy("send", {"dk":[[
        "2IZCZPD6PKMSLSKJNRN6GVNIJGCRWP2SJJSXMWQKIETBPHZLC3JGPGIICK6OZDPROBD5KQZM7UEY2U",
        "set",
        cn1
      ]],"email":em1});