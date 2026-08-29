// let dark = document.body;
// let  body = document.querySelector('#body');
// let light = tela.classList.add("light");
// let btndark = document.querySelector('#btdark')
// let btnlight = document.querySelector('#btlight')


let tela = document.querySelector('body')
// 1. Carrega o tema salvo ao abrir a página (se não houver nada, usa o light)
const temasalvo = localStorage.getItem('tema');
if (temasalvo === 'dark') {
    darktheme();

} else {
    lighttheme();
}

function darktheme() {
    tela.classList.add("dark");
    tela.classList.remove("light");
    localStorage.setItem('tema', 'dark'); // Salva "dark"


}
function lighttheme() {
    tela.classList.add("light");
    tela.classList.remove("dark");
    localStorage.setItem('tema', 'light') // Salva "light"
}
let mainbox = document.querySelector('#mainbox');
//  mainbox.style.background = "red"

function boxanimate() {
    mainbox.setAttribute('class', 'animate');
}

