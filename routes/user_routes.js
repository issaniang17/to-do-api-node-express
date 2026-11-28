const express = require('express')
const router = express.Router()
const userControl = require('../controller/users_controller')
router.post('/signup', userControl.signup)
router.post('/login', userControl.login)


module.exports = router