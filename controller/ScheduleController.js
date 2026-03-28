const { Schedule } = require("../models")

class ScheduleController {

  static async createSchedule(req, res) {
    try {
      const { date, startTime, endTime } = req.body

      const schedule = await Schedule.create({
        date,
        startTime,
        endTime
      })

      res.status(201).json(schedule)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  static async getSchedules(req, res) {
    try {
      const schedules = await Schedule.findAll()
      res.json(schedules)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  // ✅ FALTAVA
  static async getScheduleById(req, res) {
    try {
      const { id } = req.params

      const schedule = await Schedule.findByPk(id)

      if (!schedule) {
        return res.status(404).json({ message: "Agendamento não encontrado" })
      }

      res.json(schedule)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  // ✅ FALTAVA
  static async deleteSchedule(req, res) {
    try {
      const { id } = req.params

      const schedule = await Schedule.findByPk(id)

      if (!schedule) {
        return res.status(404).json({ message: "Agendamento não encontrado" })
      }

      await schedule.destroy()

      res.json({ message: "Agendamento deletado com sucesso" })

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}

module.exports = ScheduleController