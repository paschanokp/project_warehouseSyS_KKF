const prisma = require("../config/prisma");
const { z, ZodError } = require("zod");

const productSchema = z.object({
  amount: z.number().min(0, { message: "amount more than 0" }),
});

// create detail_order (d_oder table)
exports.create = async (req, res) => {
  try {
    // request body
    const validatedData = productSchema.parse(req.body);
    const { goods_id, order_no, ord_date, fin_date } = req.body;

    const detail = await prisma.goods_name.findFirst({
      where: {
        goods_id: goods_id,
      },
    });

    if (!detail) {
      return res.status(404).json({ message: "ไม่พบสินค้า" });
    }

    const order_id = await prisma.h_order.findFirst({
      where: {
        order_no: order_no,
      },
    });

    if (!order_id) {
      return res.status(404).json({ message: "ไม่พบเลขออเดอร์" });
    }

    const product_id = await prisma.d_order.findFirst({
      where: {
        order_no: order_no,
        goods_id: goods_id,
      },
    });
    if (product_id) {
      return res.status(400).json({ message: "มีสินค้านี้อยู่แล้ว" });
    }

    const unitPrice = Number(detail.cost_unit);
    const quantity = Number(validatedData.amount);
    const total = unitPrice * quantity;

    const details_order = await prisma.d_order.create({
      data: {
        order_no: Number(order_no),
        goods_id: detail.goods_id,
        ord_date: ord_date,
        fin_date: fin_date,
        amount: quantity,
        cost_unit: detail.cost_unit,
        tot_prc: total,
      },
    });

    res.send(details_order);
  } catch (err) {
    if (err instanceof ZodError) {
      const errorMessage = err.issues[0].message;

      return res.status(400).json({
        message: errorMessage,
      });
    }
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.list = async (req, res) => {
  try {
    //get detail_order
    const { id } = req.params;

    const detail_orders = await prisma.d_order.findMany({
      where: {
        order_no: Number(id),
      },
      include: {
        product: true,
      },
    });

    if (!detail_orders) {
      return res.status(404).json({ message: "ไม่พบข้อมูล Order นี้" });
    }

    res.send(detail_orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.read = async (req, res) => {
  try {
    //get detail_order Find one
    const { id } = req.params;
    const detail_order = await prisma.d_order.findFirst({
      where: {
        order_no: Number(id),
      },
    });
    res.send(detail_order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.read_compositekey = async (req, res) => {
  try {
    //get detail_order composite key
    const { order_no, goods_id } = req.params;

    const header_order = await prisma.h_order.findFirst({
      where: {
        order_no: Number(order_no),
        details: {
          some: {
            goods_id: goods_id,
          },
        },
      },
      include: {
        customer: true,
        details: {
          where: {
            goods_id: goods_id,
          },
        },
      },
    });

    if (!header_order) {
      return res.status(404).send("ไม่มีข้อมูล");
    }

    res.send(header_order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.update = async (req, res) => {
  try {
    const { order_no, goods_id } = req.params;
    const { goods_id: new_goods_id, ord_date, fin_date } = req.body;

    // กำหนด target_GoodsId ใช้ตัวใหม่ ถ้าไม่มีใช้ตัวเดิม
    const target_GoodsId = new_goods_id ? new_goods_id : goods_id;

    const validatedData = productSchema.parse(req.body);

    // เช็คว่ารหัสสินค้าที่กำลังจะบันทึก มีอยู่จริงในตารางสินค้าหลักไหม
    const detail_order = await prisma.goods_name.findUnique({
      where: {
        goods_id: target_GoodsId,
      },
    });

    if (!detail_order) {
      return res.status(404).json({ message: "ไม่พบข้อมูลสินค้าในระบบ" });
    }

    // เช็คสินค้าซ้ำเฉพาะกรณีที่ "มีการเปลี่ยนรหัสสินค้า" เท่านั้น
    if (new_goods_id && new_goods_id !== goods_id) {
      const duplicateProduct = await prisma.d_order.findFirst({
        where: {
          order_no: Number(order_no),
          goods_id: new_goods_id,
        },
      });

      if (duplicateProduct) {
        return res
          .status(400)
          .json({ message: "สินค้านี้มีอยู่ในรายการคำสั่งซื้อแล้ว" });
      }
    }

    const unitPrice = Number(detail_order.cost_unit);
    const quantity = Number(validatedData.amount);
    const total = unitPrice * quantity;

    const updatedOrder = await prisma.d_order.update({
      where: {
        order_no_goods_id: {
          order_no: Number(order_no),
          goods_id: goods_id,
        },
      },
      data: {
        goods_id: target_GoodsId,

        amount: quantity,
        cost_unit: detail_order.cost_unit,
        tot_prc: total,

        ord_date: ord_date,
        fin_date: fin_date,
      },
    });

    res.send(updatedOrder);
  } catch (err) {
    if (err instanceof ZodError) {
      const errorMessage = err.issues[0].message;
      return res.status(400).json({
        message: errorMessage,
      });
    }
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.remove = async (req, res) => {
  try {
    // delete h_order with id
    const { order_no, goods_id } = req.params;
    const detail_order = await prisma.d_order.delete({
      where: {
        order_no_goods_id: {
          order_no: Number(order_no),
          goods_id: goods_id,
        },
      },
    });
    res.send(detail_order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.summary = async (req, res) => {
  try {
    // get Summary orders
    const allOrders = await prisma.h_order.findMany({
      include: {
        customer: true, // Join เอาชื่อลูกค้า
        details: true, // Join d_orde เพื่อมาคำนวณ
      },
      orderBy: {
        order_no: "asc",
      },
    });

    const result = allOrders.map((order) => {
      // หาจำนวนรายการสินค้า (Count)
      const countItem = order.details.length;

      // หาผลรวม
      // ใช้ reduce วนลูปบวกค่า amount ใน array details
      const sumAmount = order.details.reduce((sum, item) => {
        return sum + Number(item.amount);
      }, 0);

      // หาผลรวมราคาทั้งหมด
      const sumPrice = order.details.reduce((sum, item) => {
        return sum + Number(item.tot_prc);
      }, 0);

      // จัดรูปแบบ Object ที่จะส่งกลับ
      return {
        order_no: order.order_no,
        cus_id: order.cus_id,
        cus_name: order.customer?.cus_name || "ไม่ระบุ",
        cnt: countItem,
        amount: sumAmount,
        total_price: sumPrice,
      };
    });

    res.send(result);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
