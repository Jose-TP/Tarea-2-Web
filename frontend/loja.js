// pega a lista de pocoes no servidor usando AJAX

var xhr = new XMLHttpRequest();
xhr.open("GET", "/pocoes", true);

xhr.onload = function () {
  var msg = document.getElementById("msg-carregando");
  var lista = document.getElementById("lista-pocoes");

  if (xhr.status !== 200) {
    msg.innerHTML = "Erro ao carregar as pocoes.";
    return;
  }

  msg.style.display = "none";

  var pocoes = JSON.parse(xhr.responseText);

  for (var i = 0; i < pocoes.length; i++) {
    var pocao = pocoes[i];

    var coluna = document.createElement("div");
    coluna.className = "col-md-4";

    var card = document.createElement("div");
    card.className = "pocao-card";

    var img = document.createElement("img");
    img.src = pocao.imagem;
    img.alt = pocao.nome;

    var titulo = document.createElement("h3");
    titulo.innerHTML = pocao.nome;

    var desc = document.createElement("p");
    desc.innerHTML = pocao.descricao;

    var preco = document.createElement("p");
    preco.className = "preco";
    preco.innerHTML = pocao.preco + " moedas";

    var botao = document.createElement("button");
    botao.className = "btn btn-comprar";
    botao.innerHTML = "Comprar";

    card.appendChild(img);
    card.appendChild(titulo);
    card.appendChild(desc);
    card.appendChild(preco);
    card.appendChild(botao);

    coluna.appendChild(card);
    lista.appendChild(coluna);
  }
};

xhr.onerror = function () {
  document.getElementById("msg-carregando").innerHTML = "Nao foi possivel conectar ao servidor.";
};

xhr.send();
