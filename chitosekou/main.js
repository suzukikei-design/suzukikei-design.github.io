const objectList = document.querySelectorAll(".b-img,.top-contenar p,.top-contenar h1,.kodawari-1,.kodawari-2,.fadein");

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
  threshold: 0.3,
};
// オブザーバーを生成する
const myObserver = new IntersectionObserver(callback, options);

// オブザーバー(myObserver)が、対象の要素(targetObject)それぞれを監視する
objectList.forEach((targetObject) => {
  myObserver.observe(targetObject);
});

