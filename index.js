import express from "express";
import userRouter from "./src/interfaces/user.controller.js";

const app = express();
app.use(express.json());

app.use("/api", userRouter);

app.listen(3000, () => {
  console.log("Microservicio usuarios corriendo en puerto 3000");
});
