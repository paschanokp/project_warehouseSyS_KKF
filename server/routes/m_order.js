const express = require('express')
const router = express.Router()
const {authCheck,adminCheck} = require('../middlewares/authCheck')
// import controller
const {create} = require('../controllers/m_order')

// process m_order
router.post("/master",authCheck,adminCheck, create);

module.exports = router;