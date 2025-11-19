import express from "express";
import { getCursos, getCurso } from "../controllers/cursoController.js";

const router = express.Router();
router.get("/", getCursos);
router.get("/:id", getCurso);

export default router;
