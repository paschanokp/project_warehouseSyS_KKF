const express = require('express')
const router = express.Router()
const {authCheck,adminCheck} = require('../middlewares/authCheck')
// import controller
const {create, list, read, remove} = require('../controllers/h_order')

// create h_order
router.post("/header-order",authCheck,adminCheck, create);

// get header_order by count
router.get("/header-orders/:count",authCheck,adminCheck, list);

// read header_order findone
router.get("/header_order/:id",authCheck,adminCheck,read);

// delete header_order by id
router.delete("/header_order/:id",authCheck,adminCheck, remove);



module.exports = router;