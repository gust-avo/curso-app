import pg from "pg";
const { Pool } = pg;

const pool = new Pool({
  user: "postgres",
  password: "senai",
  host: "localhost",
  port: 5432,
  database: "cursosdb",
});

export default pool;
