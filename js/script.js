function verificar() {

    const valor = document.getElementById('ternario').value;

    (valor === "1") ? alert("O número digitado é 1") : alert("O número é igual a 2");

}

function verificar2() {

    const valor2 = document.getElementById('ternario2').value;

    if (valor2 === "1") {
        alert("O número escolhido é 1");
    } else {
        alert("O número escolhido é 2");
    }
}

function pesquisar() {

    const nome = document.getElementById('nome').value;
    const img = document.getElementById('imagem');

    if (nome === "digimon" || nome === "Digimon") {
        img.setAttribute('src', 'img/digimon.png');
    }
    else if (nome === "dragon ball" || nome === "Dragon ball" || nome === "Dragon Ball") {
        img.setAttribute('src', 'img/dragonball.png');
    }
    else if (nome === "google" || nome === "Google") {
        window.location.href = "https://www.google.com.br";
    }
    else {
        img.setAttribute('src', 'img/duvida.png');
    }

}