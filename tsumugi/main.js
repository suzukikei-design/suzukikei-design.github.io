// 1. 監視対象（左側のセクション）を取得
const sections = document.querySelectorAll('[data-target]');
// 2. 切り替えたい画像を取得
const images = document.querySelectorAll('.r-img');

// 3. オブザーバーの設定
const options = {
  root: null, // ブラウザの画面を基準にする
  rootMargin: "-50% 0px", // 画面の真ん中を横切ったら反応させる
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 画面内に入ってきたセクションに対応する画像のIDを取得
      const targetId = entry.target.getAttribute('data-target');
      
      // すべての画像からactiveクラスを消し、対象だけに付ける
      images.forEach(img => {
        img.classList.remove('active');
        if (img.id === targetId) {
          img.classList.add('active');
        }
      });
    }
  });
}, options);

// 4. 監視を開始
sections.forEach(section => {
  observer.observe(section);
});

// スマホ用ハンバーガーメニュー

const menuBtn = document.querySelector(".menu-btn");
const overlayBox = document.querySelector(".overlay");
const menuLine = document.querySelector(".menu-line");
const menuLinks = document.querySelectorAll(".nav-link");


menuBtn.addEventListener("click",() => {
  console.log("ボタンが押されました！"); // これがコンソールに出れば、JS自体は動いています
  overlayBox.classList.toggle("show");
menuLine.classList.toggle("active");
});

menuLinks.forEach(Link => {
Link.addEventListener("click", () => {
  overlayBox.classList.remove("show");
  menuLine.classList.remove("active");
});
});



