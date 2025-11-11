const display = document.querySelector(".display")
const tecla = (value)=>{
    display.value += value;
}
const teclaMais = ()=>{
    display.value += "+"
}
const teclaMenos = ()=>{
    display.value += "-"
}
const teclaMult = ()=>{
    display.value += "*"
}
const teclaDiv = ()=>{
    display.value += "/"
}
const resultado =()=>{
    alert(eval(display.value));
}
const limpar =()=>{
    display.value = "";
}