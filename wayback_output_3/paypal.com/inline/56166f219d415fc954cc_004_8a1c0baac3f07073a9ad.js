/* Start - Adding FPTI scroll tracking to the page */
// eslint-disable-next-line one-var
let done25,
done50,
done75;
if('NONE' === 'CONSUMER') {
    let cookiedelem = document.getElementById('header-buttons').childNodes[1];
    cookiedelem.style.opacity = 0;
function showText(value, delay, type) {
    let elem = '';
    if (type === 'class') {
      // eslint-disable-next-line prefer-destructuring
      elem = document.getElementsByClassName(value)[0];
    } else {
      elem = document.getElementById(value).childNodes[1];
    }
    setTimeout(function(){
      elem.style.opacity = 1;
    }, delay * 700);
}
showText('line-two', 1, 'class');
showText('line-three', 2, 'class');
showText('line-four', 3, 'class');
showText('header-buttons', 4, 'id');
showText('line-five', 5, 'class');
}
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