import express from "express";
import cors from "cors";
import sequelize from "./config/database.js";
import pocaoRoutes from "./routes/pocaoRoutes.js";
import { popularBanco } from "./seed.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("frontend"));

// rotas do web service
app.use(pocaoRoutes);

// sincroniza o banco, popula com os dados iniciais e inicia o servidor
sequelize.sync().then(async () => {
  await popularBanco();

  app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
    console.log("Loja:  http://localhost:3000/");
    console.log("Admin: http://localhost:3000/admin.html");
  });
});
