const prisma = require("../config/prisma");

exports.create = async (req, res) => {
  try {

    // request body
    const { cus_id,cus_name } = req.body;
    const customer = await prisma.cus_name.create({
      data: {
        cus_id: cus_id,
        cus_name: cus_name
      },
    });
    res.json(customer);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.read = async (req, res) => {
  try {

    // request body
    const { id } = req.params;
    const customer = await prisma.cus_name.findFirst({
      where: {
        cus_id: id,
      },
    });
    res.send(customer);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};