async function searchPokemon() {
  const name = document.getElementById("pokemonName").value.toLowerCase();
  const url = `https://pokeapi.co/api/v2/pokemon/${name}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      document.getElementById("result").innerHTML = "ポケモンが見つかりませんでした。";
      return;
    }

    const data = await res.json();

    const html = `
      <h2>${data.name}</h2>
      <img src="${data.sprites.front_default}" alt="${data.name}">
      <p>高さ: ${data.height}</p>
      <p>重さ: ${data.weight}</p>
      <p>タイプ: ${data.types.map(t => t.type.name).join(", ")}</p>
    `;

    document.getElementById("result").innerHTML = html;

  } catch (e) {
    document.getElementById("result").innerHTML = "エラーが発生しました。";
  }
}
