const cards = [
    {titulo: "Homem Aranha", protagonista: "Tobey Maguire", ano: 2002, diretor: "Sam Raimi",imagem:"src/img/hAranha.jpeg" },
    {titulo: "Vingadores", protagonista: "Robert Downey jr", ano: 2012, diretor: "Joss Whedon", imagem: "src/img/vingadores.jpeg" },
    {titulo: "Batman", protagonista: "Christian Bale", ano: 2005, diretor: "Christopher Nolan", imagem: "src/img/download.jpg" },
    {titulo: "Superman", protagonista: "Henry Cavill", ano: 2013, diretor: "Zack Snyder", imagem:"src/img/super.jpeg" },
    {titulo: " Capitão América", protagonista: "Chris Evans", ano: 2011, diretor: "Joe Johnston",imagem:"src/img/capital.jpeg" },
    {titulo: "Homem de Ferro", protagonista: "Robert Downey jr", ano: 2008, diretor: "Jon Favreau",imagem:"src/img/ferro.jpeg" },
    {titulo: "Godzilla: O Rei dos Monstros", protagonista: "Kyle Chandler", ano: 2019, diretor: "Michael", imagem:"src/img/godzila.jpeg" },
    {titulo: "Jurassic World", protagonista: "Chris Pratt", ano: 2015, diretor: "Colin Trevorrow", imagem:"src/img/jurassic.jpeg"},
    {titulo: "Guardiões da Galáxia", protagonista: "Chris Pratt", ano: 2014, diretor: "James Gunn",imagem:"src/img/guardioes.jpeg"},
    {titulo: "Kong: A Ilha da Caveira", protagonista: "Tom Hiddleston", ano: 2017, diretor: "Jordan Vogt-Roberts", imagem:"src/img/kong.jpeg" },
    {titulo: "godzilla vs kong", protagonista: "Alexander Skarsgård", ano: 2021, diretor: "Adam Wingard", imagem:"src/img/godvskong.jpeg"}
];
 const filmes = cards.map(item=>{
     return `<div class="cards">
         <div class="card">
             <h2>${item.titulo}</h2>
             <h2>${item.diretor}</h2>
             <h2>${item.protagonista}</h2>
             <h3>${item.ano}</h3>
             <img src="${item.imagem}" alt="" class="posters">
         </div>
     </div>`
 })
 document.querySelector("body").innerHTML = filmes