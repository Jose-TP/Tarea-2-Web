import express from "express";
import {
  listarPocoes,
  buscarPocao,
  criarPocao,
  removerPocao,
} from "../controllers/pocaoController.js";

const router = express.Router();

router.get("/pocoes", listarPocoes);
router.get("/pocoes/:id", buscarPocao);
router.post("/pocoes", criarPocao);
router.delete("/pocoes/:id", removerPocao);

export default router;
