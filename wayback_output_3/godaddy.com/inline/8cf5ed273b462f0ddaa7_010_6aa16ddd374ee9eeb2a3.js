window.ux.eldorado._onDelayedJSLoadedFns.push(function delayedMounts(err) {
    if (err) return;
    ReactDOM.render(
      React.createElement(SalesHeader.Header, ux.eldorado.data.props),
      document.getElementById('header-d8449171e86a37ec92e33bc9f220330f')
    );
    ReactDOM.render(
      React.createElement(SalesHeader.Footer, ux.eldorado.data.props),
      document.getElementById('footer-d8449171e86a37ec92e33bc9f220330f')
    );
  });