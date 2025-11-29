import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import personasRouter from "./src/routes/personas.js";

const app = express();
app.use(express.json());
app.use(cors());

// Conexión a MongoDB
mongoose.connect("mongodb://mongo:27017/miproyecto")
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error(err));

app.use("/personas", personasRouter);

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
