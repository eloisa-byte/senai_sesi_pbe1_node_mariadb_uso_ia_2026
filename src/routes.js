const express = require('express')
const router = express.Router()

const usuario = require('./controllers.js/usuario')
const usoia = require('./controllers.js/usoia')

router.post('/usuarios', usuario.cadastrar)
router.get('/usuarios', usuario.listar)
router.put('/usuarios/:id', usuario.atualizar)
router.delete('/usuarios/:id', usuario.excluir)
router.post('/login', usuario.login)

router.post('/usoia', usoia.cadastrar)
router.get('/usoia', usoia.listar)
router.put('/usoia/:id', usoia.atualizar)
router.delete('/usoia/:id', usoia.excluir)

router.get('/usoia/resumo', usoia.resumo)

module.exports = router