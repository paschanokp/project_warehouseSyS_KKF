const prisma = require("../config/prisma");

// create m_order
exports.create = async (req, res) => {
  try {
    const { gdoc_date1, gdoc_date2 } = req.body;

    if (!gdoc_date1 || !gdoc_date2) {
      return res
        .status(400)
        .json({
          msg: "กรุณาระบุวันเริ่มต้นและวันสิ้นสุด (gdoc_date1, gdoc_date2)",
        });
    }

    const startDate = new Date(gdoc_date1);
    const endDate = new Date(gdoc_date2);
    endDate.setHours(23, 59, 59, 999); 

    const ordersToMove = await prisma.d_order.findMany({
      where: {
        fin_date: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        order: true, // Join ไปที่ h_order เพื่อเอา cus_id และ order_date
      },
    });

    if (ordersToMove.length === 0) {
      return res
        .status(200)
        .json({ msg: "ไม่พบรายการที่ต้องประมวลผลในช่วงเวลาที่เลือก" });
    }

    const mOrderData = ordersToMove.map((item) => ({
      cus_id: item.order.cus_id,
      goods_id: item.goods_id,
      doc_date: item.order.order_date, // ใช้ Order date เป็น Doc date
      ord_date: item.ord_date,
      fin_date: item.fin_date, 
      amount: item.amount,
      cost_tot: item.tot_prc, 
      sys_date: new Date()
    }));

    // เก็บ order_no ที่ถูก process เพื่อนำไปลบ
    // ใช้ Set เพื่อกรอง order_no ที่ซ้ำกันออก
    const orderNosToDelete = [
      ...new Set(ordersToMove.map((item) => item.order_no)),
    ];

    // transaction
    await prisma.$transaction([
      // เพิ่มลง m_order
      prisma.m_order.createMany({
        data: mOrderData,
        skipDuplicates: true, // ข้ามถ้ามีข้อมูลซ้ำ 
      }),

      // ลบออกจาก h_order
      prisma.h_order.deleteMany({
        where: {
          order_no: {
            in: orderNosToDelete,
          },
        },
      }),
    ]);

    res.json({
      msg: "ประมวลผลข้อมูลสำเร็จ",
      count: mOrderData.length,
      moved_data: mOrderData,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};
