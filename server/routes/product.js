const express = require("express");
const router = express.Router();
const {authCheck,adminCheck} = require('../middlewares/authCheck')
// import controller
const {
  create,
  list,
  read,
  update,
  remove,
  listby,
  searchFilters,
} = require("../controllers/product");

// create product
// @ENDPOINT http://localhost:5001/api/product
router.post("/product",authCheck,adminCheck, create);
// get product by count
router.get("/products/:count",authCheck,adminCheck,list);
// read product findone
router.get("/product/:id",authCheck,adminCheck,read);
// update
router.put("/product/:id",authCheck,adminCheck,update)
// delete product by id
router.delete("/product/:id",authCheck,adminCheck, remove);
// sort product
router.post("/productby",authCheck,adminCheck, listby);
// search filters
router.post("/search/filters",authCheck,adminCheck, searchFilters);

module.exports = router;
