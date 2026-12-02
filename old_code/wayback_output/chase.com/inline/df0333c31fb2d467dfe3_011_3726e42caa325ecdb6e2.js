var href = this.location.href,
  
      headerHtml = $("#headerHtml").html(),
      
      params;
  
  if((href.indexOf("hybrid=true") === -1)) {     
    $("header").append(headerHtml);
  } else {           
      $("header").remove();      
      $(".side-menu").remove();  
  }