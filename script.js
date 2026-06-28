(function() {
  // 取得所有導航按鈕 (nav-link) 與所有頁面 (page)
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');

  // 切換頁面函數
  function switchPage(targetId) {
    // 隱藏所有頁面 (移除 active class)
    pages.forEach(page => {
      page.classList.remove('active');
    });

    // 顯示目標頁面
    const targetPage = document.getElementById(targetId);
    if (targetPage) {
      targetPage.classList.add('active');
    }

    // 更新導航高亮
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.target === targetId) {
        link.classList.add('active');
      }
    });

    // 滾動到頁面頂部 (可選)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 為每個導航按鈕綁定點擊事件
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const target = this.dataset.target;
      if (target) {
        // 如果點擊的是當前頁面，不重複觸發
        const activePage = document.querySelector('.page.active');
        if (activePage && activePage.id === target) {
          return;
        }
        switchPage(target);
      }
    });
  });

  // 初始狀態：確保主頁 active，其餘隱藏 (已經在 HTML 中設定好)
  // 但若 URL 有 hash，可支援錨點 (可選)
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const targetLink = document.querySelector(`.nav-link[data-target="${hash}"]`);
    if (targetLink) {
      switchPage(hash);
    }
  }

  // 額外：當點擊 banner 按鈕時，跳轉到「關於我」
  const bannerBtn = document.querySelector('.banner-btn');
  if (bannerBtn) {
    bannerBtn.addEventListener('click', function() {
      switchPage('about');
    });
  }
})();