
// ページの読み込み（画像なども含む）が完了したら実行
window.addEventListener('load', () => {
  const loading = document.getElementById('loading');
  loading.classList.add('loaded'); // CSSで透明にして消す
});

// ==========================================
// 1. 横スクロール処理（loadイベント内）
// ==========================================
window.addEventListener('load', () => {
  const amenitiesSection = document.getElementById('AMENITIES');
  const cardsContainer = document.querySelector('.cards');

  if (!amenitiesSection || !cardsContainer) return;

  window.addEventListener('scroll', () => {
    const sectionTop = amenitiesSection.offsetTop;
    const scrollTop = window.scrollY;
    const offset = scrollTop - sectionTop;
    const maxScroll = amenitiesSection.offsetHeight - window.innerHeight;
    const maxTranslate = cardsContainer.scrollWidth - cardsContainer.clientWidth + 50;

    if (offset >= 0 && offset <= maxScroll) {
      const progress = offset / maxScroll;
      const moveX = maxTranslate * progress;
      cardsContainer.style.transform = `translateX(-${moveX}px)`;
    } else if (offset < 0) {
      cardsContainer.style.transform = 'translateX(0px)';
    } else if (offset > maxScroll) {
      cardsContainer.style.transform = `translateX(-${maxTranslate}px)`;
    }
  });
});

// ==========================================
// 2. 動画の速度（エラー対策済み）
// ==========================================
const video = document.getElementById('my-video');
if (video) {
  video.playbackRate = 0.7;
}

// ==========================================
// 3. ABOUT箇所の画像切り替え（エラー対策済み）
// ==========================================
const mainImage = document.getElementById('main-image');
const thumbnails = document.querySelectorAll('.thumbnail');

// メイン画像とサムネイルが両方存在するときだけ動かす
if (mainImage && thumbnails.length > 0) {
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const newSrc = thumb.getAttribute('src');
      mainImage.setAttribute('src', newSrc);
    });
  });
}

// ==========================================
// 4. オブザーバー（一番下でOK！）
// ==========================================
const objectList = document.querySelectorAll(".a-h2,.right-box h2,.footer-logo,.footer-p,.footer-content,.dining-top h3,.a-p,.d-title,.Lcard-title,.A-title");

// 要素が存在するときだけオブザーバーを作って動かす
if (objectList.length > 0) {
  function callback(entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {     
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }

  const options = { threshold: 0.5 };
  const myObserver = new IntersectionObserver(callback, options);

  objectList.forEach((targetObject) => {
    myObserver.observe(targetObject);
  });
}