const { DataTypes } = require('sequelize')
const conn = require('../db/conn')

const Schedule = conn.define('Schedule', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },

  startTime: {
    type: DataTypes.TIME,
    allowNull: false
  },

  endTime: {
    type: DataTypes.TIME,
    allowNull: false
  }

})

module.exports = Schedule