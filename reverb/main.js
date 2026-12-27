$(function() {
  // タブボタンがクリックされたときの処理
  $('.tab-nav').on('click', function() {
    
    // 1. クリックされたボタンの「data-tab」の値（id名）を取得
    let targetTab = $(this).attr('data-tab');

    // 2. すべてのタブボタンから「active」クラスを消して、クリックされたボタンだけに「active」をつける
    $('.tab-nav').removeClass('active');
    $(this).addClass('active');

    // 3. すべてのコンテンツを非表示にして、取得したidと同じコンテンツだけに「active」をつける
    $('.tab-content').removeClass('active');
    $('#' + targetTab).addClass('active');
    
  });
});