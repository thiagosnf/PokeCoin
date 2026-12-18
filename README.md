# PokeCoin

<h3>Fiz esse projeto pra pegar uma base de javascript</h3>
<h4>Usei as API awesomeapi pra pegar a cotação das moedas e a pokeapi
pra pegar os dados dos pokémon</h4>

## Como funciona

O valor da moeda em reais, sem a vírgula, vira o número do Pokémon na Pokédex.
Exemplo: se o dólar está R$ 5,43, o Pokémon é o No.543 (Venipede).
No sábado e no domingo o Pokémon aparece na versão shiny.

- `index.html` mostra o Dólar e `euro.html` mostra o Euro
- `app/dolar.js` e `app/euro.js` dizem qual moeda usar
- `app/pokemon.js` busca a cotação e o Pokémon e escreve tudo na página (é o mesmo pras duas moedas)
- `app/tema.js` cuida do modo claro/escuro
- A cotação é atualizada a cada 60 segundos (só se a aba estiver aberta). O Pokémon só é buscado de novo quando o número muda
- Se a API falhar, aparece um aviso e ele tenta de novo sozinho em 15 segundos
- O layout é responsivo: uma coluna no celular e duas colunas (Pokémon de um lado, dados do outro) a partir de 768px

## Como usar

Abre o `index.html` no navegador (precisa de internet).
Se tiver uma chave da AwesomeAPI, dá pra colocar em `chaveApi` no `app/pokemon.js` (é opcional).
