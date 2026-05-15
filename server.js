import express from "express";
import cors from "cors";
import cardRoutes from "./routes/cardRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/card", cardRoutes);

app.get("/", (req, res) => res.json({ mensaje: "Servidor funcionando" }));

const cardData = {
  imagen: null,
  cita: "El que sueña sin lucha no llega. El que lucha sin soñar no sirve",
  autor: "anonimo",
};

app.get("/api/card", (req, res) => {
  res.json(cardData);
});

const secciones = [
  { id: "about", label: "Sobre mi" },
  { id: "interest", label: "Intereses" },
  { id: "share", label: "Compartir" },
  { id: "portfolio", label: "Portfolio" },
];

app.get("/api/secciones", (req, res) => {
  res.json(secciones);
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
