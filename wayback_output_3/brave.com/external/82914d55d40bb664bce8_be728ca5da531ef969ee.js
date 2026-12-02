"use strict";window.addEventListener("DOMContentLoaded",function navigation(){var headerEl=document.querySelector(".site-header");var siteMain=document.querySelector(".site-main");var headerHeight=headerEl.offsetHeight;function toggleDark(){var contentPosition=Math.abs(siteMain.getBoundingClientRect().top);if(contentPosition>headerHeight/3){headerEl.classList.add("site-header--dark")}else{headerEl.classList.remove("site-header--dark")}}toggleDark();// Sets to dark if already scrolled down
document.addEventListener("scroll",_.throttle(toggleDark,200,{"leading":true}));var subNavLinksButtons=document.querySelectorAll(".second > a");// mobile submenu
var navLinksButtons=document.querySelectorAll(".top-item");// top links button
var navTitleBlock=document.querySelector(".site-nav > ul");// main top nav
var goBackButtons=document.querySelectorAll(".go-back");// go back link (mobile)
var secondTrigger=document.querySelectorAll(".second");// sidebar items with submenu
var menuContainer=document.querySelector(".first > div");// menu container
var navOverlay=document.querySelector(".nav-overlay");// dark overlay
var navToggle=document.querySelector(".mobile-menu-toggle");// nav toggle (mobile)
var navTitles=document.querySelectorAll(".first");// top links groups
var mainNav=document.querySelector(".site-nav");// nav
var menus=document.querySelectorAll(".submenu");// submenu list
var close=document.querySelector(".close");// mobile close button
var rows=document.querySelectorAll(".first > ul");//all submenus
var body=document.querySelector("body");// used for overlay
var openTimeout="";var closeTimeout="";forEach(menus,function(menu){// adds diagonal movement to menus
new menuAim({menu:menu,menuContainer:menuContainer,activate:activateSubmenu,deactivate:deactivateSubmenu})});function activateSubmenu(row){// Desktop - open drawer
if(row.closest("li").classList.contains("second")){row.closest("li").classList.add("open-helper")}}function deactivateSubmenu(row){// Desktop - close drawer
closeDrawers()}forEach(navLinksButtons,function(navLink,i){// Desktop - when hover any menu link, close all drawers
navLink.addEventListener("mouseover",function(){if(!mainNav.classList.contains("active")){navLink.focus();closeDrawers()}})});navTitleBlock.addEventListener("mouseenter",function(){// Desktop - open nav
clearTimeout(closeTimeout);if(!mainNav.classList.contains("active")){showOverlay();openTimeout=setTimeout(function(){mainNav.classList.add("opened")},300)}},false);mainNav.addEventListener("mouseleave",function(){// Desktop - close nav
clearTimeout(openTimeout);if(!mainNav.classList.contains("active")){hideOverlay();closeDrawers();mainNav.classList.remove("opened");forEach(secondTrigger,function(secondItem,i){secondItem.closest("div").classList.remove("opened")});forEach(navLinksButtons,function(navLink){navLink.blur()})}},false);forEach(goBackButtons,function(goBack,i){// Mobile - back to main nav
goBack.addEventListener("click",function(event){goBackFunction(event)});goBack.addEventListener("keydown",function(event){if(event.keyCode===13){event.preventDefault();goBackFunction(event)}})});navToggle.addEventListener("click",function(){// Mobile - open nav
mainNav.classList.add("mobile-opened");showOverlay();body.classList.add("fixed","right-0","left-0");setTimeout(function(){mainNav.classList.add("active");forEach(navLinksButtons,function(button,i){// open submenu
button.addEventListener("click",function(event){if(mainNav.classList.contains("active")){event.preventDefault();button.closest(".first").classList.add("active")}})});forEach(subNavLinksButtons,function(button,i){// open drawers on mobile
button.addEventListener("click",function(event){event.preventDefault();button.closest(".second").classList.add("active");var parent=button.closest(".first [data-nav-control='content']");parent.classList.remove("overflow-y-auto");parent.classList.add("overflow-y-hidden");parent.scrollTop=0})})},300);mainNav.classList.add("mobile-opened")});close.addEventListener("click",function(){// Mobile - close mobile when X is clicked
closeNav()});document.body.addEventListener("click",function(e){// Mobile - Close mobile nav if interacting with elements other than toggle
if(mainNav.classList.contains("active")&&e.target==navOverlay){closeNav()}});window.addEventListener("resize",function(e){// All - close nav on change width
if(mainNav.classList.contains("mobile-opened")||mainNav.classList.contains("opened")){closeNav()}});function showOverlay(){body.classList.add("overflow-hidden");navOverlay.classList.remove("hidden");openTimeout=setTimeout(function(){navOverlay.classList.add("opacity-50");navOverlay.classList.remove("opacity-0")},10)}function hideOverlay(){navOverlay.classList.add("opacity-0");navOverlay.classList.remove("opacity-50");closeTimeout=setTimeout(function(){navOverlay.classList.add("hidden");body.classList.remove("overflow-hidden")},300)}function goBackFunction(event){var group=event.target.closest("*[data-nav-control=\"group\"] ");group.classList.remove("active");if(group.classList.contains("second")){// restore submenu scroll
group.closest("*[data-nav-control=\"content\"]").classList.remove("overflow-y-hidden").add("overflow-y-auto")}}function closeDrawers(){forEach(secondTrigger,function(secondItem,i){secondItem.classList.remove("active","open-helper")})}function closeNav(){clearTimeout(openTimeout);mainNav.classList.remove("opened","active","mobile-opened");hideOverlay();body.classList.remove("fixed","fixed-0","left-0");closeDrawers();forEach(navTitles,function(navLink,i){// reset menu
navLink.classList.remove("active")})}});
