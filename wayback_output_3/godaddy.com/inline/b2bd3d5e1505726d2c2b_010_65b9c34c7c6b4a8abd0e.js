window.ux.eldorado._onDelayedJSLoadedFns.push(function delayedMounts(err) {
    if (err) return;
    ReactDOM.render(
      React.createElement(SalesHeader.Header, ux.eldorado.data.props),
      document.getElementById('header-b810c9f59463a802efa918a2ac9729f6')
    );
    ReactDOM.render(
      React.createElement(SalesHeader.Footer, ux.eldorado.data.props),
      document.getElementById('footer-b810c9f59463a802efa918a2ac9729f6')
    );
  });