const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "task_board",
});

async function testConnection() {
  const connection = await pool.getConnection();
  connection.release();
}

// read all tasks, optionally only one status
async function getAllTasks(status) {
  if (status) {
    const [rows] = await pool.execute(
      "SELECT * FROM tasks WHERE status = ? ORDER BY id",
      [status],
    );
    return rows;
  }

  const [rows] = await pool.execute("SELECT * FROM tasks ORDER BY id");
  return rows;
}

module.exports = { testConnection, getAllTasks };
