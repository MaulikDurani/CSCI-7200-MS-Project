var cSpeed=9;
var cWidth=24;
var cHeight=24;
var cTotalFrames=18;
var cFrameWidth=24;

var cImageTimeout=false;
var cIndex=0;
var cXpos=0;
var cPreloaderTimeout=false;
var SECONDS_BETWEEN_FRAMES=0;

function startAnimation(){
	FPS = Math.round( 100 / cSpeed );
	SECONDS_BETWEEN_FRAMES = 1 / FPS;
	cPreloaderTimeout=setTimeout('continueAnimation()', SECONDS_BETWEEN_FRAMES/1000);
}

function continueAnimation(){
	cXpos += cFrameWidth;
	cIndex += 1;
	 
	if (cIndex >= cTotalFrames) {
		cXpos =0;
		cIndex=0;
	}
	
	$('.spin_loading_looper').css({ backgroundPosition : (-cXpos)+'px 0' });
	
	cPreloaderTimeout=setTimeout('continueAnimation()', SECONDS_BETWEEN_FRAMES*1000);
}

addHandler(global,'load', startAnimation);