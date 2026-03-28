const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

class UserController {

  static async register(req, res) {
    try {
      const { name, email, password, role } = req.body

      if (!name || !email || !password) {
        return res.status(422).json({ message: "Dados obrigatórios faltando" })
      }

      const userExists = await User.findOne({ where: { email } })

      if (userExists) {
        return res.status(422).json({ message: "Email já cadastrado" })
      }

      const salt = await bcrypt.genSalt(10)
      const passwordHash = await bcrypt.hash(password, salt)

      const user = await User.create({
        name,
        email,
        password: passwordHash,
        role: role || "user"
      })

      res.status(201).json({
        message: "Usuário criado com sucesso",
        user
      })

    } catch (error) {
      res.status(500).json({ message: "Erro no servidor" })
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body

      if (!email || !password) {
        return res.status(422).json({ message: "Email e senha obrigatórios" })
      }

      const user = await User.findOne({ where: { email } })

      if (!user) {
        return res.status(404).json({ message: "Usuário não encontrado" })
      }

      const checkPassword = await bcrypt.compare(password, user.password)

      if (!checkPassword) {
        return res.status(422).json({ message: "Senha inválida" })
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET || "segredo",
        { expiresIn: "7d" }
      )

      res.status(200).json({
        message: "Login realizado com sucesso",
        token
      })

    } catch (error) {
      res.status(500).json({ message: "Erro no servidor" })
    }
  }

  static async getAllUsers(req, res) {
    try {
      const users = await User.findAll({
        attributes: { exclude: ["password"] }
      })

      res.status(200).json(users)

    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar usuários" })
    }
  }

  static async getUserById(req, res) {
    try {
      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ["password"] }
      })

      if (!user) {
        return res.status(404).json({ message: "Usuário não encontrado" })
      }

      res.status(200).json(user)

    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar usuário" })
    }
  }
}

module.exports = UserController