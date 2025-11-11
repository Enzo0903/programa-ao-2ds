// Contexto: Este script controla o semáforo da página, alterando as cores dos botões conforme o usuário interage.
// Os botões são estilizados via CSS e possuem classes: 'verde', 'amarelo', 'vermelho'.
// Cada botão chama uma função correspondente ao ser clicado.

const img1 = document.querySelector('.cparado');
const img2 = document.querySelector('.correndo');
const img3 = document.querySelector('.devagar');
const siga = document.querySelector('.siga')
const atencao = document.querySelector('.atencao')
const pare = document.querySelector('.pare')

const verde = ()=>{
    img2.style.display = 'flex'
    img1.style.display = 'none'
    siga.style.display = 'flex'
    atencao.style.display = 'none'
    pare.style.display = 'none'
}
const amarelo = ()=>{
    img3.style.display = 'flex'
    img1.style.display = 'none'
    img2.style.display = 'none'
    atencao.style.display = 'flex'
    siga.style.display = 'none'
    pare.style.display = 'none'
}
const vermelho = ()=>{
    img3.style.display = 'none'
    img1.style.display = 'flex'
    img2.style.display = 'none'
    atencao.style.display = 'none'
    siga.style.display = 'none'
    pare.style.display = 'flex'
}