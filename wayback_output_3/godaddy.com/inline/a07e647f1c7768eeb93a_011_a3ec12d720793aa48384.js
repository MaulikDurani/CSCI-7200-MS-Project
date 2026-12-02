window.ux.eldorado._onDelayedJSLoadedFns.push(function delayedMounts(err) {
    if (err) return;
    ReactDOM.render(
      React.createElement(SalesHeader.Header, ux.eldorado.data.props),
      document.getElementById('header-ab1e411295e1813e1efa40781866a538')
    );
    ReactDOM.render(
      React.createElement(SalesHeader.Footer, ux.eldorado.data.props),
      document.getElementById('footer-ab1e411295e1813e1efa40781866a538')
    );
  });