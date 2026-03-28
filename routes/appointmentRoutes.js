const express = require("express")
const router = express.Router()

const AppointmentController = require("../controller/AppointmentController")

// Criar agendamento
router.post("/", AppointmentController.createAppointment)

// Listar todos
router.get("/", AppointmentController.getAppointments)

// Buscar por ID
router.get("/:id", AppointmentController.getAppointmentById)

// Deletar agendamento
router.delete("/:id", AppointmentController.deleteAppointment)

module.exports = router