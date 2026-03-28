const { Appointment } = require("../models")

class AppointmentController {

  // Criar agendamento
  static async createAppointment(req, res) {
    try {
      const { userId, serviceId, scheduleId } = req.body

      const appointment = await Appointment.create({
        userId,
        serviceId,
        scheduleId
      })

      res.status(201).json(appointment)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  // Listar todos
  static async getAppointments(req, res) {
    try {
      const appointments = await Appointment.findAll()
      res.json(appointments)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  // Buscar por ID
  static async getAppointmentById(req, res) {
    try {
      const appointment = await Appointment.findByPk(req.params.id)

      if (!appointment) {
        return res.status(404).json({
          message: "Agendamento não encontrado"
        })
      }

      res.json(appointment)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  // Deletar agendamento
  static async deleteAppointment(req, res) {
    try {
      const { id } = req.params

      const appointment = await Appointment.findByPk(id)

      if (!appointment) {
        return res.status(404).json({
          message: "Agendamento não encontrado"
        })
      }

      await appointment.destroy()

      res.json({
        message: "Agendamento deletado com sucesso"
      })

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}

module.exports = AppointmentController