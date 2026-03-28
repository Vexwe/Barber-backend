const User = require('./User')
const Service = require('./Service')
const Schedule = require('./Schedule')
const Appointment = require('./Appointment')

/* RELAÇÕES */

// profissional cria serviços
User.hasMany(Service)
Service.belongsTo(User)

// profissional possui horários
User.hasMany(Schedule)
Schedule.belongsTo(User)

// agendamento liga tudo
User.hasMany(Appointment, { as: "ClientAppointments" })
Appointment.belongsTo(User)

Service.hasMany(Appointment)
Appointment.belongsTo(Service)

Schedule.hasOne(Appointment)
Appointment.belongsTo(Schedule)
  
module.exports = {
  User,
  Service,
  Schedule,
  Appointment
}