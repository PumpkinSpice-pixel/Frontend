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
    let pokemonName = document.getElementById("Name").value.toLowerCase();
    let pokemonID = document.getElementById("ID").value;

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
    pokemonID = document.getElementById("ID").value = data.id;
    if (pokemonID.value === pokemonName.value) {
      pokemonName = document.getElementById("Name").value = data.name;
    }
    const next = document.getElementById("Next");
    const prev = document.getElementById("Prev");
    if (pokemonID.value < 2) {
      next.style.display = "";
      prev.style.display = "none";
    } else if (pokemonID === 10326) {
      prev.style.display = "";
      next.style.display = "none";
    } else {
      next.style.display = "";
      prev.style.display = "";
    }
  } catch (error) {
    console.error(error);
  }
}
async function switchSprite() {
  try {
    const pokemonName = document.getElementById("Name").value.toLowerCase();
    const pokemonID = document.getElementById("ID").value;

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
  } catch (error) {
    console.error(error);
  }
}
async function fetchNext() {
  let pokemonID = document.getElementById("ID").value;
  let pokemonName = document.getElementById("Name").value;
  pokemonID = Number(pokemonID) + 1;
  let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonID}`);
  if (!response.ok) {
    throw new Error("Couldn't fetch resources");
  }
  const data = await response.json();
  pokemonName = document.getElementById("Name").value = data.name;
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
  sprite.innerText = "View Shiny";
  pokemonID = document.getElementById("ID").value = data.id;
  if (pokemonID.value === pokemonName.value) {
    pokemonName = document.getElementById("Name").value = data.name;
  }

  const next = document.getElementById("Next");
  const prev = document.getElementById("Prev");
  if (pokemonID === 10326) {
    prev.style.display = "";
    next.style.display = "none";
  } else {
    next.style.display = "";
    prev.style.display = "";
  }
}
async function fetchPrev() {
  let pokemonID = document.getElementById("ID").value;
  let pokemonName = document.getElementById("Name").value;
  const next = document.getElementById("Next");
  const prev = document.getElementById("Prev");
  if (pokemonID.value === 1) {
    next.style.display = "";
    prev.style.display = "none";
  } else {
    next.style.display = "";
    prev.style.display = "";
  }
  pokemonID = Number(pokemonID) - 1;
  let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonID}`);
  if (!response.ok) {
    throw new Error("Couldn't fetch resources");
  }
  const data = await response.json();
  pokemonName = document.getElementById("Name").value = data.name;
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
  sprite.innerText = "View Shiny";
  pokemonID = document.getElementById("ID").value = data.id;
  if (pokemonID.value === pokemonName.value) {
    pokemonName = document.getElementById("Name").value = data.name;
  }
}
