const { DataTypes } = require('sequelize')
const conn = require('../db/conn')

const Service = conn.define('Service', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  price: {
    type: DataTypes.FLOAT,
    allowNull: false
  },

  duration: {
    type: DataTypes.INTEGER,
    allowNull: false
  }

})

module.exports = Service