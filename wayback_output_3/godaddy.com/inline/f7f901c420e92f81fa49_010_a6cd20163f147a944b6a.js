window.ux.eldorado._onDelayedJSLoadedFns.push(function delayedMounts(err) {
    if (err) return;
    ReactDOM.render(
      React.createElement(SalesHeader.Header, ux.eldorado.data.props),
      document.getElementById('header-1b9504778eb209a449114a9bcb132c47')
    );
    ReactDOM.render(
      React.createElement(SalesHeader.Footer, ux.eldorado.data.props),
      document.getElementById('footer-1b9504778eb209a449114a9bcb132c47')
    );
  });