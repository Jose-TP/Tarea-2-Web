import Pocao from "../models/Pocao.js";

// lista todas as pocoes
export async function listarPocoes(req, res) {
  const pocoes = await Pocao.findAll();
  res.json(pocoes);
}

// busca uma pocao pelo id
export async function buscarPocao(req, res) {
  const pocao = await Pocao.findByPk(req.params.id);

  if (!pocao) {
    return res.status(404).json({ erro: "Pocao nao encontrada" });
  }

  res.json(pocao);
}

// cadastra uma nova pocao
export async function criarPocao(req, res) {
  const { nome, descricao, imagem, preco } = req.body;

  if (!nome || !descricao || !imagem || !preco) {
    return res.status(400).json({ erro: "Todos os campos sao obrigatorios" });
  }

  const novaPocao = await Pocao.create({ nome, descricao, imagem, preco });
  res.status(201).json(novaPocao);
}

// remove uma pocao pelo id
export async function removerPocao(req, res) {
  const pocao = await Pocao.findByPk(req.params.id);

  if (!pocao) {
    return res.status(404).json({ erro: "Pocao nao encontrada" });
  }

  await pocao.destroy();
  res.json({ mensagem: "Pocao removida com sucesso" });
}
