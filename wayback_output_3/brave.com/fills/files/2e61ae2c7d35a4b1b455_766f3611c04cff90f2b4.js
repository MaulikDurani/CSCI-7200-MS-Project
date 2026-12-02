"use strict";// File#: _1_diagonal-movement
// Usage: codyhouse.co/license
/*
  Modified version of the jQuery-menu-aim plugin
  https://github.com/kamens/jQuery-menu-aim
  - Replaced jQuery with Vanilla JS
  - Minor changes
  */(function(){var menuAim=function menuAim(opts){init(opts)};window.menuAim=menuAim;function init(opts){var activeRow=null,mouseLocs=[],lastDelayLoc=null,timeoutId=null,options=extend({menu:"",menuContainer:"",rows:false,//if false, get direct children - otherwise pass nodes list 
submenuSelector:"*",submenuDirection:"right",tolerance:0,// bigger = more forgivey when entering submenu
enter:function enter(){},exit:function exit(){},activate:function activate(){},deactivate:function deactivate(){},exitMenu:function exitMenu(){}},opts),menu=options.menu;var menu=options.menu;var menuContainer=options.menuContainer;var MOUSE_LOCS_TRACKED=3,// number of past mouse locations to track
DELAY=300;// ms delay when user appears to be entering submenu
/**
     * Keep track of the last few locations of the mouse.
     */var mouseMoveFallback=function mouseMoveFallback(event){!window.requestAnimationFrame?mousemoveDocument(event):window.requestAnimationFrame(function(){mousemoveDocument(event)})};var mousemoveDocument=function mousemoveDocument(e){mouseLocs.push({x:e.pageX,y:e.pageY});if(mouseLocs.length>MOUSE_LOCS_TRACKED){mouseLocs.shift()}};/**
     * Cancel possible row activations when leaving the menu entirely
     */var mouseleaveMenu=function mouseleaveMenu(){if(timeoutId){clearTimeout(timeoutId)}// If exitMenu is supplied and returns true, deactivate the
// currently active row on menu exit.
if(options.exitMenu(this)){if(activeRow){options.deactivate(activeRow)}activeRow=null}};/**
     * Trigger a possible row activation whenever entering a new row.
     */var mouseenterRow=function mouseenterRow(){if(timeoutId){// Cancel any previous activation delays
clearTimeout(timeoutId)}options.enter(this);possiblyActivate(this)},mouseleaveRow=function mouseleaveRow(){options.exit(this)};/*
     * Immediately activate a row if the user clicks on it.
     */var clickRow=function clickRow(){activate(this)};/**
     * Activate a menu row.
     */var activate=function activate(row){if(row==activeRow){return}if(activeRow){options.deactivate(activeRow)}options.activate(row);activeRow=row};/**
     * Possibly activate a menu row. If mouse movement indicates that we
     * shouldn't activate yet because user may be trying to enter
     * a submenu's content, then delay and check again later.
     */var possiblyActivate=function possiblyActivate(row){var delay=activationDelay();if(delay){timeoutId=setTimeout(function(){possiblyActivate(row)},delay)}else{activate(row)}};/**
     * Return the amount of time that should be used as a delay before the
     * currently hovered row is activated.
     *
     * Returns 0 if the activation should happen immediately. Otherwise,
     * returns the number of milliseconds that should be delayed before
     * checking again to see if the row should be activated.
     */var activationDelay=function activationDelay(){if(!activeRow||!is(activeRow,options.submenuSelector)){// If there is no other submenu row already active, then
// go ahead and activate immediately.
return 0}function getOffset(element){var rect=element.getBoundingClientRect();return{top:rect.top+window.pageYOffset,left:rect.left+window.pageXOffset}};var offset=getOffset(menuContainer),upperLeft={x:0,y:offset.top-options.tolerance},upperRight={x:menuContainer.offsetWidth,y:upperLeft.y},lowerLeft={x:0,y:offset.top+menuContainer.offsetHeight+options.tolerance},lowerRight={x:menuContainer.offsetWidth,y:lowerLeft.y},loc=mouseLocs[mouseLocs.length-1],prevLoc=mouseLocs[0];if(!loc){return 0}if(!prevLoc){prevLoc=loc}if(prevLoc.x<offset.left||prevLoc.x>lowerRight.x||prevLoc.y<offset.top||prevLoc.y>lowerRight.y){// If the previous mouse location was outside of the entire
// menu's bounds, immediately activate.
return 0}if(lastDelayLoc&&loc.x==lastDelayLoc.x&&loc.y==lastDelayLoc.y){// If the mouse hasn't moved since the last time we checked
// for activation status, immediately activate.
return 0}// Detect if the user is moving towards the currently activated
// submenu.
//
// If the mouse is heading relatively clearly towards
// the submenu's content, we should wait and give the user more
// time before activating a new row. If the mouse is heading
// elsewhere, we can immediately activate a new row.
//
// We detect this by calculating the slope formed between the
// current mouse location and the upper/lower right points of
// the menu. We do the same for the previous mouse location.
// If the current mouse location's slopes are
// increasing/decreasing appropriately compared to the
// previous's, we know the user is moving toward the submenu.
//
// Note that since the y-axis increases as the cursor moves
// down the screen, we are looking for the slope between the
// cursor and the upper right corner to decrease over time, not
// increase (somewhat counterintuitively).
function slope(a,b){return(b.y-a.y)/(b.x-a.x)};var decreasingCorner=upperRight,increasingCorner=lowerRight;// Our expectations for decreasing or increasing slope values
// depends on which direction the submenu opens relative to the
// main menu. By default, if the menu opens on the right, we
// expect the slope between the cursor and the upper right
// corner to decrease over time, as explained above. If the
// submenu opens in a different direction, we change our slope
// expectations.
if(options.submenuDirection=="left"){decreasingCorner=lowerLeft;increasingCorner=upperLeft}else if(options.submenuDirection=="below"){decreasingCorner=lowerRight;increasingCorner=lowerLeft}else if(options.submenuDirection=="above"){decreasingCorner=upperLeft;increasingCorner=upperRight}var decreasingSlope=slope(loc,decreasingCorner),increasingSlope=slope(loc,increasingCorner),prevDecreasingSlope=slope(prevLoc,decreasingCorner),prevIncreasingSlope=slope(prevLoc,increasingCorner);if(decreasingSlope<prevDecreasingSlope&&increasingSlope>prevIncreasingSlope){// Mouse is moving from previous location towards the
// currently activated submenu. Delay before activating a
// new menu row, because user may be moving into submenu.
lastDelayLoc=loc;return DELAY}lastDelayLoc=null;return 0};var reset=function reset(triggerDeactivate){if(timeoutId){clearTimeout(timeoutId)}if(activeRow&&triggerDeactivate){options.deactivate(activeRow)}activeRow=null};function is(elem,selector){if(selector.nodeType){return elem===selector}var qa=typeof selector==="string"?document.querySelectorAll(selector):selector,length=qa.length,returnArr=[];while(length--){if(qa[length]===elem){return true}}return false};function extend(){// Variables
var extended={};var deep=false;var i=0;var length=arguments.length;if(Object.prototype.toString.call(arguments[0])==="[object Boolean]"){// Check if a deep merge
deep=arguments[0];i++}var merge=function merge(obj){// Merge the object into the extended object
for(var prop in obj){if(Object.prototype.hasOwnProperty.call(obj,prop)){// If deep merge and property is an object, merge properties
if(deep&&Object.prototype.toString.call(obj[prop])==="[object Object]"){extended[prop]=extend(true,extended[prop],obj[prop])}else{extended[prop]=obj[prop]}}}};for(;i<length;i++){// Loop through each object and conduct a merge
var obj=arguments[i];merge(obj)}return extended};var destroyInstance=function destroyInstance(){menu.removeEventListener("mouseleave",mouseleaveMenu);document.removeEventListener("mousemove",mouseMoveFallback);if(rows.length>0){for(var i=0;i<rows.length;i++){rows[i].removeEventListener("mouseenter",mouseenterRow);rows[i].removeEventListener("mouseleave",mouseleaveRow);rows[i].removeEventListener("click",clickRow)}}};/**
     * Hook up initial menu events
     */menu.addEventListener("mouseleave",mouseleaveMenu);var rows=options.rows?options.rows:menu.children;if(rows.length>0){for(var i=0;i<rows.length;i++){(function(i){rows[i].addEventListener("mouseenter",mouseenterRow);rows[i].addEventListener("mouseleave",mouseleaveRow);rows[i].addEventListener("click",clickRow)})(i)}}document.addEventListener("mousemove",mouseMoveFallback);/* Reset/destroy menu */menu.addEventListener("reset",function(event){reset(event.detail)});menu.addEventListener("destroy",destroyInstance)};})();
