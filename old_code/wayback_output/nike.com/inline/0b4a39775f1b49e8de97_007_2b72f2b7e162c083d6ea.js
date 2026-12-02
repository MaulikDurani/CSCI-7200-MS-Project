if (!(() =>
          document.cookie.includes('audience_segmentation_performed'))([])) {
  (fragmentPath => {
  const error = new Error(
    // eslint-disable-next-line prefer-template
    'ESI fragment ' + fragmentPath + ' requested, but not found in client',
  );
  // eslint-disable-next-line no-undef
  if (window.newrelic) {
    console.warn(error);
    // eslint-disable-next-line no-undef
    newrelic.noticeError(error, {
      type: 'ESI_LOAD_ERROR',
      fragment: fragmentPath,
    });
  } else {
    throw error; // let another monitoring system catch the error.
  }
})('https://www.nike.com/fragments/audience')
} else {
  (fragmentPath => {
  // eslint-disable-next-line no-undef
  if (window.newrelic) {
    // eslint-disable-next-line no-undef
    newrelic.addPageAction('ESI_LOAD', { fragment: fragmentPath });
  }
})('https://www.nike.com/fragments/audience')
}