import express from "express";
import Persona from "../models/Persona.js";

const router = express.Router();

// Obtener todas las personas
router.get("/", async (req, res) => {
  const personas = await Persona.find();
  res.json(personas);
});

// Agregar persona
router.post("/", async (req, res) => {
  const persona = new Persona(req.body);
  await persona.save();
  res.json(persona);
});

export default router;
