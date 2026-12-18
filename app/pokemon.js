// Código compartilhado entre o Dólar e o Euro
// Cada página (dolar.js / euro.js) diz qual moeda usar antes de carregar esse arquivo

// Imagens
const pegaImagemNoGit = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/"
const pegaImagemNoGitShiny = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/"
const pegaTipoNoGit = "img/tipos/"

// Chave da AwesomeAPI (opcional, dá mais limite de consultas)
// Se tiver uma, coloca aqui dentro das aspas
const chaveApi = "";

// Atualiza a cada 60 segundos (se der erro, tenta de novo em 15 segundos)
const tempoAtualizacao = 60000;
const tempoNovaTentativa = 15000;

// Dia da semana
const weekDayArr = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
];
const getWeekDay = (dayIndexParam) => weekDayArr[dayIndexParam];

// Palavras que aparecem no nome de alguns Pokémon e precisam sair
let removePalavra = [
  "-incarnate",
  "-male",
  "-single-strike",
  "-full-belly",
  "-ice",
  "-amped",
  "-disguised",
  "-red-meteor",
  "-solo",
  "-midday",
  "-baile",
  "-50",
  "-average",
  "-shield",
  "-ordinary",
  "-aria",
  "-standard",
  "-red-striped",
  "-land",
  "-altered",
  "-plant",
  "-normal",
  "-family-of-four",
  "-two-segment",
  "-green-plumage",
  "-curly",
  "-zero",
  "-chest",
];

// Controle de atualização
let ultimoNumero = null;
let ultimaAtualizacao = 0;
let atualizando = false;
let temporizador;

// Chama Api
async function buscaNaApi(url) {
  let resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(resposta.status);
  }
  return resposta.json();
}

// Api Moeda
async function APIMoeda() {
  let token = chaveApi ? `?token=${chaveApi}` : "";
  let moeda = await buscaNaApi(
    `https://economia.awesomeapi.com.br/last/${moedaPar}${token}`
  );
  // "USD-BRL" vira "USDBRL"
  return moeda[moedaPar.replace("-", "")];
}

// Api Pokémon
async function ApiPokemon(numero) {
  return buscaNaApi(`https://pokeapi.co/api/v2/pokemon/${numero}`);
}

