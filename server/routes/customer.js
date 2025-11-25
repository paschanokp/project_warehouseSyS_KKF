const express = require('express')
const router = express.Router()
const {authCheck,adminCheck} = require('../middlewares/authCheck')
// import controller
const {create,read} = require('../controllers/customer')

// create cus_name
router.post("/customer",authCheck,adminCheck, create);

// read customer
router.get("/customer/:id",authCheck,adminCheck,read);

module.exports = router;