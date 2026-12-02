/* Start - Adding FPTI scroll tracking to the page */
// eslint-disable-next-line one-var
let done25,
done50,
done75;
try {
  var userType = 'NONE' === 'NONE' ? '-uncookied' : "-cookied-".concat('NONE'.toLowerCase());
  var windowHeight = window.innerHeight;
  var bodyHeight = document.body.clientHeight;
  var linkQueue = [];
  
  function fireClick(link) {
    if (!linkQueue.filter(function (v) {
      return v === link;
    }).length) {
      linkQueue.push(link);
    } // eslint-disable-next-line no-undef
  
  
    fpti.link = linkQueue.pop() + userType;
    PAYPAL.analytics.instance.recordClick();
  }
  
  $('#transactionDtls').on('change', function () {
    var selectedText = $('#transactionDtls option:selected').html();
    fireClick(selectedText);
  });
  $(document).on('scroll', function () {
    // eslint-disable-next-line default-case
    switch (true) {
      case !done25 && window.pageYOffset + windowHeight >= bodyHeight * 0.25:
        {
          done25 = true;
          fireClick('scroll25');
          break;
        }
  
      case !done50 && window.pageYOffset + windowHeight >= bodyHeight * 0.50:
        {
          done50 = true;
          fireClick('scroll50');
          break;
        }
  
      case !done75 && window.pageYOffset + windowHeight >= bodyHeight * 0.75:
        {
          done75 = true;
          fireClick('scroll75');
          break;
        }
  
      case window.pageYOffset + windowHeight >= bodyHeight:
        {
          $(document).off('scroll');
          fireClick('scroll100');
          break;
        }
    }
  });
} catch(e) {

}
/* End - Adding FPTI scroll tracking to the page */