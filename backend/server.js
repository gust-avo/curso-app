import express from "express";
import cors from "cors";

import cursosRoutes from "./routes/cursosRoutes.js";
import categoriasRoutes from "./routes/categoriasRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/cursos", cursosRoutes);
app.use("/categorias", categoriasRoutes);

app.listen(3001, () => {
  console.log("Backend rodando na porta 3001");
});
