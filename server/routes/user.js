const express = require('express')
const router = express.Router()
const {authCheck,adminCheck} = require('../middlewares/authCheck')
const {read,changeStatus,changeRole} = require('../controllers/user')

router.get('/users/:id',authCheck,adminCheck,read)
router.post('/change-status',authCheck,adminCheck,changeStatus)
router.post('/change-role',authCheck,adminCheck,changeRole)


module.exports = router;