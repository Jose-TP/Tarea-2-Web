import Pocao from "./models/Pocao.js";

// dados iniciais das pocoes, conforme o enunciado da atividade
export async function popularBanco() {
  await Pocao.bulkCreate([
    {
      nome: "Pocao Blue Sky",
      descricao:
        "Essa pocao prove um surto de inspiracao por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
      imagem:
        "https://i.ibb.co/ZzS7xb2/rsz-sky.png",
      preco: 300,
    },
    {
      nome: "Pocao do Perfume Misterioso",
      descricao:
        "Essa pocao faz com que voce fique cheirando lilas e groselha por 24 dias. Essencia muito admirada pelos bruxos.",
      imagem:
        "https://i.ibb.co/pyhZJXf/rsz-lilas.png",
      preco: 200,
    },
    {
      nome: "Pocao de Pinus",
      descricao:
        "Essa pocao faz com que voce fique 10 cm mais alto! Observacao: efeitos colaterais desconhecidos.",
      imagem:
        "https://i.ibb.co/DkzdL1q/rsz-pinus.png",
      preco: 3000,
    },
    {
      nome: "Pocao da Beleza Eterna",
      descricao: "Veneno que mata rapido.",
      imagem:
        "https://i.ibb.co/9p872NK/rsz-1beleza.png",
      preco: 100,
    },
    {
      nome: "Pocao do Arco Iro",
      descricao: "Traz felicidade momentanea. Pode durar de 10 minutos a 2 dias.",
      imagem:
        "https://i.ibb.co/PrC09MP/rsz-2unicornio.png",
      preco: 120,
    },
    {
      nome: "Caldeirao das Verdades Secretas",
      descricao:
        "As pessoas lhe darao apenas verdades por 1 hora. E necessario beber os 5L.",
      imagem:
        "https://i.ibb.co/s9Lyvj8/rsz-verdades.png",
      preco: 150,
    },
  ]);
}
