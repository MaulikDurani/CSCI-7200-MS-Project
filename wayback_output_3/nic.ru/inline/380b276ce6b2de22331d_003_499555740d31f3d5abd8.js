var path = window.location.pathname + window.location.search;
var pathname = window.location.pathname;


var a, b, c;
if( path.match( '\/en' ) ){
	a = '/107145692/nic_main_left_en';
	b = [228, 111];
	c = 'div-gpt-ad-1416243552485-0';
	//googletag.defineSlot('/107145692/nic_main_left_en', [228, 111], 'div-gpt-ad-1416243552485-0').addService(googletag.pubads());	
}
else if( path == '\/dns\/' || path == '\/catalog\/domains' ){
	a = '/107145692/nic_dns_main';
	b = [228, 111];
	c = 'div-gpt-ad-1416242967260-0';
	//googletag.defineSlot('/107145692/nic_dns_main', [228, 111], 'div-gpt-ad-1416242967260-0').addService(googletag.pubads());
}
else if( (path != '\/dns\/' || path != '\/catalog\/domains') && path.match( '\/dns\/' ) ){
	a = '/107145692/nic_dns_all';
	b = [228, 111];
	c = 'div-gpt-ad-1416243033785-0';
	//googletag.defineSlot('/107145692/nic_dns_all', [228, 111], 'div-gpt-ad-1416243033785-0').addService(googletag.pubads());
}
else if( path == '\/' || pathname == '\/' ){
	a = '/107145692/nic_main_left';
	b = [228, 111];
	c = 'div-gpt-ad-1411368321937-0';

	//googletag.defineSlot('/107145692/nic_main_left', [228, 111], 'div-gpt-ad-1411368321937-0').addService(googletag.pubads());

}
else if( path == '\/whois\/' ){
	a = '/107145692/nic_whois_main';
	b = [536, 62];
	c = 'div-gpt-ad-1416242832125-0';

	//googletag.defineSlot('/107145692/nic_whois_main', [536, 62], 'div-gpt-ad-1416242832125-0').addService(googletag.pubads());

}else if( path != '\/whois\/' && path.match( '\/whois\/' ) ){
	a = '/107145692/nic_whois_result';
	b = [228, 111];
	c = 'div-gpt-ad-1416242677204-0';

	//googletag.defineSlot('/107145692/nic_whois_result', [228, 111], 'div-gpt-ad-1416242677204-0').addService(googletag.pubads());
};

$(function(){
	

	googletag.cmd.push(function() {
		googletag.defineSlot(a, b, c).addService(googletag.pubads());
		googletag.pubads().enableSingleRequest();
		googletag.enableServices();
		googletag.display(c);
	}, function(){

	});
});
// } );