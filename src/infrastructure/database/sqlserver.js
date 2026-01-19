import sql from "mssql";

const config = {
  user: "sa",
  password: "Password123*",
  server: "localhost",
  port: 1433,
  database: "UsersDB",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

export async function getConnection() {
  return sql.connect(config);
}

export class UserRepositorySql {
  async save(data) {
    const pool = await getConnection();
    await pool.request()
      .input('name', sql.VarChar, data.name)
      .input('email', sql.VarChar, data.email)
      .query('INSERT INTO Users (name, email) VALUES (@name, @email)');
  }
}
