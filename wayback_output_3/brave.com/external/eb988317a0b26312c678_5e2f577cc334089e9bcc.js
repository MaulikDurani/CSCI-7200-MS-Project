"use strict";document.addEventListener("DOMContentLoaded",function(){// Disable interstitial in IE
if(isIE())return;if(document.querySelector("html").classList.contains("is-desktop")){var interstitial=document.getElementById("interstitial");var closeButton=document.querySelector("#interstitial .close");var downloadButtons=document.querySelectorAll(".download");// Toggle 'open' class on interstitial to show or hide it
downloadButtons.forEach(function(el){el.addEventListener("click",function(event){interstitial.setAttribute("open","")})});// Reset interstitial to original state on close
closeButton.addEventListener("click",function(){interstitial.removeAttribute("open")})}});
