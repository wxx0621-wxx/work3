/* script1.js —— 导航切换页面（全站共用） */
const navBtns = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

navBtns.forEach(btn => {
    btn.onclick = function(){
        const targetId = this.dataset.target;
        if(!targetId) return;
        // 清除激活
        navBtns.forEach(b=>b.classList.remove('active'));
        this.classList.add('active');
        pages.forEach(p=>p.classList.remove('show'));
        document.getElementById(targetId).classList.add('show');
    }
})
