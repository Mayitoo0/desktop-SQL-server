import { getConnection } from "./sqlserver.js";

export class UserRepositorySql {
  async save(user) {
    const pool = await getConnection();
    await pool
      .request()
      .input("name", user.name)
      .input("email", user.email)
      .query(
        "INSERT INTO Users (name, email) VALUES (@name, @email)"
      );
  }
}
