(function(){
  function nextTag(node) {
    var node = node.nextSibling;
    return (node && node.nodeType!=1) ? nextTag(node) : node;
  }
  var heads = document.getElementsByTagName("H1"),
    nextNode;
  for (var i=0, l = heads.length; i<l; i++) {
    nextNode = nextTag(heads[i]);
    if (nextNode && nextNode.nodeName == 'BR'){
      nextNode.parentNode.removeChild(nextNode);
    }
  }
})();