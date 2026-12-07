// fetch("https://pokeapi.co/api/v2/pokemon/mew")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error("Could not fetch resource");
//     }
//     return response.json();
//   })
//   .then((data) => console.log(data.name))
//   .catch((error) => console.error(error));
async function fetchData() {
  try {
    const pokemonName = document.getElementById("Name").value.toLowerCase();
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
    );
    if (!response.ok) {
      throw new Error("Couldn't fetch resources");
    }

    const data = await response.json();
    console.log(data);
    const pokemonSpriteF = document.getElementById("SpriteF");
    const pokemonSpriteB = document.getElementById("SpriteB");
    pokemonSpriteF.src = data.sprites.front_default;
    pokemonSpriteB.src = data.sprites.back_default;
    pokemonSpriteF.style.display = "block";
    pokemonSpriteB.style.display = "block";
    const pokemonCry = document.getElementById("Cry");
    pokemonCry.src = data.cries.latest;
    pokemonCry.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}
async function switchSprite() {
  const pokemonName = document.getElementById("Name").value.toLowerCase();
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
  );
  if (!response.ok) {
    throw new Error("Couldn't fetch resources");
  }
  const data = await response.json();
  const sprite = document.getElementById("sprite");
  if (sprite.innerText === "View Shiny") {
    const pokemonSpriteF = document.getElementById("SpriteF");
    const pokemonSpriteB = document.getElementById("SpriteB");
    pokemonSpriteF.src = data.sprites.front_shiny;
    pokemonSpriteB.src = data.sprites.back_shiny;
    pokemonSpriteF.style.display = "block";
    pokemonSpriteB.style.display = "block";
    sprite.innerText = "View Default";
  } else {
    const pokemonSpriteF = document.getElementById("SpriteF");
    const pokemonSpriteB = document.getElementById("SpriteB");
    pokemonSpriteF.src = data.sprites.front_default;
    pokemonSpriteB.src = data.sprites.back_default;
    pokemonSpriteF.style.display = "block";
    pokemonSpriteB.style.display = "block";
    sprite.innerText = "View Shiny";
  }
}
