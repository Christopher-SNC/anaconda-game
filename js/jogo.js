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

let partidaEncerrada = false;
const elementoMensagem = document.getElementById("mensagem");

const elementoDificuldade = document.getElementById("dificuldade");

const velocidades = {
    facil: 300,
    normal: 200,
    dificil: 100
};


const elementoRecorde = document.getElementById("recorde");

let recorde = 0;

const recordesMemoria = {
    facil: 0,
    normal: 0,
    dificil: 0
};



const botaoCima = document.getElementById("cima");
const botaoBaixo = document.getElementById("baixo");
const botaoEsquerda = document.getElementById("esquerda");
const botaoDireita = document.getElementById("direita");

botaoCima.addEventListener("click", function () {
    if (intervalo !== null && direcao.y === 0) {
        proximaDirecao = { x: 0, y: -1 };
    }
});

botaoBaixo.addEventListener("click", function () {
    if (intervalo !== null && direcao.y === 0) {
        proximaDirecao = { x: 0, y: 1 };
    }
});

botaoEsquerda.addEventListener("click", function () {
    if (intervalo !== null && direcao.x === 0) {
        proximaDirecao = { x: -1, y: 0 };
    }
});

botaoDireita.addEventListener("click", function () {
    if (intervalo !== null && direcao.x === 0) {
        proximaDirecao = { x: 1, y: 0 };
    }
});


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
    const posicoesLivres = [];

    for (let y = 0; y < tamanhoTabuleiro; y++) {
        for (let x = 0; x < tamanhoTabuleiro; x++) {

            const ocupada = cobrinha.some(parte =>
                parte.x === x && parte.y === y
            );

            if (!ocupada) {
                posicoesLivres.push({ x: x, y: y });
            }
        }
    }

    if (posicoesLivres.length === 0) {
        fruta = null;
        return;
    }

    const indice = Math.floor(
        Math.random() * posicoesLivres.length
    );

    fruta = posicoesLivres[indice];
}

function desenharFruta() {

    if (fruta === null) {
        return;
    }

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
        encerrarPartida("GAME OVER — Você bateu na parede!");
        return;
    }

    const comeuFruta =
        novaCabeca.x === fruta.x &&
        novaCabeca.y === fruta.y;

    const corpo = comeuFruta ? cobrinha : cobrinha.slice(0, -1);

    if (
        corpo.some(parte =>
            parte.x === novaCabeca.x &&
            parte.y === novaCabeca.y
        )
    ) {
        encerrarPartida("GAME OVER — Você bateu no próprio corpo!");
        return;
    }

    cobrinha.unshift(novaCabeca);

    if (comeuFruta) {
        pontuacao += 10;
        elementoPontuacao.textContent = pontuacao;

        atualizarRecorde();

        if (cobrinha.length === tamanhoTabuleiro * tamanhoTabuleiro) {
            fruta = null;

            limparTabuleiro();
            desenharCobrinha();

            encerrarPartida("PARABÉNS! Você venceu o jogo!");
            return;
        }
        gerarFruta();
    } else {
        cobrinha.pop();
    }

    limparTabuleiro();
    desenharCobrinha();
    desenharFruta();

}

function encerrarPartida(mensagem) {
    clearInterval(intervalo);
    intervalo = null;
    partidaEncerrada = true;

    elementoMensagem.textContent = mensagem;
}


const botaoIniciar = document.getElementById("iniciar");
const botaoPausar = document.getElementById("pausar");
const botaoReiniciar = document.getElementById("reiniciar");



botaoIniciar.addEventListener("click", function () {
    if (intervalo === null && !partidaEncerrada) {

        elementoMensagem.textContent = "";
        botaoIniciar.textContent = "Iniciar";
        const velocidade = velocidades[elementoDificuldade.value];

        intervalo = setInterval(moverCobrinha, velocidade);

        elementoDificuldade.disabled = true;
    }
});

document.addEventListener("keydown", function (evento) {

    if (intervalo === null || evento.target.tagName === "SELECT") {
        return;
    }

    const tecla = evento.key.toLowerCase();

    if (tecla.startsWith("arrow")) {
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

botaoPausar.addEventListener("click", function () {
    if (intervalo !== null && !partidaEncerrada) {
        clearInterval(intervalo);
        intervalo = null;

        elementoMensagem.textContent = "Jogo pausado";
        botaoIniciar.textContent = "Continuar";
    }
});

function reiniciarPartida() {

    elementoDificuldade.disabled = false;

    clearInterval(intervalo);
    intervalo = null;
    partidaEncerrada = false;
    pontuacao = 0;


    cobrinha = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];


    direcao = { x: 1, y: 0 };
    proximaDirecao = { x: 1, y: 0 };

    elementoPontuacao.textContent = pontuacao;
    elementoMensagem.textContent = "";
    botaoIniciar.textContent = "Iniciar";

    limparTabuleiro();
    gerarFruta();
    desenharCobrinha();
    desenharFruta();


}

botaoReiniciar.addEventListener("click", reiniciarPartida);

function atualizarRecorde() {
    const dificuldade = elementoDificuldade.value;
    const chave = "recordeAnaconda_" + dificuldade;

    recorde = Math.max(recorde, pontuacao);
    recordesMemoria[dificuldade] = recorde;

    try {
        const recordeSalvo =
            Number(localStorage.getItem(chave)) || 0;

        recorde = Math.max(recorde, recordeSalvo);

        recordesMemoria[dificuldade] = recorde;

        if (recorde > recordeSalvo) {
            localStorage.setItem(chave, recorde);
        }

    } catch (erro) {
        console.warn(
            "Não foi possível sincronizar o recorde.", erro
        );
    }

    elementoRecorde.textContent = recorde;
}

function carregarRecorde() {
    const dificuldade = elementoDificuldade.value;
    const chave = "recordeAnaconda_" + dificuldade;

    recorde = recordesMemoria[dificuldade];

    try {
        const recordeSalvo = Number(localStorage.getItem(chave)) || 0;

        recorde = Math.max(recorde, recordeSalvo);
    } catch (erro) {
        console.warn("Não foi possível carregar o recorde.", erro);
    }

    recordesMemoria[dificuldade] = recorde;
    elementoRecorde.textContent = recorde;
}

elementoDificuldade.addEventListener("change", carregarRecorde);

carregarRecorde();