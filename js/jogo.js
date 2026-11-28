const tabuleiro = document.getElementById("tabuleiro");
const tamanhoTabuleiro = 20;

let cobrinha = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
];

let fruta;
let direcao = { x: 1, y: 0 };
let proximaDirecao = { x: 1, y: 0 };

let intervalo = null;
let pontuacao = 0;
const elementoPontuacao = document.getElementById("pontuacao");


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

    do {
        fruta = {
            x: Math.floor(Math.random() * tamanhoTabuleiro),
            y: Math.floor(Math.random() * tamanhoTabuleiro)
        };
    } while (
        cobrinha.some(parte => parte.x === fruta.x && parte.y === fruta.y)
    );
}

function desenharFruta() {
    const indice = fruta.y * tamanhoTabuleiro + fruta.x;

    celulas[indice].classList.add("fruta");
}

gerarFruta();
desenharFruta();

function limparTabuleiro() {
    celulas.forEach(celula => {
        celula.classList.remove("cobrinha", "cabeca", "fruta");
    });
}
function moverCobrinha() {

    direcao = proximaDirecao;

    const novaCabeca = {
        x: cobrinha[0].x + direcao.x,
        y: cobrinha[0].y + direcao.y
    };


    if (
        novaCabeca.x < 0 ||
        novaCabeca.x >= tamanhoTabuleiro ||
        novaCabeca.y < 0 ||
        novaCabeca.y >= tamanhoTabuleiro
    ) {
        clearInterval(intervalo);
        intervalo = null;
        return;
    }

    cobrinha.unshift(novaCabeca);

    if (novaCabeca.x === fruta.x && novaCabeca.y === fruta.y) {
        pontuacao += 10;
        elementoPontuacao.textContent = pontuacao;

        gerarFruta();
    } else {
        cobrinha.pop();
    }

    limparTabuleiro();
    desenharCobrinha();
    desenharFruta();

}

const botaoIniciar = document.getElementById("iniciar");

botaoIniciar.addEventListener("click", function () {
    if (intervalo === null) {
        intervalo = setInterval(moverCobrinha, 200);
    }
});

document.addEventListener("keydown", function (evento) {

    if (intervalo === null || evento.target.tagName === "SELECT") {
        return;
    }

    const tecla = evento.key.toLowerCase();
    if (tecla.startsWith("arrow") && evento.target.tagName !== "SELECT") {
        evento.preventDefault();
    }

    if ((tecla === "arrowup" || tecla === "w") && direcao.y === 0) {
        proximaDirecao = { x: 0, y: -1 };
    }

    if ((tecla === "arrowdown" || tecla === "s") && direcao.y === 0) {
        proximaDirecao = { x: 0, y: 1 };
    }

    if ((tecla === "arrowleft" || tecla === "a") && direcao.x === 0) {
        proximaDirecao = { x: -1, y: 0 };
    }

    if ((tecla === "arrowright" || tecla === "d") && direcao.x === 0) {
        proximaDirecao = { x: 1, y: 0 };
    }

});