import mysql from 'mysql2/promise';

let pool;

const connectionConfig = {
  host: process.env.MYSQL_HOST || 'localhost',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  allowPublicKeyRetrieval: true,
};

// 连接本地 MySQL，并确保数据库和 notes 表存在。
export async function getDatabase() {
  if (!pool) {
    const serverConnection = await mysql.createConnection(connectionConfig);
    const databaseName = process.env.MYSQL_DATABASE || 'learn_log';

    await serverConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await serverConnection.end();

    pool = mysql.createPool({
      ...connectionConfig,
      database: databaseName,
      waitForConnections: true,
      connectionLimit: 10,
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT,
        content TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
      )
    `);
  }

  return pool;
}
