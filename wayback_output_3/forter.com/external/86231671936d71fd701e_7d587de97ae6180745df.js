jQuery(document).ready(function($){$(document).on('click','a[href^="#"]',function(e){let id=$(this).attr('href');let $id=$(id);if($id.length===0){return}
e.preventDefault();let pos=$id.offset().top-60;$('body, html').animate({scrollTop:pos},650)});function scroll_to_top_btn(){var up_btn=$('#up_btn');$(window).scroll(function(){if($(this).scrollTop()>1700){up_btn.fadeIn(300)}else{up_btn.fadeOut(300)}});up_btn.click(function(){$('html, body').animate({scrollTop:0},650);return!1})}
scroll_to_top_btn();$('.inner-spaker').hover(function(){$(this).addClass('hovered')},function(){$(this).removeClass('hovered')});AOS.init({disable:'mobile',startEvent:'DOMContentLoaded',initClassName:'aos-init',animatedClassName:'aos-animate',useClassNames:!1,disableMutationObserver:!1,debounceDelay:50,throttleDelay:99,offset:50,delay:0,duration:400,easing:'ease-in-out',once:!0,mirror:!1,anchorPlacement:'top-bottom',});var isSlickActive=new Boolean($.fn.slick);var $testimonialsSlider=$('.testimonials-slider')
if($testimonialsSlider.length&&isSlickActive){$testimonialsSlider.slick({arrows:!1,dots:!0,fade:!0,})}
var $customersSlider=$('.customers-slider')
if($customersSlider.length&&isSlickActive){$customersSlider.slick({arrows:!1,dots:!0,infinite:!0,slidesToShow:5,slidesToScroll:3,responsive:[{breakpoint:992,settings:{slidesToShow:4},},{breakpoint:768,settings:{slidesToShow:3,slidesToScroll:2,},},{breakpoint:576,settings:{slidesToShow:2,slidesToScroll:1}}],})
setTimeout(function(){AOS.refresh()},200)}});document.addEventListener('alpine:init',()=>{Alpine.data('nav',()=>({open:!1,scrolled:!1,dropdown:null,scrollThreshold:40,init(){this.checkScroll()},checkScroll(){this.scrolled=window.pageYOffset>this.scrollThreshold},toggleDropdown(dropdown){if(dropdown===this.dropdown){this.dropdown=null}else{this.dropdown=dropdown}},}))
Alpine.data('hubspotForm',id=>({init(){let htmlId='hubspot-form-'+Math.floor(Math.random()*10000000)
let $el=this.$el
$el.id=htmlId
hbspt.forms.create({region:'na1',portalId:2776164,formId:id,css:'',target:'#'+htmlId,onFormReady($form){let $langInput=$form[0].querySelector('[name="site_language"]')
if($langInput){$langInput.value=forterFormInfo.language
$langInput.dispatchEvent(new Event('input',{bubbles:!0}))}
let $rrInput=$form[0].querySelector('[name="requested_resource"]')
if($rrInput){$rrInput.value=forterFormInfo.requestedResource
$rrInput.dispatchEvent(new Event('input',{bubbles:!0}))}
$form[0].querySelectorAll('fieldset > .hs-form-field[style*="display:none"]').forEach($el=>{$el.parentElement.classList.add('hidden')})
document.querySelector('style[id^="hs-form-style"]').remove()
$el.classList.remove('opacity-0')},})},}))
Alpine.data('accordion',()=>({open:null,toggle(i){if(this.open===i){this.open=null}else{this.open=i}},isOpen(i){return this.open===i},}))
Alpine.data('lazyWistia',id=>({loaded:!1,markup:`<iframe
			class="layer"
			src="//fast.wistia.net/embed/iframe/${id}?autoplay=1&controlsVisibleOnLoad=false"
			allowtransparency="true"
			frameborder="0"
			scrolling="no"
			class="wistia_embed"
			name="wistia_embed"
			allowfullscreen
			mozallowfullscreen
			webkitallowfullscreen
			oallowfullscreen
			msallowfullscreen
		></iframe>
		<script src="//fast.wistia.net/assets/external/E-v1.js" async></script>`,}))})