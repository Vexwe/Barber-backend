const { DataTypes } = require('sequelize')
const conn = require('../db/conn')

const Appointment = conn.define('Appointment', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  appointmentDate: {
    type: DataTypes.DATE,
    allowNull: false
  },

  status: {
    type: DataTypes.STRING,
    defaultValue: "pending"
    // pending | confirmed | cancelled
  }

})

module.exports = Appointment