const { Service } = require("../models")

class ServiceController {

  static async createService(req, res) {
    try {
      const { name, price, duration } = req.body

      const service = await Service.create({
        name,
        price,
        duration
      })

      res.status(201).json(service)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  static async getServices(req, res) {
    try {
      const services = await Service.findAll()
      res.json(services)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  // ✅ FALTAVA ESTE
  static async getServiceById(req, res) {
    try {
      const { id } = req.params

      const service = await Service.findByPk(id)

      if (!service) {
        return res.status(404).json({ message: "Serviço não encontrado" })
      }

      res.json(service)

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  // ✅ FALTAVA ESTE
  static async deleteService(req, res) {
    try {
      const { id } = req.params

      const service = await Service.findByPk(id)

      if (!service) {
        return res.status(404).json({ message: "Serviço não encontrado" })
      }

      await service.destroy()

      res.json({ message: "Serviço deletado com sucesso" })

    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}

module.exports = ServiceController