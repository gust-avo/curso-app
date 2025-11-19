import db from "../db.js";

export async function listarCursos() {
  return db.query(`
    SELECT c.*, cat.nome AS categoria_nome
    FROM cursos c
    LEFT JOIN categorias cat ON cat.id = c.categoria_id
    ORDER BY c.id;
  `);
}

export async function buscarCursoPorId(id) {
  return db.query(
    `
    SELECT c.*, cat.nome AS categoria_nome
    FROM cursos c
    LEFT JOIN categorias cat ON cat.id = c.categoria_id
    WHERE c.id = $1
  `,
    [id]
  );
}
