/* 💌 ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
   Troque só o que está entre aspas " " ou crases ` `. Salve e aperte F5. */
window.CONTEUDO = {
  nomes: ["Seu nome", "Nome dela"],
  inicioDoNamoro: "2024-06-12",        // ANO-MÊS-DIA (coloque a data certa!). "" esconde o contador
  musica: "assets/musica/nossa-musica.mp3",

  /* ---------- BOLAS DA ÁRVORE (até 12) ---------- */
  bolas: [
    { foto: "assets/fotos/bola-01.jpg", titulo: "O começo",            frase: "Eu nem imaginava o que vinha pela frente." },
    { foto: "assets/fotos/bola-02.jpg", titulo: "Primeiro encontro",   frase: "Fingi que estava calmo. Não estava." },
    { foto: "assets/fotos/bola-03.jpg", titulo: "Seu sorriso",         frase: "Minha coisa favorita de todas." },
    { foto: "assets/fotos/bola-04.jpg", titulo: "Aquele passeio",      frase: "Um dia simples que virou lembrança boa." },
    { foto: "assets/fotos/bola-05.jpg", titulo: "Nós dois",            frase: "Do nosso jeitinho." },
    { foto: "assets/fotos/bola-06.jpg", titulo: "Risadas",             frase: "Daquelas de doer a barriga." },
    { foto: "assets/fotos/bola-07.jpg", titulo: "Nossa viagem",        frase: "Com você qualquer caminho é bom." },
    { foto: "assets/fotos/bola-08.jpg", titulo: "Comidinhas",          frase: "Dividir a sobremesa também é amor." },
    { foto: "assets/fotos/bola-09.jpg", titulo: "Dia de preguiça",     frase: "Meu lugar preferido é o seu abraço." },
    { foto: "assets/fotos/bola-10.jpg", titulo: "Orgulho",             frase: "Eu amo ver você conquistando o mundo." },
    { foto: "assets/fotos/bola-11.jpg", titulo: "Saudade boa",         frase: "Até quando você acabou de ir embora." },
    { foto: "assets/fotos/bola-12.jpg", titulo: "O que vem aí",        frase: "Muitos Natais juntos." },
  ],

  /* ---------- PRESENTES EMBAIXO DA ÁRVORE (1 a 5) ----------
     tipo: "vale", "bilhete", "promessa" ou "pista"
     Na pista, "leva" é o número do próximo presente (1 = o primeiro).
     Se quiser uma foto no presente, adicione: foto: "assets/fotos/arquivo.jpg" */
  presentes: [
    { tipo: "bilhete",  texto: "Você deixa meus dias muito mais bonitos." },
    { tipo: "vale",     texto: "Vale um jantar, no lugar que você escolher." },
    { tipo: "pista",    texto: "O próximo tem uma coisa que eu quero cumprir. Procure a caixa dourada...", leva: 4 },
    { tipo: "promessa", texto: "Prometo continuar escolhendo você, também nos dias difíceis." },
    { tipo: "vale",     texto: "Vale um dia inteiro de cinema em casa e cafuné." },
  ],

  /* ---------- CARTA NA ESTRELA ----------
     Linha em branco = novo parágrafo. Até 3 fotos (ou deixe fotos: []). */
  carta: {
    titulo: "Para o meu amor",
    texto: `
Se você chegou até aqui, a árvore já está toda acesa. Cada bola guarda um pedaço da gente, e ainda sobrou muita coisa que não coube nela.

Obrigado por ser minha companhia, minha calma e a minha parte favorita do ano inteiro.

Feliz Natal. Que esse seja só mais um dos muitos que ainda vamos viver juntos.
`,
    assinatura: "Com amor, eu",
    fotos: ["assets/fotos/carta-01.jpg", "assets/fotos/carta-02.jpg", "assets/fotos/carta-03.jpg"],
  },
};
