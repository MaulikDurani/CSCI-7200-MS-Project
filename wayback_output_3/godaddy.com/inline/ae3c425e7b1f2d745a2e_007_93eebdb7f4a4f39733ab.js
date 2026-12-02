window.ux.eldorado._onDelayedJSLoadedFns.push(function delayedMounts(err) {
    if (err) return;
    ReactDOM.render(
      React.createElement(SalesHeader.Header, ux.eldorado.data.props),
      document.getElementById('header-a65bf3a1e72c7f4c691202445bf765f2')
    );
    ReactDOM.render(
      React.createElement(SalesHeader.Footer, ux.eldorado.data.props),
      document.getElementById('footer-a65bf3a1e72c7f4c691202445bf765f2')
    );
  });