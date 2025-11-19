import pool from "../db.js";

export const getCursos = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.id, c.titulo, c.instrutor, c.duracao, c.avaliacao, 
             c.nivel, c.imagem, c.descricao, cat.nome AS categoria_nome
      FROM cursos c
      JOIN categorias cat ON cat.id = c.categoria_id
      ORDER BY c.id
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar cursos" });
  }
};

export const getCurso = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
      SELECT c.id, c.titulo, c.instrutor, c.duracao, c.avaliacao, 
             c.nivel, c.imagem, c.descricao, cat.nome AS categoria_nome
      FROM cursos c
      JOIN categorias cat ON cat.id = c.categoria_id
      WHERE c.id = $1
    `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Curso não encontrado" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar curso" });
  }
};
