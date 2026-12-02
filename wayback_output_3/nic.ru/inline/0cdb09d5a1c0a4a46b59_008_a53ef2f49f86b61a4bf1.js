ns = new NewsRotator('news-block', 2);
ns.showNews();
ns.showPages();
document.getElementById('newslink1').style.borderTop = "1px solid #fff";
document.getElementById('newslink1').style.background = "#fff";
/*document.getElementById('news-block').onmouseover = function() {ns.mOver = true};
document.getElementById('news-block').onmouseout = function() {ns.mOver = false};

setInterval(function() {
    if (!ns.mOver && ns.currentBlockIndex<=ns.subBlocksCount) {
	ns.show(ns.currentBlockIndex); 
	ns.currentBlockIndex++;
	} 
	else {
	ns.currentBlockIndex=1;
	}}, 10000); */