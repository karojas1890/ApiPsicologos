import express from "express";
import { obtenerPsicologoPorCodigo } from "../Libraries/Psicologo.library.js";
import { buscarPorNombre} from "../Libraries/Psicologo.library.js";

const router = express.Router();

// GET /api/Psicologos/:cedula
router.get("/:codigo", async (req, res) => {
  try {
    const psicologo = await obtenerPsicologoPorCodigo(req.params.codigo);
    if (!psicologo) return res.status(404).json({ message: "Psicologo no encontrada" });
    res.json(psicologo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
});

router.get("/nombre/:nombre", async (req, res) => {
  try {
    const lista = await buscarPorNombre(req.params.nombre);
    if (lista.length === 0) return res.status(404).json({ message: "Sin resultados" });

    res.json(lista);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
});

export default router;
