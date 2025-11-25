const express = require('express')
const router = express.Router()
const {authCheck,adminCheck} = require('../middlewares/authCheck')
// import controller
const {read} = require('../controllers/report')

// read report
router.post("/report",authCheck,adminCheck,read);

module.exports = router;