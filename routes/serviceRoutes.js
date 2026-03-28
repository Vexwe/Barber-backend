const express = require("express")
const router = express.Router()

const ServiceController = require("../controller/ServiceController")

router.post("/", ServiceController.createService)

router.get("/", ServiceController.getServices)

router.get("/:id", ServiceController.getServiceById)

router.delete("/:id", ServiceController.deleteService)

module.exports = router