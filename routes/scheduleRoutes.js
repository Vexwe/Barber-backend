const express = require("express")
const router = express.Router()

const ScheduleController = require("../controller/ScheduleController")

router.post("/", ScheduleController.createSchedule)

router.get("/", ScheduleController.getSchedules)

router.get("/:id", ScheduleController.getScheduleById)

router.delete("/:id", ScheduleController.deleteSchedule)

module.exports = router