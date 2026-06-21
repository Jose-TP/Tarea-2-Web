// carrega a lista de pocoes na tabela
function carregarLista() {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "/pocoes", true);

  xhr.onload = function () {
    var tbody = document.getElementById("tbody");
    var msgLista = document.getElementById("msg-lista");

    tbody.innerHTML = "";

    if (xhr.status !== 200) {
      msgLista.innerHTML = "Erro ao carregar a lista.";
      return;
    }

    var pocoes = JSON.parse(xhr.responseText);
    msgLista.innerHTML = "";

    for (var i = 0; i < pocoes.length; i++) {
      var pocao = pocoes[i];

      var linha = document.createElement("tr");

      var tdId = document.createElement("td");
      tdId.innerHTML = pocao.id;

      var tdImg = document.createElement("td");
      var img = document.createElement("img");
      img.src = pocao.imagem;
      tdImg.appendChild(img);

      var tdNome = document.createElement("td");
      tdNome.innerHTML = pocao.nome;

      var tdPreco = document.createElement("td");
      tdPreco.innerHTML = pocao.preco + " moedas";

      var tdRemover = document.createElement("td");
      var botaoRemover = document.createElement("button");
      botaoRemover.className = "btn btn-remover btn-sm";
      botaoRemover.innerHTML = "Remover";
      botaoRemover.setAttribute("data-id", pocao.id);
      botaoRemover.onclick = function () {
        var id = this.getAttribute("data-id");
        removerPocao(id);
      };
      tdRemover.appendChild(botaoRemover);

      linha.appendChild(tdId);
      linha.appendChild(tdImg);
      linha.appendChild(tdNome);
      linha.appendChild(tdPreco);
      linha.appendChild(tdRemover);

      tbody.appendChild(linha);
    }
  };

  xhr.send();
}

// remove uma pocao pelo id
function removerPocao(id) {
  var confirmar = confirm("Tem certeza que deseja remover essa pocao?");
  if (!confirmar) {
    return;
  }

  var xhr = new XMLHttpRequest();
  xhr.open("DELETE", "/pocoes/" + id, true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      carregarLista();
    } else {
      alert("Erro ao remover a pocao.");
    }
  };

  xhr.send();
}

// cadastra uma nova pocao
document.getElementById("btn-cadastrar").onclick = function () {
  var nome = document.getElementById("nome").value;
  var descricao = document.getElementById("descricao").value;
  var imagem = document.getElementById("imagem").value;
  var preco = document.getElementById("preco").value;

  var msg = document.getElementById("msg");

  if (nome === "" || descricao === "" || imagem === "" || preco === "") {
    msg.innerHTML = "Preencha todos os campos.";
    msg.style.color = "#cc6666";
    return;
  }

  var dados = {
    nome: nome,
    descricao: descricao,
    imagem: imagem,
    preco: parseFloat(preco)
  };

  var xhr = new XMLHttpRequest();
  xhr.open("POST", "/pocoes", true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = function () {
    if (xhr.status === 201) {
      msg.innerHTML = "Pocao cadastrada com sucesso!";
      msg.style.color = "#7cbb6e";

      document.getElementById("nome").value = "";
      document.getElementById("descricao").value = "";
      document.getElementById("imagem").value = "";
      document.getElementById("preco").value = "";

      carregarLista();
    } else {
      msg.innerHTML = "Erro ao cadastrar a pocao.";
      msg.style.color = "#cc6666";
    }
  };

  xhr.send(JSON.stringify(dados));
};

// carrega a lista quando a pagina abre
carregarLista();
