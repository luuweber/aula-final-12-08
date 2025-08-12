const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Referente a 2 xícaras(chá) de farinha, quantas gramas são?",
        alternativas: [
            {
                texto: "240 gramas",
                afirmacao: "verdadeiro"
            },
            {
                texto: "500 gramas",
                afirmacao: "falsa"
            }
        ]
    },
    {
        enunciado: "Posso bater os ovos com o açúcar no início ou no final da receita?",
        alternativas: [
            {
                texto: "No início, para formar uma base cremosa.",
                afirmacao: "verdadeiro"
            },
            {
                texto: "No final, após adicionar todos os ingredientes",
                afirmacao: "falso"
            }
        ]
    },
    {
        enunciado: "Se o bolo não cresce, o que provavelmente aconteceu?",
        alternativas: [
            {
                texto: "A farinha estava velha e perdeu sua função.",
                afirmacao: "falsa"
            },
            {
                texto: "O fermento estava vencido ou a quantidade estava errada.",
                afirmacao: "verdadeiro"
            }
        ]
    },
    {
        enunciado: "Posso substituir o açúcar por adoçante em uma receita de bolo?",
        alternativas: [
            {
                texto: "Sim, mas a quantidade pode variar.",
                afirmacao: "falso"
            },
            {
                texto: "Não, adoçante nunca pode substituir o açúcar.",
                afirmacao: "verdadeiro"
            }
        ]
    },
    {
        enunciado: "Posso adicionar fermento diretamente na mistura seca ou devo dissolver em líquidos antes?",
        alternativas: [
            {
                texto: "Pode adicionar direto na mistura seca.",
                afirmacao: "verdadeiro"
            },
            {
                texto: "Deve dissolver em líquidos antes de usar.",
                afirmacao: "falso"
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
