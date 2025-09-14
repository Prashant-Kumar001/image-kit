import mysql from "mysql2/promise";

export async function connectToMySql() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "dc=_P8BKJz9Fh+T",
    database: "test",
  });

  return connection;
}
