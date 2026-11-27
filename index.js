// Importações
const express = require('express')
const cors = require('cors')
const {Sequelize, DataTypes } = require('sequelize')

// Configuração do Banco de Dados.
const sequelize = new Sequelize('db_projeto', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

// Caracteristicas da tabela no banco de dados.
const Cliente = sequelize.define('Cliente', {
    nome: {type:DataTypes.STRING, allownull: false},
    email: {type:DataTypes.STRING, allownull: false},
    telefone: {type:DataTypes.STRING, allownull: false}
})
    
    
// Configuração do API.
const api = express()
api.use(cors())
api.use(express.json())

const port = 3001

// Cadastrar um nova cliente.

api.post('/clientes', async (req, res) => {
    try {
        //VIRÃO DO BRUNO
        const {nome, email, telefone} = req.body

        // SALVANDO NA TELA DO BANCO DE DADOS
        const novoCliente = await Cliente.create({ nome, email, telefone })

        //RESPOSTA DA API
        res.status(201).json({
            mensagem: 'Cliente cadastrado com sucesso!',
            cliente: novoCliente
        })
    } catch (erro) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar cliente!', })
    }
})

//Buscar todos os clientes no banco de dados.

api.get('/clientes', async (req, res) => {
    try {
        const todosOsClientes = await Cliente.findAll()
        res.status(200).json(todosOsClientes)
        } catch (erro) {
            res.status(500).json({ mensagem: 'Erro ao buscar clientes!',})
        }
})

// Iniciando o servidor e conectando ao banco de dados.
sequelize.sync().then(() => {
    api.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log('Banco de dados conectado.')
        })
}).catch(erro => {
    console.log('Erro ao conectar a banco de dados.')
    console.log('Encontre o erro aqui:', erro)
})