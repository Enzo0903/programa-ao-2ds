const loginsite = () => {
    const text = document.querySelector("#text").value;
    const number = document.querySelector("#number").value;
    const password = document.querySelector("#password").value; // Corrigido
    const email = document.querySelector("#email").value;

    if (email == "enzo@gmail.com" && password == "12345") {
        alert("Bem vindo, Enzo");
        // window.location.href = "pagina.html"; // Redireciona se quiser
    } else {
        alert("Dados inválidos");
    }
}