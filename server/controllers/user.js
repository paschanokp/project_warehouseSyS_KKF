const prisma = require("../config/prisma");

exports.read = async (req, res) => {
  try {
    // ger report
    const { id } = req.params;
    const allOrders = await prisma.h_order.findFirst({
      where:{
        order_no: Number(id)
      },
      include: {
        customer: true, // Join เอาชื่อลูกค้า
        details: true, // Join d_orde เพื่อมาคำนวณ
      },
      orderBy: {
        order_no: "asc", // เรียงลำดับตามเลขที่
      },
    });
    res.json(allOrders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.changeStatus = async (req, res) => {
  try {
    // ger report
    const { id, enabled } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { enabled: enabled },
    });

    res.json("Update Status Success");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.changeRole = async (req, res) => {
  try {
    // ger report
    // ger report
    const { id, role } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { role: role },
    });

    res.json("Update Role Success");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
