/* =========================
   全站共用的滚动显现脚本
   ========================= */
/* ----------------------------------------
   关键第一步：给进入视口的元素加上显示类；
   若页面没有 .reveal 元素则直接跳过，
   不改变现有页面的结构与显示效果。
   ---------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-visible'));
        return;
    }
    const io = new IntersectionObserver((entries, observer) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('is-visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });
    targets.forEach(el => io.observe(el));
});
