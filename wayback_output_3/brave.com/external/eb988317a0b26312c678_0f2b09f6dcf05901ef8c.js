"use strict";(function(){// Get all elements with the class 'c-compare__range'
var rangeInputs=document.querySelectorAll(".c-compare__range");// Directly use forEach on the NodeList
rangeInputs.forEach(function(rangeInput){var grandparent=rangeInput.parentNode.parentNode;rangeInput.addEventListener("input",function(event){// Set the '--value' CSS property on the grandparent element
var inputValue=event.target.value;grandparent.style.setProperty("--compare-range-value","".concat(inputValue,"%"))})})})();
