//sana
let txt = document.querySelector('.txt')
let time = document.querySelector('.time')
const vaqt = new Date();
let kun = vaqt.getDate();
let oy = String(vaqt.getMonth() + 1).padStart(2, '0');
let yil = vaqt.getFullYear();

txt.textContent = `${kun}.${oy}.${yil}`

//vatq
setInterval(() => {
    let vaqt = new Date();
    let soat = vaqt.getHours();
    let min = String(vaqt.getMinutes() + 1).padStart(2, '0')
    let sec = String(vaqt.getSeconds()).padStart(2, '0');
    let milisek = String(vaqt.getMilliseconds() + 1).padStart(3, '0')
    time.textContent = `${soat}:${min}:${sec}:${milisek}`

}, 1);
