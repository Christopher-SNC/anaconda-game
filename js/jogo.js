const tabuleiro = document.getElementById("tabuleiro");
const tamanhoTabuleiro = 20;

let cobrinha = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
];

let fruta;

function criarTabuleiro() {
    for (let i = 0; i < tamanhoTabuleiro * tamanhoTabuleiro; i++) {
        const celula = document.createElement("div");

        celula.classList.add("celula");

        tabuleiro.appendChild(celula);
    }
    
}

criarTabuleiro();

const celulas = document.querySelectorAll(".celula");

function desenharCobrinha() {
    cobrinha.forEach((parte, i) => {
        const indice = parte.y * tamanhoTabuleiro + parte.x;

        celulas[indice].classList.add("cobrinha");

        if (i === 0) {
            celulas[indice].classList.add("cabeca");
        }
    });
}

desenharCobrinha();

function gerarFruta() {

    do{
    fruta = {
        x: Math.floor(Math.random() * tamanhoTabuleiro),
        y: Math.floor(Math.random() * tamanhoTabuleiro)
    };
    } while(
        cobrinha.some(parte => parte.x === fruta.x && parte.y === fruta.y)
    );
}

function desenharFruta() {
    const indice = fruta.y * tamanhoTabuleiro + fruta.x;

    celulas[indice].classList.add("fruta");
}

gerarFruta();
desenharFruta();