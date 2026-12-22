/* 💌 ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
   Troque só o que está entre aspas " " ou crases ` `. Salve e aperte F5. */
window.CONTEUDO = {
  nomes: ["Breno", "Mariana"],
  inicioDoNamoro: "2023-06-12",        // ANO-MÊS-DIA (coloque a data certa!). "" esconde o contador
  musica: "assets/musica/nossa-musica.mp3",

  /* ---------- BOLAS DA ÁRVORE (até 12) ---------- */
  bolas: [
    { foto: "assets/fotos/bola-01.jpeg", titulo: "O começo",            frase: "Aqui que começou a melhor fase da minha vida." },
    { foto: "assets/fotos/bola-02.jpeg", titulo: "Primeiro dia conhecendo o sogro",   frase: "Aqui eu já sabia que você era a menina certa." },
    { foto: "assets/fotos/bola-03.jpeg", titulo: "Seu sorriso",         frase: "Uma das coisas que mais gosto em você, ele ilumina meus dias." },
    { foto: "assets/fotos/bola-04.jpeg", titulo: "Aquele passeio",      frase: "Um encontro simples que virou uma lembrança tão boa." },
    { foto: "assets/fotos/bola-05.jpeg", titulo: "Nós dois",            frase: "Do nosso jeitinho." },
    { foto: "assets/fotos/bola-06.jpeg", titulo: "Momentos especiais ao seu lado",             frase: "Você foi a peça que faltava para deixar esses momentos perfeitos." },
    { foto: "assets/fotos/bola-07.jpeg", titulo: "Nossa viagem",        frase: "Com você qualquer lugar é bom." },
    { foto: "assets/fotos/bola-08.jpeg", titulo: "Bebidinhas",          frase: "Ficar locao de kisuco também é amor." },
    { foto: "assets/fotos/bola-09.jpeg", titulo: "Dia de preguiça",     frase: "Meu lugar preferido é estar com você." },
    { foto: "assets/fotos/bola-10.jpeg", titulo: "Orgulho",             frase: "Eu amo ver você conquistando o mundo." },
    { foto: "assets/fotos/bola-11.jpeg", titulo: "Saudade",         frase: "Até quando você acabou de ir embora..." },
    { foto: "assets/fotos/bola-12.jpeg", titulo: "O que vem aí",        frase: "Muitos Natais juntos. (E um beijo bem lindo de você, pra você)" },
  ],

  /* ---------- PRESENTES EMBAIXO DA ÁRVORE (1 a 5) ----------
     tipo: "vale", "bilhete", "promessa" ou "pista"
     Na pista, "leva" é o número do próximo presente (1 = o primeiro).
     Se quiser uma foto no presente, adicione: foto: "assets/fotos/arquivo.jpg" */
  presentes: [
    { tipo: "bilhete",  texto: "Você deixa meus dias muito mais felizes." },
    { tipo: "vale",     texto: "Vale um sushi do master, (desculpa mo, infelizmente é oq ta dando pra pagar kkkkkkkkkkk mas eu sei que vc vai ficar feliz com um sushizinho)" },
    { tipo: "pista",    texto: "O próximo tem uma coisa que eu quero cumprir. Pra sempre.", leva: 4 },
    { tipo: "promessa", texto: "Prometo continuar escolhendo você, também nos dias difíceis." },
    { tipo: "vale",     texto: "Vale um dia inteiro de cinema em casa e cafuné." },
  ],

  /* ---------- CARTA NA ESTRELA ----------
     Linha em branco = novo parágrafo. Até 3 fotos (ou deixe fotos: []). */
  carta: {
    titulo: "Para o meu amor",
    texto: `
Se você chegou até aqui, a árvore já está toda acesa. Cada bola guarda um pedaço da gente, e ainda sobrou muita coisa que não coube nela.

Todos os meus sentimentos não entram dentro de uma simples carta, mas. Obrigado por ser minha companhia, a pessoa que me completa e esse ser humano incrivel que você é. Sei que escolhi a pessoa certa desde o primeiro beijo, a primeira volta pelo centro, o primeiro encontro, enfim, 
desde que você entrou na minha vida, percebi que eu não estava completo, faltava você!
Quero que saiba que te amo com toda força do mundo, e, que mesmo com meus problemas, eu quero passar toda a minha vida com você.

Eu te amo muito meu amor!
`,
    assinatura: "Com amor, Breno.",
  },
};
