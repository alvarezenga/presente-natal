/* Funcionamento. Para trocar fotos e textos, edite apenas conteudo.js */
(() => {
  "use strict";
  const C = window.CONTEUDO;
  const $ = s => document.querySelector(s);
  const criar = (tag, classe, texto) => {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  };
  if (!C) { document.body.textContent = "Há um erro no conteudo.js: confira aspas e vírgulas."; return; }
  const acaso = (a, b) => a + Math.random() * (b - a);
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("#nomes").textContent = C.nomes.join(" & ");

  /* ---------- Tempo juntos, ao vivo ---------- */
  function tempoJuntos() {
    if (!C.inicioDoNamoro) return;
    const [a, m, d] = C.inicioDoNamoro.split("-").map(Number);
    const ms = Date.now() - new Date(a, m - 1, d);
    if (ms < 0) return;
    const p = n => String(n).padStart(2, "0");
    $("#tempo").textContent = `juntos há ${Math.floor(ms / 864e5)} dias, ${p(Math.floor(ms / 36e5) % 24)}h ${p(Math.floor(ms / 6e4) % 60)}min ${p(Math.floor(ms / 1e3) % 60)}s`;
  }
  tempoJuntos();
  setInterval(tempoJuntos, 1000);

  /* ---------- Desenho da árvore ---------- */
  let s = `<svg viewBox="0 0 400 600">
    <defs><linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8a5f"/><stop offset="1" stop-color="#0b3a29"/></linearGradient></defs>
    <ellipse cx="200" cy="560" rx="195" ry="24" fill="#e9efff" opacity=".2"/>
    <rect x="178" y="480" width="44" height="72" rx="5" fill="#4b2c1c"/>`;
  // camadas de galhos: [topo, base, meia largura], de baixo para cima
  [[300, 500, 190], [220, 418, 165], [145, 325, 135], [85, 232, 100], [48, 150, 68]].forEach(([t, b, w]) => {
    let d = `M200 ${t} Q${200 + w * .35} ${b - 40} ${200 + w} ${b}`;
    for (let i = 1; i <= 6; i++) { const x = 200 + w - (2 * w * i) / 6; d += ` Q${x + w / 6} ${b - 22} ${x} ${b}`; }
    s += `<path d="${d} Q${200 - w * .35} ${b - 40} 200 ${t}Z" fill="url(#v)" stroke="#62b98c" stroke-opacity=".25" stroke-width="2"/>`;
  });
  const cores = ["#ffd766", "#ff6f86", "#8fe0ff", "#fff6e0"];
  let n = 0;
  [[150, 124, 250, 136], [116, 198, 282, 214], [86, 288, 312, 306], [58, 380, 338, 398], [34, 462, 368, 470]].forEach(([x1, y1, x2, y2]) => {
    const cy = Math.max(y1, y2) + 34;
    s += `<path d="M${x1} ${y1} Q200 ${cy} ${x2} ${y2}" fill="none" stroke="#d9b56a" opacity=".6"/>`;
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, u = 1 - t;
      const x = u * u * x1 + 400 * u * t + t * t * x2, y = u * u * y1 + 2 * u * t * cy + t * t * y2;
      s += `<circle class="luz" cx="${x}" cy="${y}" r="3.6" fill="currentColor" style="color:${cores[n % 4]};animation-delay:${-acaso(0, 2.4)}s;transition-delay:${n++ * 25}ms"/>`;
    }
  });
  $("#desenho").innerHTML = s + "</svg>";

  /* ---------- Janela ---------- */
  const janela = $("#janela"), miolo = $("#miolo");
  let depois = null;
  function abrir(...elementos) {
    miolo.replaceChildren(...elementos);
    if (!janela.open) janela.showModal();
    janela.scrollTop = 0;
  }
  $(".fechar").onclick = () => janela.close();
  janela.onclick = e => { if (e.target === janela) janela.close(); };
  janela.addEventListener("close", () => { if (depois) depois(); depois = null; });
  function imagem(src, alt) {
    const i = criar("img");
    i.alt = alt;
    i.onerror = () => i.replaceWith(criar("small", "", `Foto não encontrada: ${src}`));
    i.src = src;
    return i;
  }

  /* ---------- Bolas ---------- */
  // posições no desenho 400 x 600
  const lugares = [[200,125],[167,188],[237,197],[142,265],[208,275],[272,268],[112,353],[180,362],[250,348],[307,374],[145,446],[255,446]];
  const vistas = new Set();
  const bolas = C.bolas.slice(0, lugares.length);
  bolas.forEach((b, i) => {
    const bt = criar("button", "bola");
    bt.type = "button";
    bt.setAttribute("aria-label", b.titulo || `Foto ${i + 1}`);
    const [x, y] = lugares[i];
    bt.style.left = `${x / 4}%`;
    bt.style.top = `${y / 6}%`;
    bt.style.transitionDelay = `${.5 + i * .12}s`;
    bt.append(imagem(b.foto, ""));
    bt.onclick = () => {
      bt.style.transitionDelay = "0s";
      bt.classList.add("vista");
      vistas.add(i);
      abrir(imagem(b.foto, b.titulo), criar("h2", "", b.titulo), criar("p", "", b.frase));
      $("#aviso").textContent = vistas.size < bolas.length
        ? `${vistas.size} de ${bolas.length} lembranças descobertas`
        : "Você viu todas! Agora toque na estrela ★";
    };
    $("#bolas").append(bt);
  });

  /* ---------- Presentes ---------- */
  const estilos = [ // cor, cor escura, fita, largura, altura
    ["#b52d45","#6e1426","#f6e2ae",16,13], ["#2f7a57","#12432f","#e8c877",14,17], ["#4a5fa8","#232f63","#f9f1e1",17,12],
    ["#e0b85c","#96702a","#8d1c31",15,15], ["#f3e9d6","#c9b994","#a3243b",13,11]];
  const nomesTipo = { vale: "Vale-presente", bilhete: "Um bilhete", promessa: "Uma promessa", pista: "Uma pista" };
  const caixas = [];
  C.presentes.slice(0, 5).forEach((p, i) => {
    const [c, c2, fita, l, a] = estilos[i];
    const bt = criar("button", "caixa");
    bt.type = "button";
    bt.setAttribute("aria-label", `Abrir presente ${i + 1}`);
    bt.style.cssText = `--c:${c};--c2:${c2};--fita:${fita};--l:${l}cqw;--a:${a}cqw`;
    bt.append(criar("i"));
    bt.onclick = () => {
      bt.classList.add("aberta");
      bt.classList.remove("chamando");
      festa(bt, 40);
      const recado = criar("div", p.tipo === "vale" ? "recado vale" : "recado", p.texto);
      const partes = [criar("p", "tipo", nomesTipo[p.tipo] || "Para você"), recado];
      if (p.foto) partes.unshift(imagem(p.foto, ""));
      setTimeout(() => {
        abrir(...partes);
        if (p.tipo === "pista" && caixas[p.leva - 1]) depois = () => caixas[p.leva - 1].classList.add("chamando");
      }, 450);
    };
    caixas.push(bt);
    $("#presentes").append(bt);
  });

  /* ---------- Carta na estrela ---------- */
  function carta() {
    const d = criar("div", "carta");
    d.append(criar("h2", "", C.carta.titulo));
    [...C.carta.texto.trim().split(/\n\s*\n/), C.carta.assinatura].forEach((t, i, todos) => {
      const p = criar("p", i === todos.length - 1 ? "assina" : "", t.trim());
      p.style.animationDelay = `${i * .7}s`;
      d.append(p);
    });
    const fotos = criar("div", "fotos");
    (C.carta.fotos || []).slice(0, 3).forEach(f => fotos.append(imagem(f, "")));
    d.append(fotos);
    abrir(d);
  }
  function envelope() {
    const env = criar("div", "envelope");
    const selo = criar("button", "selo", "♥");
    selo.type = "button";
    selo.setAttribute("aria-label", "Romper o lacre e ler a carta");
    selo.onclick = carta;
    env.append(selo);
    abrir(env, criar("h2", "", C.carta.titulo), criar("p", "", "Toque no lacre para abrir."));
  }

  /* ---------- Estrela e música ---------- */
  const audio = $("#audio"), som = $("#som");
  if (C.musica) audio.src = C.musica;
  audio.onerror = () => (som.hidden = true);
  som.onclick = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
  audio.onplay = audio.onpause = () => {
    som.classList.toggle("mudo", audio.paused);
    som.setAttribute("aria-label", audio.paused ? "Tocar música" : "Pausar música");
  };
  $("#estrela").onclick = () => {
    if (document.body.classList.contains("acesa")) return envelope();
    document.body.classList.add("acesa");
    $("#estrela").setAttribute("aria-label", "Abrir a carta");
    $("#aviso").textContent = "Toque nas bolas e nos presentes. A carta está na estrela.";
    if (C.musica) { audio.volume = .5; audio.play().catch(() => {}); som.hidden = false; }
    festa($("#estrela"), 90);
  };

  /* ---------- Neve e faíscas ---------- */
  const tela = $("#neve"), ctx = tela.getContext("2d");
  let W, H, flocos = [], faiscas = [];
  function medir() {
    const r = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    tela.width = W * r; tela.height = H * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    flocos = Array.from({ length: calmo ? 0 : Math.min(100, W / 10) }, () => ({ x: acaso(0, W), y: acaso(0, H), r: acaso(.7, 2.6) }));
  }
  addEventListener("resize", medir);
  medir();
  function festa(el, qtd) {
    if (calmo) return;
    const b = el.getBoundingClientRect();
    for (let i = 0; i < qtd; i++) {
      const a = acaso(0, 6.3), v = acaso(1, 6);
      faiscas.push({ x: b.x + b.width / 2, y: b.y + b.height / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, vida: 1, cor: cores[i % 4] });
    }
  }
  (function quadro(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#fff";
    for (const f of flocos) {
      f.y += f.r * .3; f.x += Math.sin(t / 1500 + f.r * 9) * .25;
      if (f.y > H) { f.y = -4; f.x = acaso(0, W); }
      ctx.globalAlpha = .3 + f.r / 5;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.3); ctx.fill();
    }
    faiscas = faiscas.filter(p => (p.vida -= .014) > 0);
    for (const p of faiscas) {
      p.x += p.vx; p.y += p.vy; p.vy += .08; p.vx *= .98;
      ctx.globalAlpha = p.vida; ctx.fillStyle = p.cor;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2.5, 0, 6.3); ctx.fill();
    }
    requestAnimationFrame(quadro);
  })(0);
})();
