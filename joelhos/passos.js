// Joelhos Fortes 60+ — telas do quiz (MVP). Modelo da oferta: "15-Day Better Balance Program" (Grow Young Fitness, EUA).
window.PASSOS = [
  { id: "para", tipo: "escolha", img: "img/q/hero-fraco-forte.jpg", rotulos: ["Joelhos fracos", "Joelhos fortes"], titulo: "Para quem são os exercícios?", sub: "Responda em 1 minuto e veja o plano de 15 dias.",
    opcoes: [{ id: "eu", t: "Para mim", img: "img/q/para-eu.jpg" }, { id: "familiar", t: "Para minha mãe, meu pai ou outro familiar", img: "img/q/para-familiar.jpg" }] },

  { id: "idade", tipo: "escolha", titulo: "Qual é a faixa de idade?",
    opcoes: [{ id: "60-64", t: "60 a 64 anos" }, { id: "65-69", t: "65 a 69 anos" }, { id: "70-74", t: "70 a 74 anos" }, { id: "75+", t: "75 anos ou mais" }] },

  { id: "objetivo", tipo: "escolha", titulo: "O que {pessoa} mais quer melhorar?",
    opcoes: [{ id: "escada", t: "Subir e descer escada com firmeza" }, { id: "levantar", t: "Levantar da cadeira sem esforço" },
             { id: "andar", t: "Andar mais sem as pernas cansarem" }, { id: "sair", t: "Ter segurança para sair sozinho(a)" }] },

  { id: "espelho", tipo: "escolha", titulo: "Qual destas frases parece mais com {pessoa}?",
    opcoes: [{ id: "falha", t: "\"Parece que o joelho vai falhar\"" }, { id: "apoio", t: "\"Para levantar, preciso me apoiar em tudo\"" },
             { id: "escada", t: "\"Escada virou um desafio\"" }, { id: "medo", t: "\"Tenho medo de cair\"" }] },

  { id: "quando", tipo: "multipla", titulo: "Em que momento o joelho mais incomoda?", sub: "Pode marcar mais de uma.",
    opcoes: [{ id: "levantar", t: "Ao levantar da cadeira", img: "img/q/quando-levantar.jpg" }, { id: "escada", t: "Na escada", img: "img/q/quando-escada.jpg" },
             { id: "andar", t: "Depois de andar um pouco", img: "img/q/quando-andar.jpg" }, { id: "acordar", t: "Ao acordar", img: "img/q/quando-acordar.jpg" },
             { id: "agachar", t: "Ao agachar", img: "img/q/quando-agachar.jpg" }] },

  { id: "ha", tipo: "escolha", titulo: "Há quanto tempo isso acontece?",
    opcoes: [{ id: "6m", t: "Menos de 6 meses" }, { id: "2a", t: "De 6 meses a 2 anos" }, { id: "mais", t: "Mais de 2 anos" }] },

  { id: "tentou", tipo: "multipla", titulo: "O que já foi tentado?", sub: "Pode marcar mais de uma.",
    opcoes: [{ id: "remedio", t: "Remédio para dor" }, { id: "fisio", t: "Fisioterapia" }, { id: "caminhada", t: "Caminhada" },
             { id: "academia", t: "Academia" }, { id: "nada", t: "Nada ainda" }] },

  { id: "medo", tipo: "escolha", titulo: "O que mais preocupa se nada mudar?",
    opcoes: [{ id: "cair", t: "Uma queda" }, { id: "depender", t: "Depender dos outros para tudo" },
             { id: "parar", t: "Deixar de sair, passear e ver a família" }, { id: "piorar", t: "O joelho piorar com o tempo" }] },

  { id: "crenca", tipo: "info", titulo: "Muita gente acha que joelho fraco é só coisa da idade.",
    texto: "Quem sustenta o joelho são os músculos da coxa e do quadril. Com pouco movimento, eles perdem força e o joelho fica sem apoio. A boa notícia: esses músculos podem ser fortalecidos em qualquer idade, com exercícios simples e seguros." },

  { id: "compara", tipo: "comparar", titulo: "Arraste e veja a diferença", sub: "Músculos fracos deixam o joelho sem apoio. Músculos fortes seguram o joelho no lugar.",
    antes: "img/q/joelho-fraco.jpg", depois: "img/q/joelho-forte.jpg", rotulos: ["Joelho fraco", "Joelho forte"] },

  { id: "estudo", tipo: "numero", titulo: "O exercício certo faz diferença", valor: 23, sufixo: "%",
    texto: "menos quedas: foi o que concluiu uma grande revisão de 108 estudos, com mais de 23 mil idosos, sobre programas de exercícios.",
    fonte: "Sherrington C. e col. Exercise for preventing falls in older people living in the community. Cochrane, 2019." },

  { id: "escala1", tipo: "escala", titulo: "Você concorda?", frase: "\"Fico com medo quando preciso levantar rápido.\"" },
  { id: "escala2", tipo: "escala", titulo: "Você concorda?", frase: "\"Evito escada sempre que posso.\"" },

  { id: "nivel", tipo: "escolha", titulo: "Hoje, {pessoa} consegue levantar da cadeira sem usar as mãos?",
    sub: "Se for testar agora, faça com alguém por perto.",
    opcoes: [{ id: "facil", t: "Sim, com facilidade" }, { id: "dificil", t: "Sim, mas com dificuldade" },
             { id: "maos", t: "Só usando as mãos" }, { id: "nao", t: "Prefiro não testar" }] },

  { id: "tempo", tipo: "escolha", titulo: "Quanto tempo por dia dá para separar?",
    opcoes: [{ id: "10", t: "10 minutos" }, { id: "15", t: "15 minutos" }] },

  { id: "metodo", tipo: "info", img: "img/professor.jpg", titulo: "Como funciona o Joelhos Fortes 60+",
    texto: "São 15 aulas curtas em vídeo, uma por dia, com exercícios na cadeira e em pé com apoio. Os movimentos seguem o programa Otago, usado em vários países para fortalecer as pernas e melhorar o equilíbrio de pessoas mais velhas." },

  { id: "carregando", tipo: "carregando", titulo: "Montando o plano de 15 dias…",
    pergunta: { id: "periodo", titulo: "Melhor horário para os exercícios?", opcoes: [{ id: "manha", t: "De manhã" }, { id: "tarde", t: "À tarde" }, { id: "noite", t: "À noite" }] } },

  { id: "captura", tipo: "captura", titulo: "O plano está pronto", sub: "Para onde enviamos o resultado?" },

  { id: "mapa", tipo: "mapa", titulo: "{nome}, este é o resultado", perfil: "Joelhos pedindo apoio", img: "img/q/pernas-fracas.jpg", pulsos: [{ x: 37, y: 43 }, { x: 63, y: 43 }],
    texto: "As respostas mostram pernas que precisam de força e de mais confiança nos movimentos do dia a dia: levantar, subir escada, andar. O plano começa no nível certo e sobe aos poucos.",
    medos: { cair: "Fortalecer as pernas e treinar o equilíbrio ajuda a andar com mais firmeza.", depender: "O objetivo é manter a independência nas tarefas do dia a dia.",
             parar: "Mais força nas pernas ajuda a voltar a sair com mais segurança.", piorar: "Começar agora, com movimentos leves, é o primeiro passo." } },

  { id: "projecao", tipo: "projecao", titulo: "Com {tempo} minutos por dia", dias: 15,
    antes: "img/q/joelho-fraco.jpg", depois: "img/q/joelho-forte.jpg", rotulos: ["Hoje", "Objetivo do programa"],
    texto: "até {data} o programa de 15 dias está completo. O objetivo: mais força nas pernas e mais firmeza para levantar e subir escada." },

  { id: "oferta", tipo: "oferta", titulo: "Joelhos Fortes 60+: programa de 15 dias" }
];
