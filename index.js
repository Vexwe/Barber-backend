require("dotenv").config()

const express = require("express")
const app = express()

const conn = require("./db/conn")

// importar models (para o sequelize reconhecer)
require("./models/index")

// importar rotas
const routes = require("./routes")

// middlewares
app.use(express.json())

// prefixo da API
app.use("/api", routes)

async function startServer() {
  try {

    // testar conexão com banco
    await conn.authenticate()
    console.log("Banco conectado com sucesso!")

    // sincronizar models com banco
    await conn.sync()
    console.log("Tabelas sincronizadas!")

    // iniciar servidor
    const PORT = process.env.PORT || 3000

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`)
    })

  } catch (error) {
    console.error("Erro ao iniciar servidor:", error)
  }
}

startServer()