// Primeira letra maiúscula
function maiuscula(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Corrigir nome do Pokémon
function corrigeNome(nome) {
  let pokemonNome = maiuscula(nome);

  removePalavra.forEach((word) => {
    if (pokemonNome.includes(word)) {
      pokemonNome = pokemonNome.replace(new RegExp(word, "g"), "");
    }
  });

  return pokemonNome;
}

// Corrigir nome da habilidade ("poison-point" vira "Poison Point")
function corrigeHabilidade(nome) {
  return nome.split("-").map(maiuscula).join(" ");
}

// Avisos de erro
function mostraAviso(mensagem) {
  let aviso = document.querySelector(".aviso");
  aviso.innerHTML = mensagem;
  aviso.hidden = false;
}

function escondeAviso() {
  document.querySelector(".aviso").hidden = true;
}

// Barra de status
function mostraAtributo(nome, valor, maximo) {
  let barra = Math.min(Math.round((valor * 100) / maximo), 100);

  document.querySelector(`.stats_valor_${nome}`).innerHTML = `${valor}`;
  document.querySelector(`.stats_${nome}`).style.width = `${barra}%`;
}

// Escreve o Pokémon na página
function mostraPokemon(pokemon, numeroInteiro) {
  let pokemonNome = corrigeNome(pokemon.name);

  // Dia da semana (no fim de semana o Pokémon é shiny)
  let diaAtual = getWeekDay(new Date().getDay());

  // Altura e peso
  let altura = (pokemon.height / 10).toLocaleString("pt-br");
  let peso = (pokemon.weight / 10).toLocaleString("pt-br");

  // Tipos
  let tipos = pokemon.types.map((item) => item.type.name);

  // Habilidades (a oculta vem marcada na própria API)
  let habilidades = pokemon.abilities.map((item) => ({
    nome: corrigeHabilidade(item.ability.name),
    oculta: item.is_hidden,
  }));
  let habilidadesNaturais = habilidades.filter((item) => !item.oculta);
  let habilidadeOculta = habilidades.find((item) => item.oculta);

  // Front
  // Altera nome no site
  document.querySelector(".pokemon_nome").innerHTML = `${pokemonNome}`;

  // No.
  document.querySelector(".pokemon_valor").innerHTML = `No.${numeroInteiro}`;

  // Altera imagem do Pokémon
  let imagem = document.getElementById("pokemon_img");
  imagem.alt = pokemonNome;
  // Se a imagem shiny não existir, usa a normal
  imagem.onerror = () => {
    imagem.onerror = null;
    imagem.src = `${pegaImagemNoGit}${numeroInteiro}.png`;
  };
  if (diaAtual == "Domingo" || diaAtual == "Sábado") {
    imagem.src = `${pegaImagemNoGitShiny}${numeroInteiro}.png`;
  } else {
    imagem.src = `${pegaImagemNoGit}${numeroInteiro}.png`;
  }

  document.querySelector(".medidas").innerHTML = `
  <h6 class="altura">${altura}m</h6>
  <p class="divisa">|</p>
  <h6 class="peso">${peso}kg</h6>
  `;

  // Tipo ou tipoS
  document.querySelector(".tipo_texto").innerHTML =
    tipos.length == 1 ? `Tipo` : `Tipos`;

  // Cria tipos
  document.querySelector(".tipo").innerHTML = tipos
    .map(
      (tipo) =>
        `<img src="${pegaTipoNoGit}${tipo}.svg" alt="Pokémon do tipo ${tipo}" class="pokemon_tipo tipo-${tipo}">`
    )
    .join("");

  // Habilidade ou habilidadeS
  document.querySelector(".habilidade_texto").innerHTML =
    habilidades.length == 1 ? `Habilidade` : `Habilidades`;

  // Cria habilidades
  document.querySelector(".habilidades_global").innerHTML = `
    <div class="habilidades_naturais">
    ${habilidadesNaturais
      .map(
        (item, indice) =>
          `<h4 class="habilidade${indice + 1}">${item.nome}</h4>`
      )
      .join("")}
    </div>
    ${
      habilidadeOculta
        ? `<div class="habilidade_oculta">
    <h4 class="habilidade${habilidadesNaturais.length + 1}">${habilidadeOculta.nome}</h4>
    <h5 class="oculta">(habilidade oculta)</h5>
    </div>`
        : ""
    }
    `;

  // Valor dos status e barras de status
  let totalBase = 0;
  ["hp", "atk", "def", "spatk", "spdef", "spd"].forEach((nome, posicao) => {
    let base = pokemon.stats[posicao].base_stat;
    totalBase += base;
    mostraAtributo(nome, base, 250);
  });
  mostraAtributo("total", totalBase, 1500);
}

// Moeda
async function atualizaMoeda() {
  let moeda = await APIMoeda();

  let valorMoeda = parseFloat(moeda.bid).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });

  // Transforma em número inteiro
  let tiraSimbolos = Number(valorMoeda.replace(/[^0-9\.-]+/g, ""));
  let numeroInteiro = tiraSimbolos.toString();

  // Escreve valor atual
  document.querySelector(
    moedaSeletor
  ).innerHTML = `${moedaSimbolo}1 está valendo ${valorMoeda}`;

  return numeroInteiro;
}

// Pokémon (devolve false se der erro)
async function atualizaPokemon(numeroInteiro) {
  // Só busca o Pokémon de novo se o número mudou
  if (numeroInteiro == ultimoNumero) {
    return true;
  }

  try {
    let pokemon = await ApiPokemon(numeroInteiro);
    mostraPokemon(pokemon, numeroInteiro);
    ultimoNumero = numeroInteiro;
    return true;
  } catch (erro) {
    if (erro.message == "404") {
      mostraAviso(`Ainda não existe Pokémon com o No.${numeroInteiro} na Pokédex.`);
    } else {
      mostraAviso("Não consegui carregar o Pokémon agora. Tentando de novo...");
    }
    return false;
  }
}

// Atualiza tudo
async function atualizarDados() {
  // Não gasta internet com a aba escondida (volta a atualizar quando abrir de novo)
  if (document.hidden || atualizando) {
    return;
  }
  atualizando = true;

  let deuCerto = false;
  try {
    let numeroInteiro = await atualizaMoeda();
    deuCerto = await atualizaPokemon(numeroInteiro);
  } catch (erro) {
    mostraAviso("Não consegui pegar a cotação agora. Tentando de novo...");
  }

  if (deuCerto) {
    escondeAviso();
    ultimaAtualizacao = Date.now();
  }

  atualizando = false;
  agendaAtualizacao(deuCerto ? tempoAtualizacao : tempoNovaTentativa);
}

function agendaAtualizacao(tempo) {
  clearTimeout(temporizador);
  temporizador = setTimeout(atualizarDados, tempo);
}

// Quando voltar pra aba, atualiza se já passou do tempo
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && Date.now() - ultimaAtualizacao > tempoAtualizacao) {
    atualizarDados();
  }
});

// Chamada inicial para carregar os dados logo ao abrir a página
atualizarDados();
