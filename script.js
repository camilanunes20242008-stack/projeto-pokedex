const input = document.getElementById("pokemon")
const button = document.getElementById("btn-pesquisar")
const mensagem = document.getElementById("mensagem")
const sprite = document.getElementById("pokemon-sprite")
const nome = document.getElementById("pokemon-nome")
const id = document.getElementById("pokemon-id")
const tipo = document.getElementById("pokemon-tipo")
const altura = document.getElementById("pokemon-altura")
const peso = document.getElementById("pokemon-peso")

async function pesquisar() {
    const termo = input.value.trim().toLowerCase()

    if (!termo) {
        mensagem.textContent = "Digite o nome ou número de um Pokémon."
        return
    }

    mensagem.textContent = "Carregando..."

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${termo}`)

        if (!response.ok) {
            throw new Error("Pokémon não encontrado.")
        }

        const data = await response.json()

        id.textContent = data.id
        nome.textContent = data.name
        tipo.textContent = data.types.map((item) => item.type.name).join(", ")
        altura.textContent = `${data.height / 10} m`
        peso.textContent = `${data.weight / 10} kg`
        sprite.src = data.sprites.front_default
        sprite.alt = data.name

        mensagem.textContent = ""
    } catch (error) {
        mensagem.textContent = error.message
        console.log(error.message)
    }
}

button.addEventListener("click", pesquisar)

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") pesquisar()
})