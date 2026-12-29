/* script2.js —— 留言提交（全站共用） */
const form = document.querySelector('.container form');
if(form){
    form.onsubmit = function(e){
        e.preventDefault();
        let tip = form.querySelector('.form-tip');
        if (!tip) {
            tip = document.createElement('p');
            tip.className = 'form-tip';
            form.appendChild(tip);
        }
        tip.textContent = '留言提交成功！';
        form.reset();
        clearTimeout(form._tipTimer);
        form._tipTimer = setTimeout(() => tip.remove(), 3000);
    }
}
