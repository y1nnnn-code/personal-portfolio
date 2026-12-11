
/* =================================
   Back to Top 返回頂部功能
================================= */

// 取得返回頂部按鈕
const backToTop = document.getElementById("back-to-top");

// 判斷是否顯示按鈕
function toggleBackToTop() {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
}

// 監聽網頁捲動事件
window.addEventListener("scroll", toggleBackToTop);

// 監聽按鈕點擊事件
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0
    });
});

// 網頁載入時先檢查一次
toggleBackToTop();
