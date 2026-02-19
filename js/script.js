$('#hamburger').click(function(){
    $('#line1').toggleClass('line_1')
    $('#line2').toggleClass('line_2')
    $('#line3').toggleClass('line_3')
    $('nav').toggleClass('in')
  });

$('nav a[href*="#"]').on('click', function (){
  $('nav').removeClass('in');
  $('#line1').removeClass('line_1');
  $('#line2').removeClass('line_2');
  $('#line3').removeClass('line_3');
});  
$(function () {
  $('.top_btn').on('click', function (e) {
    e.preventDefault();

    $('html, body').animate({
      scrollTop: 0
    }, 600);
  });
});


// アコーディオンMENU
// 参考サイト:https://www.omakase.net/blog/2021/12/accordionmenu.html

$(function () {
  $('.accordion_menu').on('click', function () {
    $(this)
      .closest('.accordion_item')
      .find('.accordion_content')
      .stop(true, true)
      .slideToggle(450);
  });

  // 初期状態：全て閉じる
  $('.accordion_content').hide();
});