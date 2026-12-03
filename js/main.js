/* DP&S Advogados — interações da proposta */
(() => {
  "use strict";

  const WHATS = "5561991191248";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const img = (id, w = 1200, h = 675) => `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&q=78&auto=format`;

  /* =======================================================
     Conteúdo: situações por área
     ======================================================= */
  const AREAS = {
    trabalho: { nome: "Direito do Trabalho", curto: "Trabalho" },
    inss: { nome: "Direito Previdenciário", curto: "INSS e benefícios" },
    familia: { nome: "Direito de Família", curto: "Família" },
    consumo: { nome: "Consumidor e Contratos", curto: "Consumo e contratos" }
  };

  const SITUACOES = {
    trabalho: [
      {
        frase: "Fui demitido e não recebi tudo",
        titulo: "Verbas rescisórias",
        desc: "Ao fim do contrato, a empresa tem 10 dias para pagar saldo de salário, aviso prévio, férias com 1/3, 13º proporcional e liberar o FGTS com a multa de 40%. Se algo faltou, dá para cobrar, com correção.",
        docs: ["Carteira de trabalho", "Termo de rescisão (TRCT)", "Contracheques", "Extrato do FGTS"],
        foto: "photo-1587293852726-70cdb56c2866"
      },
      {
        frase: "Sofri um acidente ou adoeci por causa do trabalho",
        titulo: "Acidente e doença do trabalho",
        desc: "Quem se afasta por acidente ou doença ligada ao trabalho pode ter estabilidade de 12 meses após voltar, depósitos de FGTS durante o afastamento e indenização por danos materiais e morais.",
        docs: ["CAT, se foi emitida", "Atestados e laudos", "Exames", "Carteira de trabalho"],
        foto: "photo-1504307651254-35680f356dfd"
      },
      {
        frase: "Trabalho exposto a risco, calor, ruído ou produtos químicos",
        titulo: "Insalubridade e periculosidade",
        desc: "Atividades insalubres dão direito a adicional de 10%, 20% ou 40% do salário mínimo. Atividades perigosas, como com eletricidade ou inflamáveis, dão 30% sobre o salário. Se você não recebe, pode cobrar os últimos 5 anos.",
        docs: ["Contracheques", "Descrição da função", "Fotos do local, se tiver", "PPP, se tiver"],
        foto: "photo-1527613426441-4da17471b66d"
      },
      {
        frase: "Fui demitido por justa causa e não concordo",
        titulo: "Reversão de justa causa",
        desc: "A justa causa exige falta grave e provada. Quando é aplicada sem motivo suficiente, a Justiça pode convertê-la em demissão comum, e você recebe aviso prévio, multa do FGTS, seguro-desemprego e as demais verbas.",
        docs: ["Carta de demissão", "Advertências recebidas", "Mensagens e e-mails", "Nomes de testemunhas"],
        foto: "photo-1454165804606-c3d57bc86b40"
      },
      {
        frase: "A empresa não cumpre o que deve e quero sair",
        titulo: "Rescisão indireta",
        desc: "Salário atrasado, FGTS sem depósito, assédio ou desvio de função são faltas graves da empresa. Nesses casos você pode encerrar o contrato e receber tudo como se tivesse sido demitido sem justa causa.",
        docs: ["Contracheques", "Extrato do FGTS", "Provas do problema", "Carteira de trabalho"],
        foto: "photo-1581578731548-c64695cc6952"
      }
    ],
    inss: [
      {
        frase: "O INSS negou meu auxílio-doença",
        titulo: "Auxílio por incapacidade",
        desc: "Se você não consegue trabalhar por doença ou lesão e o INSS negou ou cortou o benefício, é possível recorrer ou entrar na Justiça, com nova perícia e pagamento dos valores atrasados.",
        docs: ["Carta de indeferimento", "Laudos e exames", "Receitas", "Número do benefício"],
        foto: "photo-1532938911079-1b06ac7ceec7"
      },
      {
        frase: "Quero saber quando posso me aposentar",
        titulo: "Aposentadorias",
        desc: "Por idade, tempo de contribuição, especial ou da pessoa com deficiência: analisamos seu histórico, encontramos períodos que faltam no CNIS e calculamos a regra que paga mais.",
        docs: ["Documento com foto", "Carteiras de trabalho", "Extrato do CNIS", "Carnês, se pagou como autônomo"],
        foto: "photo-1576765608535-5f04d1e3f289"
      },
      {
        frase: "Meu filho tem autismo e precisa de apoio",
        titulo: "BPC/LOAS para pessoas com autismo",
        desc: "O BPC paga um salário mínimo por mês à pessoa com deficiência, incluindo o autismo, de família de baixa renda. Não exige contribuição ao INSS. Ajudamos a reunir os laudos e a comprovar a renda.",
        docs: ["Laudo médico com CID", "CadÚnico atualizado", "Documentos da família", "Comprovante de renda"],
        foto: "photo-1609220136736-443140cffec6"
      },
      {
        frase: "Fiquei com sequela de um acidente",
        titulo: "Auxílio-acidente",
        desc: "Se um acidente deixou sequela que reduz sua capacidade de trabalho, o INSS paga uma indenização mensal que pode ser recebida junto com o salário, até a aposentadoria.",
        docs: ["Laudos e exames", "Boletim ou CAT", "Carteira de trabalho", "Histórico de benefícios"],
        foto: "photo-1559526324-4b87b5e36e44"
      },
      {
        frase: "Perdi alguém que sustentava a casa",
        titulo: "Pensão por morte",
        desc: "Cônjuge, companheiro e filhos de quem contribuía para o INSS podem ter direito à pensão. Também atuamos quando é preciso provar união estável ou a qualidade de segurado.",
        docs: ["Certidão de óbito", "Certidão de casamento ou provas da união", "Documentos dos dependentes", "Carteira de trabalho do falecido"],
        foto: "photo-1544027993-37dbfe43562a"
      }
    ],
    familia: [
      {
        frase: "Quero me divorciar",
        titulo: "Divórcio e separação",
        desc: "Consensual ou litigioso, em cartório ou na Justiça. Cuidamos da partilha de bens, da guarda e da pensão no mesmo processo, para resolver tudo de uma vez.",
        docs: ["Certidão de casamento", "Documentos dos bens", "Certidão dos filhos", "Comprovantes de renda"],
        foto: "photo-1450101499163-c8848c66ca85"
      },
      {
        frase: "Preciso pedir, revisar ou cobrar pensão",
        titulo: "Pensão alimentícia",
        desc: "Fixamos o valor de acordo com a necessidade de quem recebe e a possibilidade de quem paga, pedimos revisão quando a vida muda e cobramos pensão atrasada.",
        docs: ["Certidão de nascimento", "Gastos da criança", "Renda de quem paga, se souber", "Decisão anterior, se houver"],
        foto: "photo-1511895426328-dc8714191300"
      },
      {
        frase: "Quero definir a guarda dos meus filhos",
        titulo: "Guarda e convivência",
        desc: "Guarda compartilhada ou unilateral e um calendário de convivência que funcione na prática, sempre a partir do interesse da criança.",
        docs: ["Certidão de nascimento", "Comprovante de residência", "Rotina da criança", "Decisões anteriores"],
        foto: "photo-1609220136736-443140cffec6"
      },
      {
        frase: "Alguém da família faleceu e deixou bens",
        titulo: "Inventário",
        desc: "Fazemos o inventário em cartório, quando há acordo, ou na Justiça. Organizamos a partilha, os impostos e a transferência dos bens aos herdeiros.",
        docs: ["Certidão de óbito", "Documentos dos herdeiros", "Documentos dos bens", "Testamento, se houver"],
        foto: "photo-1518600506278-4e8ef466b810"
      }
    ],
    consumo: [
      {
        frase: "Fui cobrado ou negativado sem dever",
        titulo: "Direitos do consumidor",
        desc: "Cobrança indevida, nome negativado sem motivo, produto com defeito ou serviço não entregue. Pedimos a correção, a devolução em dobro quando cabe e indenização por danos.",
        docs: ["Faturas e cobranças", "Protocolos de atendimento", "Prints e e-mails", "Consulta ao SPC/Serasa"],
        foto: "photo-1534723452862-4c874018d66d"
      },
      {
        frase: "Os juros do meu financiamento estão altos demais",
        titulo: "Contratos de financiamento",
        desc: "Revisamos contratos de veículo, imóvel e empréstimo para identificar juros e tarifas abusivas, e buscamos a redução das parcelas ou a devolução do que foi pago a mais.",
        docs: ["Contrato", "Boletos ou extrato das parcelas", "Documento do bem", "Comprovantes de pagamento"],
        foto: "photo-1559526324-4b87b5e36e44"
      },
      {
        frase: "Desisti do consórcio e não recebi de volta",
        titulo: "Consórcios",
        desc: "Quem desiste ou é excluído do consórcio tem direito à devolução do que pagou, com correção. Cobramos as administradoras que retêm valores ou atrasam a restituição.",
        docs: ["Contrato do consórcio", "Comprovantes de pagamento", "Extrato do grupo", "Pedido de cancelamento"],
        foto: "photo-1600880292203-757bb62b4baf"
      },
      {
        frase: "Sofri um prejuízo causado por outra pessoa ou empresa",
        titulo: "Responsabilidade civil",
        desc: "Acidentes de trânsito, danos ao imóvel, erros de prestadores de serviço: quem causa o dano deve repará-lo. Calculamos o prejuízo e buscamos a indenização.",
        docs: ["Boletim de ocorrência", "Fotos e vídeos", "Orçamentos e notas", "Contatos de testemunhas"],
        foto: "photo-1521791136064-7986c2920216"
      }
    ]
  };

  const EQUIPE = [
    { nome: "Weslley de Paula", oab: "Sócio, OAB/DF 31.272", foto: "2024/10/Weslley-de-Paula-%E2%80%93-OAB_DF-31.272.jpg" },
    { nome: "Thaianne de Souza Lopes Neves", oab: "OAB/DF 57.157", foto: "2024/10/Thaianne-de-Souza-Lopes-Neves-OAB_DF-57.157.jpg" },
    { nome: "Gabriel Alves de Faria", oab: "OAB/DF 76.685", foto: "2024/10/Gabriel-Alves-de-Faria-OAB_DF-76.685.jpg" },
    { nome: "Izabelle Ferreira Alves", oab: "OAB/DF 67.494", foto: "2024/10/Izabelle-Ferreira-Alves-%E2%80%93-OAB_DF-67.494.jpg" },
    { nome: "Matheus Soares da Costa", oab: "OAB/DF 67.386", foto: "2024/10/Matheus-Soares-da-Costa-OAB_DF-67.386.jpg" },
    { nome: "Palloma Mayara Araújo Lara", oab: "OAB/DF 70.289", foto: "2024/10/Palloma-Mayara-Araujo-Lara-OAB_DF-70.289.jpg" },
    { nome: "Bárbara Raquel Abreu Sousa", oab: "OAB/DF 54.845", foto: "2024/10/Barbara-Raquel-Abreu-Sousa-%E2%80%93-OAB_DF-54.845.jpg" },
    { nome: "Anna Luísa Sousa e Silva", oab: "OAB/DF 52.766", foto: "2024/10/Anna-Luisa-Sousa-e-Silva-OAB_DF-52.766.jpg" },
    { nome: "Matheus de Araújo Sakamoto", oab: "OAB/MG 166.899 e OAB/SP 499.557", foto: "2025/01/Matheus-de-Araujo-Sakamoto-OABMG-166.899-e-OABSP-499.557.jpg" },
    { nome: "Raphael Gonçalves de Brito Simão", oab: "Advogado", foto: "2024/10/Raphael-Goncalves-de-Brito-Simao.jpg" }
  ];

  const DEPOIMENTOS = [
    { t: "Ótimo atendimento pela equipe, em especial destaco a Dra. Ingrid pelo excelente acolhimento e atenção. Profissionalismo impecável, recomendo de olhos fechados.", a: "Edileusa Nunes" },
    { t: "Apesar de o processo ter levado mais tempo do que o esperado, entendo que os prazos do Judiciário também influenciam. O escritório sempre demonstrou profissionalismo e dedicação.", a: "Helmo Ramos" },
    { t: "Essa foi a segunda vez que assinei com o escritório, e foram duas experiências excelentes. Muito obrigado pelo esforço e pela dedicação.", a: "Diego Marques" },
    { t: "Fui bem recebida, tive toda a atenção necessária e me senti segura durante o atendimento. São profissionais atenciosos e competentes.", a: "Cleia Santana" },
    { t: "Pessoal muito atencioso e prestativo, sempre dispostos a ajudar e esclarecer as dúvidas. Recomendo o escritório pela atenção e profissionalismo!", a: "Luana Lopes" }
  ];

  /* =======================================================
     Cabeçalho e menu
     ======================================================= */
  const topo = $("#topo");
  const toggle = $("#menuToggle");
  toggle.addEventListener("click", () => {
    const aberto = topo.classList.toggle("menu-aberto");
    toggle.setAttribute("aria-expanded", aberto);
    document.body.classList.toggle("travado", aberto);
  });
  $$("#menu a").forEach(a => a.addEventListener("click", () => {
    topo.classList.remove("menu-aberto");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("travado");
  }));

  /* =======================================================
     Hero: a janela em arco
     ======================================================= */
  const temGsap = !!(window.gsap && window.ScrollTrigger);
  const animar = temGsap && !semMovimento;
  if (!animar) document.documentElement.classList.add("sem-movimento");
  if (temGsap) gsap.registerPlugin(ScrollTrigger);

  const hero = $(".hero");
  const palco = $(".hero__palco");
  const cena = $(".hero__cena");
  const fotosWrap = $(".hero__fotos");
  const janela = $(".janela");
  const heroFatos = $(".hero__fatos");
  const legenda = $("#legenda");
  const fotos = $$(".hero__foto");
  const LEGENDAS = ["Trabalho", "INSS", "Família"];

  // recorte da foto: 0 = só a janela, 1 = tela inteira; "abre" faz a janela nascer de baixo para cima
  const recorte = { abre: animar ? 0 : 1, k: 0 };
  function aplicarRecorte() {
    const p = palco.getBoundingClientRect();
    const j = janela.getBoundingClientRect();
    const cs = getComputedStyle(janela);
    const R = parseFloat(cs.borderTopLeftRadius), r = parseFloat(cs.borderBottomLeftRadius);
    const alturaAberta = j.height * recorte.abre;
    const ja = { t: j.bottom - p.top - alturaAberta, l: j.left - p.left, r: p.right - j.right, b: p.bottom - j.bottom };
    const q = 1 - recorte.k;
    cena.style.clipPath = `inset(${ja.t * q}px ${ja.r * q}px ${ja.b * q}px ${ja.l * q}px round ${R * q}px ${R * q}px ${r * q}px ${r * q}px)`;
    // a foto inteira cabe na janela e cresce junto com ela, sempre enquadrada
    const w = p.width - (ja.l + ja.r) * q, h = p.height - (j.top - p.top + ja.b) * q;
    const esc = Math.max(w / p.width, h / p.height) * (1 + .12 * q);
    const cx = (ja.l - ja.r) / 2 * q, cy = ((j.top - p.top) - ja.b) / 2 * q;
    fotosWrap.style.transform = `translate(${cx}px, ${cy}px) scale(${esc})`;
  }

  let contou = false;
  function contar() {
    if (contou) return;
    contou = true;
    $$("[data-contar]", heroFatos).forEach(el => {
      const alvo = parseFloat(el.dataset.contar);
      const dec = +(el.dataset.dec || 0);
      const t0 = performance.now();
      const passo = now => {
        const k = easeOut(clamp((now - t0) / 1600));
        el.textContent = (alvo * k).toFixed(dec).replace(".", ",");
        if (k < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    });
  }

  // as fotos se revezam dentro da janela
  let fotoI = 0;
  function proximaFoto() {
    fotoI = (fotoI + 1) % fotos.length;
    fotos.forEach((f, i) => f.classList.toggle("ativa", i === fotoI));
    legenda.classList.add("trocando");
    setTimeout(() => { legenda.textContent = LEGENDAS[fotoI]; legenda.classList.remove("trocando"); }, 450);
  }
  if (!semMovimento) setInterval(proximaFoto, 5200);

  if (animar) {
    // rolagem suave
    let lenis = null;
    if (window.Lenis) {
      lenis = new Lenis({ lerp: .09, wheelMultiplier: .9 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      $$(".modal, .carrossel").forEach(el => el.setAttribute("data-lenis-prevent", ""));
      new MutationObserver(() => document.body.classList.contains("travado") ? lenis.stop() : lenis.start())
        .observe(document.body, { attributes: true, attributeFilter: ["class"] });
      $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
        const alvo = a.getAttribute("href").length > 1 && $(a.getAttribute("href"));
        if (!alvo || a.hasAttribute("data-abrir-form")) return;
        e.preventDefault();
        lenis.scrollTo(alvo, { offset: alvo === hero ? 0 : -64, duration: 1.6 });
      }));
    }

    // abertura: cortina com o monograma, depois o título se monta e a janela se abre
    const palavras = $$(".palavra");
    gsap.set(palavras, { yPercent: 110, opacity: 0 });
    gsap.set([".selo-google", ".hero__sub", ".hero__acoes", ".hero__rolar"], { y: 24, opacity: 0 });
    aplicarRecorte();
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .from(".cortina__marca > span", { yPercent: 120, opacity: 0, duration: .85, stagger: .07 })
      .to(".cortina__marca", { opacity: 0, y: -30, duration: .45, ease: "power2.in" }, "+=.1")
      .to("#cortina", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "-=.15")
      .set("#cortina", { display: "none" })
      .to(palavras, { yPercent: 0, opacity: 1, duration: 1.3, stagger: .06 }, "-=.55")
      .to(recorte, { abre: 1, duration: 1.5, ease: "expo.inOut", onUpdate: aplicarRecorte }, "<.15")
      .to([".selo-google", ".hero__sub", ".hero__acoes", ".hero__rolar"], { y: 0, opacity: 1, duration: 1, stagger: .08 }, "<.5");

    // rolagem: as palavras se afastam e a janela cresce até virar a tela inteira
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero, start: "top top", end: "bottom bottom", scrub: .8, invalidateOnRefresh: true,
        onUpdate: s => { if (s.progress > .72) contar(); },
        onRefresh: aplicarRecorte
      }
    });
    tl.to(".hero__rolar", { opacity: 0, duration: .06 }, 0)
      .to([".selo-google", ".hero__sub", ".hero__acoes"], { y: -30, opacity: 0, duration: .09, stagger: .015, ease: "power1.in" }, 0)
      .to('.palavra[data-lado="-1"]', { x: () => -innerWidth * .5, opacity: 0, duration: .26, stagger: { each: .02, from: "end" }, ease: "power2.inOut" }, .03)
      .to('.palavra[data-lado="1"]', { x: () => innerWidth * .5, opacity: 0, duration: .26, stagger: .02, ease: "power2.inOut" }, .03)
      .to('.palavra[data-lado="0"]', { yPercent: 140, opacity: 0, duration: .24, stagger: .03, ease: "power2.inOut" }, .04)
      .to(janela, { opacity: 0, duration: .1 }, .14)
      .to(recorte, { k: 1, duration: .48, ease: "power2.inOut", onUpdate: aplicarRecorte }, .1)
      .to(".hero__veu", { opacity: 1, duration: .14 }, .5)
      .fromTo(heroFatos, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .18, ease: "power2.out" }, .6)
      .from(".fatos > div", { y: 40, opacity: 0, duration: .14, stagger: .03, ease: "power2.out" }, .66)
      .to({}, { duration: .12 });
    addEventListener("resize", aplicarRecorte);
    document.fonts && document.fonts.ready.then(() => { aplicarRecorte(); ScrollTrigger.refresh(); });
  } else {
    aplicarRecorte();
    addEventListener("resize", aplicarRecorte);
    contar();
  }

  /* =======================================================
     Situações
     ======================================================= */
  const lista = $("#listaSit");
  const abas = $(".abas");
  const pImg = $("#painelImg"), pImg2 = $("#painelImg2");
  const partesTxt = ["#painelArea", "#painelTitulo", "#painelDesc", ".painel__docs"].map(s => $(s));
  let areaAtual = "trabalho";
  let sitAtual = 0;

  function montarLista(area) {
    lista.innerHTML = SITUACOES[area].map((s, i) =>
      `<li><button type="button" role="option" data-i="${i}" aria-selected="${i === 0}">${s.frase}</button></li>`
    ).join("");
    $$("button", lista).forEach(b => {
      b.addEventListener("click", () => escolher(+b.dataset.i));
      b.addEventListener("mouseenter", () => { if (matchMedia("(hover:hover)").matches) escolher(+b.dataset.i); });
    });
  }

  // troca da foto: a nova entra numa cortina da direita para a esquerda
  let trocaId = 0;
  function trocarFoto(src) {
    if (!animar) { pImg.src = src; return; }
    const id = ++trocaId;
    const nova = new Image();
    const pronta = new Promise(ok => { nova.onload = nova.onerror = ok; setTimeout(ok, 2500); });
    nova.src = src;
    pronta.then(() => {
      if (id !== trocaId) return;
      pImg2.src = src;
      gsap.killTweensOf([pImg, pImg2]);
      gsap.fromTo(pImg2, { clipPath: "inset(0 0 0 100%)", scale: 1.18 }, { clipPath: "inset(0 0 0 0%)", scale: 1, duration: 1.05, ease: "expo.inOut" });
      gsap.fromTo(pImg, { xPercent: 0 }, {
        xPercent: -12, duration: 1.05, ease: "expo.inOut",
        onComplete: () => {
          if (id !== trocaId) return;
          const fim = () => { if (id === trocaId) { gsap.set(pImg, { xPercent: 0 }); gsap.set(pImg2, { clipPath: "inset(0 0 0 100%)" }); } };
          pImg.onload = pImg.onerror = () => { pImg.onload = pImg.onerror = null; requestAnimationFrame(fim); };
          pImg.src = src;
        }
      });
    });
  }

  function escolher(i, imediato = false) {
    if (i === sitAtual && !imediato) return;
    sitAtual = i;
    $$("button", lista).forEach(b => b.setAttribute("aria-selected", +b.dataset.i === i));
    const s = SITUACOES[areaAtual][i];
    const aplicarTexto = () => {
      $("#painelArea").textContent = AREAS[areaAtual].nome;
      $("#painelTitulo").textContent = s.titulo;
      $("#painelDesc").textContent = s.desc;
      $("#painelDocs").innerHTML = s.docs.map(d => `<li>${d}</li>`).join("");
    };
    if (imediato || !animar) { aplicarTexto(); pImg.src = img(s.foto, 900, 1100); return; }
    trocarFoto(img(s.foto, 900, 1100));
    gsap.killTweensOf(partesTxt);
    clearTimeout(trocaTimer);
    gsap.to(partesTxt, { opacity: 0, y: -8, duration: .18, stagger: .025, ease: "power1.in" });
    trocaTimer = setTimeout(() => {
      aplicarTexto();
      gsap.killTweensOf(partesTxt);
      gsap.fromTo(partesTxt, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: "power3.out" });
      gsap.from("#painelDocs li", { opacity: 0, scale: .9, duration: .4, stagger: .04, delay: .2, ease: "back.out(2)" });
    }, 260);
  }
  let trocaTimer;

  // marcador deslizante das abas
  const marcador = document.createElement("span");
  marcador.className = "abas__marcador";
  marcador.setAttribute("aria-hidden", "true");
  abas.prepend(marcador);
  abas.classList.add("tem-marcador");
  function moverMarcador() {
    const a = $('.aba[aria-selected="true"]', abas);
    marcador.style.width = a.offsetWidth + "px";
    marcador.style.height = a.offsetHeight + "px";
    marcador.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop - 6}px)`;
  }
  addEventListener("resize", moverMarcador);
  document.fonts && document.fonts.ready.then(moverMarcador);

  $$(".aba").forEach(aba => aba.addEventListener("click", () => {
    if (aba.dataset.area === areaAtual) return;
    $$(".aba").forEach(a => a.setAttribute("aria-selected", a === aba));
    moverMarcador();
    areaAtual = aba.dataset.area;
    sitAtual = -1;
    montarLista(areaAtual);
    escolher(0);
    if (animar) gsap.from($$("li", lista), { opacity: 0, x: -24, duration: .6, stagger: .05, ease: "power3.out" });
  }));

  // pré-carrega fotos das situações
  window.addEventListener("load", () => {
    Object.values(SITUACOES).flat().forEach(s => { const i = new Image(); i.src = img(s.foto, 900, 1100); });
  });

  montarLista(areaAtual);
  escolher(0, true);
  moverMarcador();
  $("#painelCta").addEventListener("click", () => abrirForm({ area: areaAtual, situacao: SITUACOES[areaAtual][sitAtual].frase }));

  /* =======================================================
     Prazo trabalhista
     ======================================================= */
  const dataSaida = $("#dataSaida");
  const arco = $("#arco");
  const relogio = $(".relogio");
  const CIRC = 2 * Math.PI * 88;
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  dataSaida.max = hoje.toISOString().slice(0, 10);

  dataSaida.addEventListener("change", () => {
    const v = dataSaida.value;
    if (!v) return;
    const [y, m, d] = v.split("-").map(Number);
    const saida = new Date(y, m - 1, d);
    const limite = new Date(y + 2, m - 1, d);
    const dias = Math.round((limite - hoje) / 864e5);
    const totalDias = Math.round((limite - saida) / 864e5);
    const num = $("#relogioNum"), unid = $("#relogioUnid"), msg = $("#relogioMsg");
    const fmt = limite.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
    $("#prazoCta").hidden = false;

    if (saida > hoje) {
      relogio.classList.remove("vencido");
      arco.style.strokeDashoffset = 0;
      num.textContent = "2"; unid.textContent = "anos de prazo";
      msg.textContent = "Essa data ainda não chegou. O prazo de 2 anos começa a contar no dia seguinte ao fim do contrato.";
      return;
    }
    if (dias <= 0) {
      relogio.classList.add("vencido");
      arco.style.strokeDashoffset = CIRC;
      num.textContent = "0"; unid.textContent = "dias restantes";
      msg.textContent = `O prazo de 2 anos terminou em ${fmt}. Ainda assim, vale conversar: há situações com regras diferentes e outras áreas, como o INSS, que podem se aplicar.`;
      return;
    }
    relogio.classList.remove("vencido");
    arco.style.strokeDashoffset = CIRC * (1 - dias / totalDias);
    if (dias > 60) {
      const meses = Math.floor(dias / 30.44);
      num.textContent = meses; unid.textContent = meses === 1 ? "mês restante" : "meses restantes";
    } else {
      num.textContent = dias; unid.textContent = dias === 1 ? "dia restante" : "dias restantes";
    }
    msg.textContent = `Você pode entrar com a ação até ${fmt}. Quanto antes, mais meses de direitos você recupera.`;
  });
  arco.style.strokeDasharray = CIRC;
  $("#prazoCta").addEventListener("click", () => abrirForm({ area: "trabalho" }));

  /* =======================================================
     Trilha do método
     ======================================================= */
  const trilha = $("#trilha");
  const passos = $$("li", trilha);
  function trilhaQuadro() {
    const r = trilha.getBoundingClientRect();
    const p = semMovimento ? 1 : clamp((innerHeight * .8 - r.top) / (r.height + innerHeight * .25));
    trilha.style.setProperty("--p", p);
    passos.forEach((li, i) => li.classList.toggle("ativo", p >= (i / passos.length) + .02));
  }

  /* =======================================================
     Equipe
     ======================================================= */
  const carrossel = $("#carrossel");
  carrossel.innerHTML = EQUIPE.map(m => `
    <li class="membro">
      <div class="membro__foto"><img src="https://dpsadvogados.com.br/wp-content/uploads/${m.foto}" alt="Foto de ${m.nome}" loading="lazy" width="720" height="1080"></div>
      <h3>${m.nome}</h3>
      <p>${m.oab}</p>
    </li>`).join("");

  $$(".seta").forEach(b => b.addEventListener("click", () => {
    const passo = $(".membro", carrossel).offsetWidth + 20;
    carrossel.scrollBy({ left: passo * +b.dataset.dir * 2, behavior: semMovimento ? "auto" : "smooth" });
  }));
  (() => { // arrastar com o mouse
    let x0, s0, ativo = false, moveu = false;
    carrossel.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      ativo = true; moveu = false; x0 = e.clientX; s0 = carrossel.scrollLeft;
    });
    window.addEventListener("pointermove", e => {
      if (!ativo) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4) { moveu = true; carrossel.classList.add("arrastando"); }
      carrossel.scrollLeft = s0 - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!ativo) return;
      ativo = false;
      if (moveu) {
        carrossel.classList.remove("arrastando");
        const passo = $(".membro", carrossel).offsetWidth + 20;
        carrossel.scrollTo({ left: Math.round(carrossel.scrollLeft / passo) * passo, behavior: "smooth" });
      }
    });
  })();

  /* =======================================================
     Depoimentos
     ======================================================= */
  const cit = $("#citacao");
  const citNav = $("#citNav");
  let citI = 0, citTimer;
  citNav.innerHTML = DEPOIMENTOS.map((d, i) => `<button type="button" aria-label="Depoimento de ${d.a}"></button>`).join("");
  function mostrarCit(i) {
    citI = (i + DEPOIMENTOS.length) % DEPOIMENTOS.length;
    const d = DEPOIMENTOS[citI];
    const aplicar = () => {
      $("#citTexto").textContent = d.t;
      $("#citAutor").innerHTML = `${d.a}<small>Avaliação no Google</small>`;
      $$("button", citNav).forEach((b, j) => b.setAttribute("aria-current", j === citI));
      cit.classList.remove("trocando");
    };
    if (semMovimento || !$("#citTexto").textContent) return aplicar();
    cit.classList.add("trocando");
    setTimeout(aplicar, 380);
  }
  function autoCit() { clearInterval(citTimer); if (!semMovimento) citTimer = setInterval(() => mostrarCit(citI + 1), 7000); }
  $$("button", citNav).forEach((b, i) => b.addEventListener("click", () => { mostrarCit(i); autoCit(); }));
  cit.addEventListener("mouseenter", () => clearInterval(citTimer));
  cit.addEventListener("mouseleave", autoCit);
  mostrarCit(0); autoCit();

  /* =======================================================
     Laço de rolagem (cabeçalho e trilha)
     ======================================================= */
  let pedido = false;
  function quadro() {
    pedido = false;
    topo.classList.toggle("solido", scrollY > (animar ? hero.offsetHeight - innerHeight - 10 : 40));
    trilhaQuadro();
  }
  const agendar = () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } };
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", agendar);
  quadro();

  /* =======================================================
     Animações de entrada pela página
     ======================================================= */
  if (animar) {
    const aoEntrar = (el, extra = {}) => ({ trigger: el, start: "top 86%", once: true, ...extra });

    // títulos: cada palavra sobe de dentro de uma máscara
    $$(".titulo-secao").forEach(h => {
      const quebrar = no => {
        [...no.childNodes].forEach(n => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(p => {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.append(" "); return; }
              const m = document.createElement("span"); m.className = "mascara";
              const i = document.createElement("span"); i.className = "mascara__i"; i.textContent = p;
              m.append(i); frag.append(m);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && n.tagName !== "BR") quebrar(n);
        });
      };
      quebrar(h);
      gsap.from($$(".mascara__i", h), { yPercent: 115, rotate: 4, duration: 1.15, stagger: .055, ease: "expo.out", scrollTrigger: aoEntrar(h) });
    });

    // blocos que sobem e aparecem
    const SOBE = [".situacoes__intro", ".abas", ".prazo__txt > p", ".prazo__campo", ".prazo__aviso", ".metodo__cab > p",
      ".equipe__setas", ".depoimentos__nota", ".citacao", ".sede__end", ".sede__contatos", ".sede__acoes", ".rodape__links", ".rodape__legal"];
    $$(SOBE.join(",")).forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: aoEntrar(el) }));

    // situações: lista em cascata e painel que se desdobra
    gsap.from($$("li", lista), { opacity: 0, x: -30, duration: .9, stagger: .07, ease: "power3.out", scrollTrigger: aoEntrar(".situacoes__corpo") });
    gsap.from("#painel", { clipPath: "inset(0 0 100% 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: aoEntrar(".situacoes__corpo") });
    gsap.from(".painel__foto img", { scale: 1.35, duration: 1.8, ease: "expo.out", scrollTrigger: aoEntrar(".situacoes__corpo", { start: "top 70%" }) });

    // prazo: o relógio gira e o arco se desenha
    gsap.from(".relogio__svg", { rotate: -120, scale: .85, opacity: 0, duration: 1.6, ease: "expo.out", scrollTrigger: aoEntrar(".relogio") });
    gsap.fromTo("#arco", { strokeDashoffset: 2 * Math.PI * 88 }, { strokeDashoffset: 0, duration: 2, ease: "power3.inOut", clearProps: "strokeDashoffset", scrollTrigger: aoEntrar(".relogio") });

    // método: passos em cascata
    gsap.from(passos, { y: 50, opacity: 0, duration: 1, stagger: .1, ease: "power3.out", scrollTrigger: aoEntrar(trilha) });

    // equipe: cartões se revelam de baixo para cima e as fotos assentam
    gsap.from(".membro", { y: 80, opacity: 0, duration: 1.2, stagger: .08, ease: "expo.out", scrollTrigger: aoEntrar(".carrossel") });
    gsap.from(".membro__foto", { clipPath: "inset(100% 0 0 0)", duration: 1.3, stagger: .08, ease: "expo.inOut", scrollTrigger: aoEntrar(".carrossel") });

    // depoimentos: a nota conta até 4,9
    const num = $(".depoimentos__num");
    if (num) ScrollTrigger.create({
      ...aoEntrar(num),
      onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: 4.9, duration: 1.8, ease: "power3.out", onUpdate: () => { num.textContent = o.v.toFixed(1).replace(".", ","); } }); }
    });

    // aviso de golpe desliza; sede abre como cortina
    gsap.from(".golpe", { x: -60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: aoEntrar(".golpe") });
    gsap.from(".golpe__icone", { rotate: -25, scale: .5, duration: 1, ease: "back.out(3)", scrollTrigger: aoEntrar(".golpe") });
    gsap.from(".sede__foto", { clipPath: "inset(0 100% 0 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: aoEntrar(".sede") });
    gsap.from(".sede__mapa", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: aoEntrar(".sede__mapa") });

    // botão flutuante entra quando o hero termina
    gsap.from(".flutuante", { y: 120, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".situacoes", start: "top 90%", once: true } });

    addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* =======================================================
     Popup de qualificação → WhatsApp
     ======================================================= */
  const modal = $("#modal");
  const form = $("#formQualifica");
  const etapas = $$(".etapa", form);
  const btnVoltar = $("#voltar");
  const btnAvancar = $("#avancar");
  const erro = $("#erroForm");
  const flutuante = $(".flutuante");
  let etapa = 1;
  let focoAnterior = null;

  function montarSituacoes(area) {
    const box = $("#opSituacao");
    const outro = $("#campoOutro");
    if (area === "outro") {
      box.innerHTML = "";
      outro.hidden = false;
      return;
    }
    box.innerHTML = SITUACOES[area].map(s =>
      `<label class="opcao"><input type="radio" name="situacao" value="${s.frase}"><span><b>${s.frase}</b></span></label>`
    ).join("") + `<label class="opcao"><input type="radio" name="situacao" value="Outra situação"><span><b>Outra situação</b></span></label>`;
    outro.hidden = true;
    $$("input", box).forEach(i => i.addEventListener("change", () => {
      outro.hidden = i.value !== "Outra situação" || !i.checked;
      if (i.value !== "Outra situação") setTimeout(() => irPara(3), 220);
    }));
  }

  function irPara(n) {
    erro.textContent = "";
    etapa = n;
    etapas.forEach(e => (e.hidden = +e.dataset.etapa !== n));
    const fim = n === 5;
    $("#barra").style.width = `${Math.min(n, 4) * 25}%`;
    $("#etapaTxt").textContent = fim ? "Concluído" : `Etapa ${n} de 4`;
    $("#acoes").hidden = fim;
    btnVoltar.style.visibility = n > 1 ? "visible" : "hidden";
    btnAvancar.innerHTML = n === 4
      ? `<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#i-whats"/></svg>Abrir conversa no WhatsApp`
      : "Continuar";
    if (n === 4) montarResumo();
    const atual = etapas.find(e => +e.dataset.etapa === n);
    const foco = atual.querySelector("input:checked, input[type=text], a") || $(".modal__caixa");
    setTimeout(() => foco && foco.focus({ preventScroll: true }), 60);
  }

  function dados() {
    const fd = new FormData(form);
    const area = fd.get("area");
    return {
      area,
      areaNome: area === "outro" ? "Outro assunto" : (AREAS[area] || {}).curto,
      situacao: fd.get("situacao"),
      descricao: (fd.get("descricao") || "").trim(),
      quando: fd.get("quando"),
      atendimento: fd.get("atendimento"),
      processo: fd.get("processo"),
      nome: (fd.get("nome") || "").trim(),
      cidade: (fd.get("cidade") || "").trim()
    };
  }

  function validar(n) {
    const d = dados();
    if (n === 1 && !d.area) return "Escolha uma das opções para continuar.";
    if (n === 2) {
      if (d.area === "outro" && d.descricao.length < 5) return "Conte em poucas palavras o que aconteceu.";
      if (d.area !== "outro" && !d.situacao) return "Escolha a situação mais parecida com a sua.";
      if (d.situacao === "Outra situação" && d.descricao.length < 5) return "Conte em poucas palavras o que aconteceu.";
    }
    if (n === 3 && (!d.quando || !d.atendimento)) return "Responda quando aconteceu e como prefere ser atendido.";
    if (n === 4 && d.nome.length < 2) return "Informe seu nome para a equipe saber com quem está falando.";
    return "";
  }

  function montarResumo() {
    const d = dados();
    const sit = d.area === "outro" || d.situacao === "Outra situação" ? d.descricao : d.situacao;
    $("#resumo").innerHTML = `<b>${d.areaNome}</b>: ${sit}<br>${d.quando}. Atendimento: ${d.atendimento}.`;
  }

  function mensagem() {
    const d = dados();
    const sit = d.area === "outro" || d.situacao === "Outra situação" ? d.descricao : d.situacao;
    const linhas = [
      `Olá! Vim pelo site da DP&S e quero falar com um advogado.`,
      ``,
      `*Nome:* ${d.nome}`,
      d.cidade ? `*Cidade:* ${d.cidade}` : null,
      `*Assunto:* ${d.areaNome}`,
      `*Situação:* ${sit}`,
      `*Quando aconteceu:* ${d.quando}`,
      d.processo ? `*Já existe processo:* ${d.processo}` : null,
      `*Atendimento:* ${d.atendimento}`
    ].filter(l => l !== null);
    return linhas.join("\n");
  }

  btnAvancar.addEventListener("click", () => {
    const msg = validar(etapa);
    if (msg) { erro.textContent = msg; return; }
    if (etapa < 4) return irPara(etapa + 1);
    const url = `https://wa.me/${WHATS}?text=${encodeURIComponent(mensagem())}`;
    $("#linkWhats").href = url;
    window.open(url, "_blank", "noopener");
    irPara(5);
  });
  btnVoltar.addEventListener("click", () => irPara(Math.max(1, etapa - 1)));
  $("#refazer").addEventListener("click", () => {
    form.reset();
    $("#opSituacao").innerHTML = "";
    $("#campoOutro").hidden = true;
    irPara(1);
  });

  $$("input[name=area]", form).forEach(i => i.addEventListener("change", () => {
    montarSituacoes(i.value);
    setTimeout(() => irPara(2), 220);
  }));
  form.addEventListener("submit", e => { e.preventDefault(); btnAvancar.click(); });
  form.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type === "text") { e.preventDefault(); btnAvancar.click(); }
  });

  function abrirForm(pre = {}) {
    focoAnterior = document.activeElement;
    form.reset();
    let inicio = 1;
    if (pre.area) {
      const r = $(`input[name=area][value="${pre.area}"]`, form);
      if (r) { r.checked = true; montarSituacoes(pre.area); inicio = 2; }
      if (pre.situacao) {
        const s = $$("input[name=situacao]", form).find(x => x.value === pre.situacao);
        if (s) { s.checked = true; inicio = 3; }
      }
    }
    modal.hidden = false;
    document.body.classList.add("travado");
    flutuante.classList.add("aberto");
    irPara(inicio);
  }
  function fecharForm() {
    modal.hidden = true;
    document.body.classList.remove("travado");
    flutuante.classList.remove("aberto");
    focoAnterior && focoAnterior.focus && focoAnterior.focus({ preventScroll: true });
  }

  $$("[data-abrir-form]").forEach(el => el.addEventListener("click", e => { e.preventDefault(); abrirForm(); }));
  $$("[data-fechar]", modal).forEach(el => el.addEventListener("click", fecharForm));
  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") fecharForm();
    if (e.key === "Tab") { // mantém o foco dentro do popup
      const foc = $$("button, a[href], input, textarea", modal).filter(el => el.offsetParent !== null && !el.disabled);
      const [pri, ult] = [foc[0], foc[foc.length - 1]];
      if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
    }
  });
})();
