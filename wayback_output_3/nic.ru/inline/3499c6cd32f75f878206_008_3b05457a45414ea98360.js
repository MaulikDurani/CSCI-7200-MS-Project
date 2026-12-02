/*

// winter is coming!

$.get('/ajax-api/qi/json', function(data){
  var out = '';
  var currency = ' руб.';

  String.prototype.price = function(){
    arguments[0] = arguments[0] || ' ';
    arguments[1] = arguments[1] || '';
    return ((this % 1000 == 0) ? ((this/1000 + '').replace(/(\d)(?=(\d{3})+$)/g, '$1' + arguments[0])) : this.replace(/(\d)(?=(\d{3})+$)/g, '$1' + arguments[0])) + arguments[1];
  }

  var pricify = function(val){
    var val0 = parseInt(val).toString();
    if(parseFloat(val) - Math.floor(parseFloat(val)) == 0){
      return val0.price() + '.00' + currency;
    }else{
      return val0.price() + currency;
    }
  }

  if(data.account.blockable){
    out += '<a href="/manager/payment.cgi?step=pay.medium_balance" class="b-login_box__link b-login_box__balance__good">Доступно:&nbsp;'+pricify(data.account.blockable)+'</a>';
  }
  if(data.account.deficit){
    out += '<a href="/manager/payment.cgi?step=pay.medium_balance" class="b-login_box__balance__warning">К оплате:&nbsp;'+pricify(data.account.deficit)+'</a>';
  }
  $('.b-login_box').html('<p class="b-login_box__paragraph"><span class="b-header__bold g-left b-owner-text"><a href="/manager/">'+data.login.replace('/adm','')+'</a></span></p> <span><a href="/logout/" id="exit" class="b-exit__arrow g-right">Выход&nbsp;<img src="/images/exit_arrow.png" class="b-exit__arrow__img"></a></span><span class="b-login_box__balance g-left">'+out+'</span>');
});

*/