"use strict";


async function obterPokemon(nomePokemon) {


    const urlRequisicao = "https://graphqlpokemon.favware.tech/v8";


    const configuracaoDaRequisicao = {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

        },


      body: JSON.stringify({
    query: `
    {
        getPokemon(pokemon: ${nomePokemon}) {
            sprite
            num
            species
            color
        }
    }
    `,
}),

    };


    try {


        let resposta = await fetch(
            urlRequisicao,
            configuracaoDaRequisicao
        );


        let objetoPokemon = await resposta.json();


        let nomeDoPokemon = objetoPokemon.data.getPokemon.species;


        let numeroDoPokemon = objetoPokemon.data.getPokemon.num;


        let urlDaImagem = objetoPokemon.data.getPokemon.sprite;



        // MOSTRAR INFORMAÇÕES NO HTML


        document.getElementById("nome").innerHTML =
            "Nome: " + nomeDoPokemon;


        document.getElementById("numero").innerHTML =
            "Número: " + numeroDoPokemon;


        document.getElementById("imagemPokemon").src =
            urlDaImagem;


        document.getElementById("erro").innerHTML = "";



    } catch (erro) {


        document.getElementById("erro").innerHTML =
            "Pokémon não encontrado!";


        document.getElementById("imagemPokemon").src = "";

    }

}




function buscarPokemon(){


    let nome = document.getElementById("nomePokemon").value;


    if(nome == ""){

        alert("Digite um Pokémon");

        return;

    }


    // transforma o texto em formato aceito pela API

    obterPokemon(nome.toLowerCase());

}