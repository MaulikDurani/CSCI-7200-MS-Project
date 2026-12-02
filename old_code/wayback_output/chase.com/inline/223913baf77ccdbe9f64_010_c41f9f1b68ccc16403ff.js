var href = this.location.href,
  
      headerHtml = $("#headerHtml").html(),
      
      params;
  
  if((!$("header").hasClass("protected"))||(href.indexOf("hybrid=true") === -1)) {     
    $("header").append(headerHtml);
  } else {           
      $("header").remove();      
      $(".side-menu").remove();  
  }