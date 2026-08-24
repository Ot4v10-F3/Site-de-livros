const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Qual é a sua maior dúvida ou receio em relação ao futuro pós-escola?",
        alternativas: [
            {
                texto: "Como administrar meu próprio dinheiro, boletos e investimentos sem me endividar.",
                afirmacao: "Você reconhece a importância da independência financeira precoce."
            },
            {
                texto: "Como ter foco, parar de procrastinar e construir uma rotina de estudos/trabalho eficiente.",
                afirmacao: "Seu foco principal está em dominar sua produtividade e disciplina diária."
            },
            {
                texto: "Como descobrir minha vocação, me comunicar melhor e me destacar no mercado de trabalho.",
                afirmacao: "Você prioriza o desenvolvimento de carreiras e habilidades interpessoais."
            }
        ]
    },
    {
        enunciado: "Quando você precisa aprender uma nova habilidade ou cumprir uma meta difícil, como costuma agir?",
        alternativas: [
            {
                texto: "Tento criar sistemas, organizar horários e mudar pequenos detalhes do meu dia a dia.",
                afirmacao: "Sua mente funciona bem com rotinas estruturadas e processos contínuos."
            },
            {
                texto: "Procuro entender a mentalidade das pessoas que já chegaram lá e como elas tomam decisões.",
                afirmacao: "Você busca inteligência emocional e estratégia de pensamento a longo prazo."
            },
            {
                texto: "Tento conversar com pessoas mais experientes, fazer networking e aprender na prática.",
                afirmacao: "Sua força está nas conexões humanas e no aprendizado prático e relacional."
            }
        ]
    },
    {
        enunciado: "Como você lida com suas emoções em momentos de pressão ou incerteza?",
        alternativas: [
            {
                texto: "Sinto ansiedade com a impulsividade e quero ter mais controle emocional sobre minhas decisões.",
                afirmacao: "Você quer construir resiliência psicológica e autocontrole."
            },
            {
                texto: "Tento focar no que posso controlar no presente e ignorar o barulho externo.",
                afirmacao: "Você valoriza a clareza mental e a gestão do tempo sem esgotamento."
            },
            {
                texto: "Tenho dificuldade de dizer 'não' ou me posicionar firmemente diante dos outros.",
                afirmacao: "Você precisa fortalecer sua autoconfiança e capacidade de negociação."
            }
        ]
    },
    {
        enunciado: "Qual habilidade vital para a vida adulta você quer desenvolver primeiro?",
        alternativas: [
            {
                texto: "Educação Financeira e Mentalidade sobre Dinheiro.",
                afirmacao: "Sua leitura indispensável é **'A Psicologia Financeira' (Morgan Housel)** ou **'Pai Rico, Pai Pobre' (Robert Kiyosaki)** para entender o comportamento com o dinheiro antes de cair em armadilhas de boletos."
            },
            {
                texto: "Construção de Hábitos e Gestão de Tempo.",
                afirmacao: "Sua leitura indispensável é **'Hábitos Atômicos' (James Clear)** ou **'Essencialismo' (Greg McKeown)** para aprender como pequenas mudanças diárias geram grandes resultados de longo prazo."
            },
            {
                texto: "Comunicação, Networking e Persuasão.",
                afirmacao: "Sua leitura indispensável é **'Como Fazer Amigos e Influenciar Pessoas' (Dale Carnegie)** ou **'Comunicação Não-Violenta' (Marshall Rosenberg)** para aprender a se expressar com clareza e construir pontes no mercado."
            }
        ]
    }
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

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Seu Diagnóstico e Recomendação para a Vida Adulta:";
    caixaAlternativas.textContent = "";
    caixaResultado.style.display = "block";
    textoResultado.innerHTML = historiaFinal;
}

mostraPergunta();