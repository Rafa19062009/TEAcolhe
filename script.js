const somVirar = new Audio('flip.mp3');
const somVitoria = new Audio('win.mp3');

let animacaoAtiva = false;
let intervaloRespiracao;
let tempoTotal;
let tempoAtual;
let audioRespiracao = new Audio('sons/respiracao.mp3'); // você pode trocar o caminho e o som

function iniciarRespiracao() {
    const bolha = document.getElementById("bolha");
    tempoTotal = parseInt(document.getElementById("tempo").value);
    tempoAtual = tempoTotal;

    bolha.style.animation = "respirar 4s infinite ease-in-out";
    audioRespiracao.loop = true;
    audioRespiracao.play();

    if (intervaloRespiracao) clearInterval(intervaloRespiracao);
    intervaloRespiracao = setInterval(() => {
        tempoAtual -= 1;
        if (tempoAtual <= 0) {
            pararRespiracao();
        }
    }, 1000);

    animacaoAtiva = true;
}

function pausarRespiracao() {
    const bolha = document.getElementById("bolha");
    bolha.style.animationPlayState = "paused";
    audioRespiracao.pause();
    clearInterval(intervaloRespiracao);
}

function pararRespiracao() {
    const bolha = document.getElementById("bolha");
    bolha.style.animation = "none";
    audioRespiracao.pause();
    audioRespiracao.currentTime = 0;
    clearInterval(intervaloRespiracao);
}

const sonsDisponiveis = [
    {
        nome: 'pássaro',
        audio: 'sons/passaro.mp3',
        imagens: ['img/gato.jpg', 'img/arvore.jpeg', 'img/passaro.jpg'],
        correta: 'img/passaro.jpg'
    },
    {
        nome: 'chuva',
        audio: 'sons/chuva.mp3',
        imagens: ['img/chuva.jpg', 'img/sol.jpg', 'img/cachorro.jpg'],
        correta: 'img/chuva.jpg'
    },
    {
        nome: 'leão',
        audio: 'sons/leao.mp3',
        imagens: ['img/leao.jpg', 'img/elefante.jpg', 'img/mar.jpg'],
        correta: 'img/leao.jpg'
    },
    {
        nome: 'vento',
        audio: 'sons/vento.mp3',
        imagens: ['img/folhas.jpg', 'img/vento.jpg', 'img/pato.jpg'],
        correta: 'img/vento.jpg'
    },
    {
        nome: 'sinos',
        audio: 'sons/sinos.mp3',
        imagens: ['img/carro.jpg', 'img/sinos.jpg', 'img/fogo.jpg'],
        correta: 'img/sinos.jpg'
    }
];

let somAtual = null;
let audio = new Audio();
let indexAtual = 0;

function startGame(type) {
    if (type === 'cores') {
        showPage('jogo-cores');
        iniciarJogoCores();
    } else if (type === 'sons') {
        showPage('jogo-sons');
        indexAtual = 0;
        carregarDesafio();
    } else {
        alert("Este jogo ainda não está disponível.");
    }
}

function tocarSom() {
    if (somAtual) {
        if (!audio.paused) {
            audio.pause();
            audio.currentTime = 0;
        }
        audio = new Audio(somAtual.audio);
        audio.volume = document.getElementById('volume').value;
        audio.play();
    }
}

function ajustarVolume(valor) {
    if (audio) {
        audio.volume = valor;
    }
}

function carregarDesafio() {
    const desafio = sonsDisponiveis[indexAtual];
    somAtual = desafio;
    const container = document.getElementById('imagens-container');
    const feedback = document.getElementById('mensagem-feedback');
    feedback.textContent = '';

    container.innerHTML = '';
    desafio.imagens.sort(() => 0.5 - Math.random()).forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.onclick = () => verificarResposta(src);
        container.appendChild(img);
    });
}

function verificarResposta(src) {
    const feedback = document.getElementById('mensagem-feedback');
    if (src === somAtual.correta) {
        feedback.textContent = '🎉 Muito bem! Você acertou!';
        feedback.style.color = 'green';
        new Audio('sons/parabens2.mp3').play();
    } else {
        feedback.textContent = '❌ Ops! Tente novamente.';
        feedback.style.color = 'red';
    }
}

function pausarSom() {
    if (audio) {
        audio.pause();
    }
}

function proximoDesafio() {
    if (audio) {
        audio.pause();         // Para o som anterior
        audio.currentTime = 0; // Reinicia o som
    }

    indexAtual++;
    if (indexAtual >= sonsDisponiveis.length) indexAtual = 0;
    carregarDesafio();
}

function showPage(pageId) {
    // Esconder todas as páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Mostrar a página selecionada
    const selectedPage = document.getElementById(pageId);
    selectedPage.style.display = 'block';
}

// Função de respiração (Simples efeito visual)
function playBreathingExercise() {
    alert("Respire fundo! Inspire... e expire...");
}

// Função para tocar sons relaxantes (apenas um aviso por enquanto)
function playRelaxingSounds() {
    alert("Sons relaxantes estão agora tocando...");
}

// Função para mudar as luzes (apenas simulação visual)
function changeLightColor() {
    document.body.style.backgroundColor = "#a2c9e3";
    setTimeout(() => {
        document.body.style.backgroundColor = "#f1f7fc";
    }, 5000);  // Retorna à cor original depois de 5 segundos
}


// Função para mostrar informações de apoio
function showInfo(infoType) {
    alert("Você está acessando informações sobre: " + infoType);
}

const formasCores = ['🔴', '🟢', '🔷', '🟡', '🔶', '🔺', '🟣', '⬛'];
let embaralhadas = [];
let selecionadas = [];

function iniciarJogoCores() {
    const board = document.getElementById('game-board');
    board.innerHTML = '';
    embaralhadas = [...formasCores, ...formasCores].sort(() => 0.5 - Math.random());
    selecionadas = [];

    embaralhadas.forEach((icone, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.icone = icone;
        card.dataset.index = index;
        card.onclick = () => virarCarta(card);
        board.appendChild(card);
    });
}

function virarCarta(card) {
    if (selecionadas.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
        card.textContent = card.dataset.icone;
        card.classList.add('flipped');
        somVirar.play(); // toca som ao virar
        selecionadas.push(card);

        if (selecionadas.length === 2) {
            verificarPar();
        }
    }
}

function verificarPar() {
    const [c1, c2] = selecionadas;
    if (c1.dataset.icone === c2.dataset.icone) {
        c1.classList.add('matched');
        c2.classList.add('matched');
        verificarVitoria(); // nova função
    } else {
        setTimeout(() => {
            c1.textContent = '';
            c2.textContent = '';
            c1.classList.remove('flipped');
            c2.classList.remove('flipped');
        }, 800);
    }
    selecionadas = [];
}

function restartGame() {
    iniciarJogoCores();
}

function verificarVitoria() {
    const todasCartas = document.querySelectorAll('.card');
    const todasCombinadas = [...todasCartas].every(card => card.classList.contains('matched'));

    if (todasCombinadas) {
        setTimeout(() => {
            somVitoria.play();
            mostrarMensagemVitoria();
        }, 500);
    }
}

    function falar(texto) {
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(texto);
  synth.speak(utter);}