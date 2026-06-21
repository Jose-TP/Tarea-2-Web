import { Sequelize } from "sequelize";

// conexao com o banco em memoria, conforme pedido no enunciado
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false,
});

export default sequelize;
