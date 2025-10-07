import express from "express"
import ControllerTemperatura from "../controllers/temperatura.js"

// Rotas do express
const router = express.Router()

// Primeiro parametro é o ENDPOINT
router.post("/celFah", ControllerTemperatura.ConvertCelToFah)
router.post("/fahCel", ControllerTemperatura.ConvertFahToCel)

export default router