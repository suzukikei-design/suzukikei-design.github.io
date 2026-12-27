// ページの読み込み（画像なども含む）が完了したら実行
window.addEventListener('load', () => {
  const loading = document.getElementById('loading');
  loading.classList.add('loaded'); // CSSで透明にして消す
});


const chars = document.querySelectorAll(".st0.char");
const startDelay = 1;

chars.forEach((char, index) => {
    const delay = startDelay + (index * 0.2);
    char.style.animationDelay = `${delay}s`;
});


const objectList = document.querySelectorAll("h2,h2.color,.pf-img");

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


