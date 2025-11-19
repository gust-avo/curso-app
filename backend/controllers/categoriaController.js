import pool from "../db.js";

export const getCategorias = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categorias ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar categorias" });
  }
};
