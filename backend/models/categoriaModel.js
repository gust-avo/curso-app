import db from "../db.js";

export async function listarCategorias() {
  return db.query("SELECT * FROM categorias ORDER BY id");
}

export async function buscarCategoria(id) {
  return db.query("SELECT * FROM categorias WHERE id = $1", [id]);
}
