import { pokemons } from "./pokemons.js"

const pokContainer = document.querySelector('#pokemon-container')
const searchPokemon = document.querySelector("#searchPokemon")
const searchBtn = document.querySelector("#search-btn")

const selelectAZ = document.querySelector('#ab')
const selelectKG = document.querySelector('#kg')

let infoPokemon = document.querySelector('#infoPok')

function renderData(filterData = pokemons) {
    pokContainer.innerHTML = ""

    filterData.map((item, index) => {
        let card = document.createElement('div')
        card.className = 'pokemon-card flex flex-col justify-center items-center';

        card.innerHTML = `
        <img class="mx-auto" src="${item.img}" alt="${item.name}">
            <h2>${item.name}</h2>
            <p><strong>Turi: ${item.type}</strong> </p>
            <p><strong>Vazni: ${item.weight}</strong></p>
            <p><strong>Candy: ${item.candy_count || "yoq"}</strong></p>
            <p><strong>Zaif tomonlari: ${item.weaknesses.join(',')}</strong></p>
        `;
        pokContainer.append(card)

        let buttonPok = document.createElement('button')
        buttonPok.innerText = "More info"

        card.append(buttonPok)

        buttonPok.addEventListener('click', () => {
            infoPok(index)
        })
    })
}

function infoPok(id) {
    console.log(id);
    infoPokemon.classList.remove("hidden")
    infoPokemon.classList.add("block")

    infoPokemon.innerHTML = ""

    let moreInfo = document.createElement('div')
    moreInfo.innerHTML = `
    <img class="mx-auto" src="${pokemons[id].img}" alt="${pokemons[id].name}">
            <h2>${pokemons[id].name}</h2>
            <p><strong>Turi: ${pokemons[id].type}</strong> </p>
            <p><strong>Vazni: ${pokemons[id].weight}</strong></p>
            <p><strong>Candy: ${pokemons[id].candy_count || "yoq"}</strong></p>
            <p><strong>Zaif tomonlari: ${pokemons[id].weaknesses.join(',')}</strong></p>
    `
    infoPokemon.prepend(moreInfo)
}

function searchPok() {
    let searchTerm = searchPokemon.value.toLowerCase()
    let filterData = pokemons.filter(item => item.name.toLowerCase().includes(searchTerm))

    renderData(filterData)
}

function sortAlphabite() {  
    if (selelectAZ.value === "az") {
        pokemons.sort((a, b) => a.name.localeCompare(b.name))
    } else if (selelectAZ.value === "za") {
        pokemons.sort((a, b) => b.name.localeCompare(a.name))
    }
}

function sortKg() {
    if (selelectKG.value === "down") {
        pokemons.sort((a, b) => {
            return parseInt(a.weight.slice(0, a.weight.length - 2).trim()) - parseInt(b.weight.slice(0, b.weight.length - 2).trim())
        })
    } else if (selelectKG.value === "up") {
        pokemons.sort((a, b) => {
            return parseInt(b.weight.slice(0, b.weight.length - 2).trim()) - parseInt(a.weight.slice(0, a.weight.length - 2).trim())
        })
    }
}

searchBtn.addEventListener('click', () => {
    sortKg()
    searchPok()
    sortAlphabite()
})

renderData()