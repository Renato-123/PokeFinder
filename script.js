console.log("Pokedex em andamento");
let inputPokemon = document.querySelector("#caixaPokemon");

let caixaPokemon = document.querySelector("#mostra-info-pokemon")


async function procurarPokemon() {
    alert(inputPokemon.value)

    let dados = await fetch(`https://pokeapi.co/api/v2/pokemon/${inputPokemon.value}`)

    console.log(dados)
    
    let dadosAdaptados = await dados.json()

    console.log(dadosAdaptados);
    
    caixaPokemon.innerHTML = `

        <h2>Nome do pokemon: ${dadosAdaptados.name}</h2>
            <img src="${dadosAdaptados.sprites.other.showdown.front_default}" alt="">
            <p>Habilidades:</p>
            <ul>
                <li>${dadosAdaptados.abilities[0].ability.name}</li>
                <li>${dadosAdaptados.abilities[1].ability.name}</li>
            </ul>
            
            `           

}


