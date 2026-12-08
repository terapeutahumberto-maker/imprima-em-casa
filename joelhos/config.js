// Joelhos Fortes 60+ — configuração do funil (MVP)
window.CONFIG = {
  marca: "Joelhos Fortes 60+",
  logo: { img: "img/marca.svg", nome: "Joelhos Fortes", selo: "60+", frase: "Programa de 15 dias de exercícios em casa" },
  confianca: ["Pagamento seguro pela Naut", "Garantia de 7 dias", "Pix ou cartão em até 12x"],
  corDestaque: "#1d5f8a",
  corFundo: "#ffffff",
  pixel: "1550917000427281",          // Pixel exclusivo Joelhos Fortes 60+ (conta Vetor Nexo)

  garantia: {
    nome: "Garantia de 7 dias",
    dias: 7,
    texto: "Faça a primeira semana de aulas. Se o programa não for para você, peça o reembolso em até 7 dias e devolvemos 100% do valor, sem perguntas."
  },

  planos: [
    { id: "unico", nome: "Acesso completo", preco: 47.00, de: null, parcelas: 12, destaque: true,
      itens: ["15 aulas em vídeo, uma por dia", "Guia ilustrado + 3 bônus", "Pagamento único, acesso para sempre"],
      checkout: "https://pay.navenaut.com/8KESHG" }
  ],

  oferta: {
    duracao: "Programa de 15 dias",
    recebe: [
      { t: "15 aulas curtas em vídeo", d: "Uma por dia, de 10 a 13 minutos, para fazer junto com o professor. A primeira semana fica liberada na hora." },
      { t: "Na cadeira e em pé com apoio", d: "Sem exercício no chão e sem pulos. Começa no nível certo e sobe aos poucos." },
      { t: "Assista onde preferir", d: "Celular, tablet, computador ou TV." },
      { t: "Acesso para sempre", d: "Pode repetir o programa quantas vezes quiser." }
    ],
    bonus: [
      { t: "Guia: como se levantar com segurança depois de uma queda", d: "Passo a passo simples, para ter em casa." },
      { t: "Checklist da casa segura", d: "Pequenas mudanças em casa que ajudam a evitar tropeços." },
      { t: "Alongamentos na cama", d: "Rotina curta para fazer ao acordar e antes de dormir." }
    ],
    depoimentos: [],
    faq: [
      { p: "É assinatura?", r: "Não. O programa de 15 dias é um pagamento único de R$ 47. Quem quiser continuar depois pode entrar no Clube Joelhos Fortes, mas isso é opcional." },
      { p: "O acesso expira?", r: "Não. O acesso é para sempre e dá para repetir o programa quando quiser." },
      { p: "Dá para assistir na TV?", r: "Sim. Funciona no celular, tablet, computador e TV com internet." },
      { p: "Preciso de algum equipamento?", r: "Não. Só uma cadeira firme e um lugar para se apoiar, como uma bancada." },
      { p: "Como recebo o acesso?", r: "Logo depois do pagamento, pelo e-mail informado na compra. No Pix, o acesso chega em poucos minutos." },
      { p: "E se eu não conseguir fazer algum exercício?", r: "Cada exercício tem 3 níveis. Comece sentado e só passe para o próximo nível quando ficar fácil. Pare se sentir dor forte, tontura ou falta de ar." },
      { p: "Substitui o meu médico ou fisioterapeuta?", r: "Não. O programa complementa o acompanhamento profissional. Se tiver dúvida, converse com seu médico antes de começar." }
    ]
  },

  vsl: { src: "", capa: "" },

  rodape: {
    empresa: "Humberto Terapeuta",
    termos: "termos.html",
    privacidade: "privacidade.html",
    reembolso: "reembolso.html",
    aviso: "Este programa não substitui acompanhamento médico ou fisioterapêutico. Pare se sentir dor forte, tontura ou falta de ar, e procure um profissional de saúde."
  }
};
