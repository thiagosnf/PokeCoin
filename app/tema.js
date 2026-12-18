// Modo noturno
// O tema vale pras duas moedas. Ele fica salvo no localStorage e também viaja nos links do menu
// (alguns navegadores não dividem o localStorage entre arquivos abertos direto do computador)
const mudaBotao = document.querySelector("#botao");

// Lê o tema salvo (o "dark" é a chave antiga, ainda funciona)
function temaSalvo() {
  try {
    let tema = localStorage.getItem("tema");
    if (tema == "escuro" || tema == "claro") {
      return tema;
    }
    if (localStorage.getItem("dark")) {
      return "escuro";
    }
  } catch (erro) {
    // Sem localStorage
  }
  return null;
}

// Salva o tema
function salvaTema(tema) {
  try {
    localStorage.setItem("tema", tema);
  } catch (erro) {
    // Sem localStorage o tema só vale pelos links
  }
}

// Pega o tema que veio no endereço (ex: euro.html?tema=escuro)
function temaDoEndereco() {
  let tema = new URLSearchParams(location.search).get("tema");
  if (tema == "escuro" || tema == "claro") {
    return tema;
  }
  return null;
}

// Aplica o tema na página, deixa o botão na posição certa e põe o tema nos links do menu
function aplicaTema(tema) {
  document.body.classList.toggle("dark", tema == "escuro");
  mudaBotao.checked = tema == "escuro";

  document.querySelectorAll(".cabecalho a").forEach((link) => {
    if (!link.dataset.destino) {
      link.dataset.destino = link.getAttribute("href");
    }
    link.setAttribute("href", `${link.dataset.destino}?tema=${tema}`);
  });
}

// Confere se o tema salvo mudou (outra aba, voltar pra página...)
function confereTema() {
  let tema = temaSalvo();
  if (tema) {
    aplicaTema(tema);
  }
}

// Carrega tema (o do endereço vem primeiro, depois o salvo)
let temaInicial = temaDoEndereco() || temaSalvo() || "claro";
aplicaTema(temaInicial);
salvaTema(temaInicial);

// Tira o "?tema=" do endereço da barra
try {
  history.replaceState(null, "", location.pathname);
} catch (erro) {
  // Tudo bem, só fica o endereço mais comprido
}

// Muda para modo noturno
mudaBotao.addEventListener("change", function () {
  let tema = mudaBotao.checked ? "escuro" : "claro";
  aplicaTema(tema);
  salvaTema(tema);
});

// Voltou pra página pelo botão de voltar do navegador (ela pode vir de um estado antigo)
window.addEventListener("pageshow", confereTema);

// Mudou o tema em outra aba aberta
window.addEventListener("storage", function (evento) {
  if (evento.key == "tema") {
    confereTema();
  }
});

// Voltou pra essa aba (o navegador pode ter deixado ela "congelada" e perdido o aviso acima)
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) {
    confereTema();
  }
});
window.addEventListener("focus", confereTema);

// Liga a animação do botão só depois da página aparecer
// (senão ele "anda" sozinho quando abre no modo escuro)
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.body.classList.add("pronto");
  });
});
