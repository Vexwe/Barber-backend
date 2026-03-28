const express = require("express")
const router = express.Router()

router.use("/users", require("./userRoutes"))
router.use("/services", require("./serviceRoutes"))
router.use("/schedules", require("./scheduleRoutes"))
router.use("/appointments", require("./appointmentRoutes"))

module.exports = router