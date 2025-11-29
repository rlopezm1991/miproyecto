import mongoose from "mongoose";

const personaSchema = new mongoose.Schema({
  nombre: String,
  edad: Number,
  nacimiento: String
});

export default mongoose.model("Persona", personaSchema);
