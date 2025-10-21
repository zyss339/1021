document.addEventListener('DOMContentLoaded', function() {
    // 取得漢堡選單按鈕和選單連結容器
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    // 當使用者點擊漢堡選單按鈕時
    menuToggle.addEventListener('click', function() {
        // 切換 'active' class
        // 如果選單有 active class，它會顯示 (CSS 設定)
        // 如果選單沒有 active class，它會隱藏
        navLinks.classList.toggle('active');
    });

    // (可選) 點擊選單連結後，自動關閉選單 (讓手機用戶體驗更好)
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });
});