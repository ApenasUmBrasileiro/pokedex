const body = document.getElementById("body")
const imgPokemon = document.getElementById("img-pokemon")
const nomePokemon = document.getElementById("nome-pokemon")

let url = "https://pokeapi.co/api/v2/pokemon/25/"

fetch(url).then(data => data.json()).then(res => {
    console.log(res)
    let imgURL = res.sprites.front_default
    imgPokemon.src = imgURL
    let nome = res.name
    nomePokemon.innerHTML = nome
})
