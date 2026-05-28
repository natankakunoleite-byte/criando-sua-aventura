// ELEMENTOS
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const imagem = document.getElementById("imagem");
const buttons = document.getElementById("buttons");

// FASE
let fase = "inicio";

// FUNÇÃO PRINCIPAL
function escolha(opcao){

    // INÍCIO
    if(fase === "inicio"){

        if(opcao === 1){

            fase = "nevoa";

            titulo.innerText = "A Floresta da Névoa";

            texto.innerText =
            "A névoa cobre tudo ao seu redor. Você encontra uma cabana abandonada e uma trilha escura.";

            imagem.src =
            "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=900&q=80";

            buttons.innerHTML = `
                <button class="btn1" onclick="escolha(1)">
                    Entrar na Cabana
                </button>

                <button class="btn2" onclick="escolha(2)">
                    Seguir a Trilha
                </button>
            `;

        }else{

            fase = "montanha";

            titulo.innerText = "A Montanha Congelada";

            texto.innerText =
            "Você sobe a montanha e encontra uma ponte de gelo e uma caverna iluminada.";

            imagem.src =
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80";

            buttons.innerHTML = `
                <button class="btn1" onclick="escolha(1)">
                    Cruzar a Ponte
                </button>

                <button class="btn2" onclick="escolha(2)">
                    Entrar na Caverna
                </button>
            `;
        }
    }

    // NÉVOA
    else if(fase === "nevoa"){

        if(opcao === 1){

            fase = "mago";

            titulo.innerText = "O Velho Mago";

            texto.innerText =
            "Dentro da cabana vive um mago antigo. Ele oferece uma espada mágica ou um mapa secreto.";

            imagem.src =
            "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=900&q=80";

            buttons.innerHTML = `
                <button class="btn1" onclick="escolha(1)">
                    Pegar Espada
                </button>

                <button class="btn2" onclick="escolha(2)">
                    Pegar Mapa
                </button>
            `;

        }else{

            fase = "monstro";

            titulo.innerText = "A Criatura Sombria";

            texto.innerText =
            "Na trilha você encontra um enorme monstro escondido entre as árvores.";

            imagem.src =
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80";

            buttons.innerHTML = `
                <button class="btn1" onclick="escolha(1)">
                    Lutar
                </button>

                <button class="btn2" onclick="escolha(2)">
                    Fugir
                </button>
            `;
        }
    }

    // MAGO
    else if(fase === "mago"){

        if(opcao === 1){

            titulo.innerText = "Espada Lendária";

            texto.innerText =
            "A espada concede poderes incríveis. Você derrota criaturas e se torna um herói.";

            fimVitoria();

        }else{

            titulo.innerText = "Mapa Perdido";

            texto.innerText =
            "O mapa leva você até uma cidade secreta cheia de riquezas.";

            fimVitoria();
        }
    }

    // MONSTRO
    else if(fase === "monstro"){

        if(opcao === 1){

            titulo.innerText = "Vitória na Floresta";

            texto.innerText =
            "Após uma batalha intensa, você derrota o monstro.";

            fimVitoria();

        }else{

            titulo.innerText = "Fuga Desesperada";

            texto.innerText =
            "Você escapa, mas nunca descobre os segredos da floresta.";

            fim();
        }
    }

    // MONTANHA
    else if(fase === "montanha"){

        if(opcao === 1){

            titulo.innerText = "A Ponte Quebrada";

            texto.innerText =
            "O gelo quebra e você cai em um rio congelado.";

            fim();

        }else{

            fase = "dragao";

            titulo.innerText = "O Dragão de Cristal";

            texto.innerText =
            "Dentro da caverna existe um dragão gigante protegendo um cristal azul.";

            imagem.src =
            "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80";

            buttons.innerHTML = `
                <button class="btn1" onclick="escolha(1)">
                    Roubar Cristal
                </button>

                <button class="btn2" onclick="escolha(2)">
                    Conversar
                </button>
            `;
        }
    }

    // DRAGÃO
    else if(fase === "dragao"){

        if(opcao === 1){

            titulo.innerText = "A Ira do Dragão";

            texto.innerText =
            "O dragão desperta furioso e destrói toda a caverna.";

            fim();

        }else{

            titulo.innerText = "Amigo dos Dragões";

            texto.innerText =
            "O dragão entrega o cristal mágico para você.";

            fimVitoria();
        }
    }
}

// DERROTA
function fim(){

    imagem.src =
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80";

    buttons.innerHTML = `
        <button class="btn1" onclick="reiniciar()">
            Jogar Novamente
        </button>
    `;
}

// VITÓRIA
function fimVitoria(){

    imagem.src =
    "https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?auto=format&fit=crop&w=900&q=80";

    buttons.innerHTML = `
        <button class="btn1" onclick="reiniciar()">
            Nova Aventura
        </button>
    `;
}

// REINICIAR
function reiniciar(){
    location.reload();
}