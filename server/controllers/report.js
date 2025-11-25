const prisma = require("../config/prisma");

exports.read = async (req, res) => {
  try {
    // request body
    const { gdoc_date1, gdoc_date2 } = req.body;
    const results = await prisma.d_order.findMany({
      where: {
        ord_date: {
          gte: new Date(gdoc_date1),
          lte: new Date(gdoc_date2),
        },
        fin_date: null,
      },
      include: {
        product: true,
        order: {
          include: {
            customer: true,
          },
        },
      },
    });

    res.send(results);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
