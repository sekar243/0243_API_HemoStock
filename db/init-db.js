const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

const DB = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hemostock',
  ssl: process.env.DB_SSL === 'true',
};

async function main() {
  const conn = await mysql.createConnection({
    host: DB.host,
    port: DB.port,
    user: DB.user,
    password: DB.password,
    ssl: DB.ssl ? { rejectUnauthorized: true } : undefined,
    multipleStatements: true,
  });
  try {
    try {
      await conn.query(
        `CREATE DATABASE IF NOT EXISTS \`${DB.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
    } catch (e) {
      console.warn(`Lewati pembuatan database (${e.message}).`);
    }
    await conn.query(`USE \`${DB.database}\``);
    const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await conn.query(sql);
    console.log(`Tabel siap di database "${DB.database}".`);
  } finally {
    await conn.end();
  }
}

main().catch((e) => {
  console.error('Gagal menyiapkan database:', e.message);
  process.exit(1);
});