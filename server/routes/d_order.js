const express = require('express')
const router = express.Router()
const {authCheck,adminCheck} = require('../middlewares/authCheck')
// import controller
const {create,list,read,read_compositekey,update,remove,summary} = require('../controllers/d_order')

// create d_order
router.post("/detail-order",authCheck,adminCheck, create);

// get d_order 
router.get("/detail-orders/:id",authCheck,adminCheck, list);

// read d_order findone
router.get("/detail-order/:id",authCheck,adminCheck,read);

// read d_order composite key
router.get("/detail-order/:order_no/:goods_id",authCheck,adminCheck,read_compositekey);

// update d_order by id
router.put("/detail-order/:order_no/:goods_id",authCheck,adminCheck, update);

// delete d_order by id
router.delete("/detail-order/:order_no/:goods_id",authCheck,adminCheck, remove);

// get summary orders
router.get("/detail-order",authCheck,adminCheck, summary);


module.exports = router;