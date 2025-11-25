const prisma = require("../config/prisma");

// create header_order (h_oder table)
exports.create = async (req, res) => {
  try {

    // request body
    const { cus_id,order_date } = req.body;
      // validate cus_id
    const customer_id = await prisma.cus_name.findFirst({
      where: {
        cus_id: cus_id,
      },
    });
    if (!customer_id) {
      return res.status(400).json({ message: "รหัสลูกค้าไม่ถูกต้อง" });
    }
    const header_order = await prisma.h_order.create({
      data: {
        cus_id: cus_id,
        order_date: order_date
      },
    });
    res.json(header_order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.list = async (req, res) => {
  try {

    //get header_order by count
    const { count } = req.params;
    const header_orders = await prisma.h_order.findMany({
      take: parseInt(count),
      orderBy: { createdAt: "desc" },
      include:{
        customer:true
      }
    });
    res.send(header_orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.read = async (req, res) => {
  try {

    //get header_order Find one
    const { id } = req.params;
    const header_order = await prisma.h_order.findFirst({
      where:{
        order_no: Number(id)
      },
      include:{
        customer:true,
        details: true
      },
      orderBy: {
        order_no: "asc", 
      },
     
    });
    res.send(header_order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.remove = async (req, res) => {
  try {
    // delete h_order with id
    const { id } = req.params;
    const header_orders = await prisma.h_order.delete({
      where: {
        order_no: Number(id),
      },
    });
    res.send(header_orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};