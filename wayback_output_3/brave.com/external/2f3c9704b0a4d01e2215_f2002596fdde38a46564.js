"use strict";document.addEventListener("DOMContentLoaded",function(){var tabGroups=document.querySelectorAll("[data-tab-group]");tabGroups.forEach(function(group){var buttons=group.querySelectorAll("[data-tab-button]");var fallbackHeadings=group.querySelectorAll("[data-tab-fallback-heading]");var sections=group.querySelectorAll("[data-tab-section]");// Hide the fallback titles
fallbackHeadings.forEach(function(heading){return hide(heading)});// hide all but first section
sections.forEach(function(section,index){if(index===0){show(section)}else{hide(section)}});// Bind click event to the whole group
group.addEventListener("click",function(ev){var el=ev.target.closest("[data-tab-button]");if(el){var sectionId=el.getAttribute("for");var selectedSection=group.querySelector("#"+sectionId);// update selected section button
buttons.forEach(function(button){return button.removeAttribute("data-tab-button-selected")});el.setAttribute("data-tab-button-selected","");// show selected section
sections.forEach(function(section){return hide(section)});show(selectedSection);ev.preventDefault()}})});// utility functions
function hide(el){if(!el.hasAttribute("data-no-hidden")){el.style.display="none"}else{el.removeAttribute("open")}}function show(el){if(!el.hasAttribute("data-no-hidden")){var displayStyle=el.getAttribute("data-display-style")||"";// Default to empty string if not specified
el.style.display=displayStyle}else{el.setAttribute("open","")}}});
