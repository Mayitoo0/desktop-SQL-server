import express from "express";
import { CreateUser } from "../application/CreateUser.js";
import { UserRepositorySql } from "../infrastructure/database/UserRepositorySql.js";

const router = express.Router();

const userRepository = new UserRepositorySql();
const createUser = new CreateUser(userRepository);

router.get("/health", (req, res) => {
  res.send("OK");
});

router.post("/users", async (req, res) => {
  try {
    await createUser.execute(req.body);
    res.status(201).send("Usuario creado");
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
