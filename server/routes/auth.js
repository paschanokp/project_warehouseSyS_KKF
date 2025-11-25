const express = require('express')
const router = express.Router()
const {authCheck,adminCheck} = require('../middlewares/authCheck')
// import controller
const { login, register, currentUser } = require('../controllers/auth')

// @ENDPOINT http://localhost:5001/api/register
router.post('/register',register)

// @ENDPOINT http://localhost:5001/api/login
router.post('/login', login)

// @ENDPOINT http://localhost:5001/api/current-user
router.post('/current-user',authCheck,currentUser)
router.post('/current-admin',authCheck,adminCheck,currentUser)

module.exports = router;