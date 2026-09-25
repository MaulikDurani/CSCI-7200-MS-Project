var _perfStartTime = new Date().getTime();
          var _bcq = _bcq || [];
          var bcqData = window._Dyn.create("#tb-djs-bcqoptions");

          var options = bcqData.get("options");
          options.start_time = _perfStartTime;
          options.autorun = bcqData.get("autorun");
          _bcq.push(['_setOptions', options]);
          var _exp = bcqData.get("exp");