/*----- 表示 */
$(window).on('load',function(){
	$("body").stop().animate({"opacity":1});
});



/*------ ページ内スクロール -----*/
$('a[href^="#"]').on('click',function(){
	var speed = 500;
	var href= $(this).attr("href");
	var target = $(href == "#" || href == "" ? 'html' : href);
	var position = target.offset().top;
	$("html, body").animate({scrollTop:position}, speed, "swing");
	return false;
});



/*----- スクロールアニメーション -----*/
$(window).on('load scroll',function(){
	$('.view').each(function(){
		var elemPos = $(this).offset().top;
		var scroll = $(window).scrollTop();
		var windowHeight = $(window).height();
		if (scroll > elemPos - windowHeight + 100){
			$(this).addClass('scrollin');
		}
	});
	$('.view2').each(function(){
		var elemPos = $(this).offset().top;
		var scroll = $(window).scrollTop();
		var windowHeight = $(window).height();
		if (scroll > elemPos - windowHeight + 100){
			$(this).addClass('scrollin2');
		}
	});
});



/*----- ナビ開閉 -----*/
$(".menu-button").on('click',function(){
	check = $(this).hasClass("is_open");
	if(check){
		$(this).removeClass("is_open");
		$(".header-nav").stop().fadeOut();
	}else{
		$(this).addClass("is_open");
		$(".header-nav").stop().fadeIn();
	}
});
$('.header-nav__item--has').on('click',function(){
	$(this).find('.header-nav-child').toggleClass('on');
});



/*----- オブジェクトfit */
$(window).on('load',function(){
	objectFitImages('.obj-img img');
});



/*----- ヘッダーclass付与 */
var $header = $('.header');
$(window).on('scroll',function(){
	$(window).scroll(function() {
		if($(window).scrollTop() > 0){
			$header.addClass('fixed');
		}else{
			$header.removeClass('fixed');
		}
	});
});

$('.header-nav__item--has').on('click',function(){
	if( $(window).width() < 769 )
	{
		$(this).find('span').toggleClass('on');
		$(this).find('.header-nav-child').stop().slideToggle();
	}
});