const inputName = document.getElementById('searchName');
const searchBtn = document.getElementById('searchBtn');
const pokemonImg = document.getElementById('pokemonImg');
const previousOne = document.getElementById('previousOne');
const NextOne = document.getElementById('nextOne');


let pokemonId = 0;

const searchPokemon = async () => {
  try{
    const response = await fetch(`
      https://pokeapi.co/api/v2/pokemon/${inputName.value}
      `, 
    {headers: {
      Accept : 'application/json'
    }});

    const pokemon = await response.json()
    pokemonId = pokemon.id;

    pokemonImg.src = `${pokemon.sprites.other.home.front_default}`
    inputName.value = `${pokemon.name}`;
  } catch(error){
    console.log(error);

  }
};

searchBtn.addEventListener('click', () => {
  searchPokemon();
})

inputName.addEventListener('keydown', (event) => {
  if(event.key === 'Enter'){
    searchPokemon();
  }
})

previousOne.addEventListener('click', () => {
  if(pokemonId > 0){
    inputName.value = `${--pokemonId}`;
    searchPokemon();
  }
});

nextOne.addEventListener('click', () => {
  if(pokemonId >= 0){
    inputName.value = `${++pokemonId}`;
    searchPokemon();
  }
})


