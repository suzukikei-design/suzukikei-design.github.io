$(function(){
  $('.your-class').slick({
    dots: true,
    arrows: true,
    autoplay: true
  });
});


const objectList = document.querySelectorAll("header h1,.animate-text,.circle-img,.top-text,.top-img,#About h3");

function callback(entries, observer) {
  entries.forEach((entry) => {
    
    if (entry.isIntersecting) {     
      // 監視対象の要素(entry.target)にクラス「show」を追加
      entry.target.classList.add("show");
      // 関数callbackの第二引数（observer）を使って要素の監視を停止する
      observer.unobserve(entry.target);
    }
  });
}
// オプション
const options = {
  //要素が50%交差したら、関数callbackを実行
  threshold: 0.5,
};
// オブザーバーを生成する
const myObserver = new IntersectionObserver(callback, options);

// オブザーバー(myObserver)が、対象の要素(targetObject)それぞれを監視する
objectList.forEach((targetObject) => {
  myObserver.observe(targetObject);
});
