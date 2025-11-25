const prisma = require("../config/prisma");
const { z, ZodError } = require("zod");

// validate schema with zod
const productSchema = z.object({
  goods_id: z.string().length(10, { message: "good_id must have 10 digits" }),
  cost_unit: z.number().min(0, { message: "cost_unit more than 0" }),
});

// create product (good_name table)
exports.create = async (req, res) => {
  try {
    // validate data zod request body
    const validatedData = productSchema.parse(req.body);

    // validate goods_id
    const product_id = await prisma.goods_name.findFirst({
      where: {
        goods_id: validatedData.goods_id,
      },
    });
    if (product_id) {
      return res.status(400).json({ message: "รหัสสินค้านี้มีอยู่แล้ว" });
    }

    // request body
    const { goods_name } = req.body;
    const product = await prisma.goods_name.create({
      data: {
        goods_id: validatedData.goods_id,
        goods_name: goods_name,
        cost_unit: parseFloat(validatedData.cost_unit)
      },
    });
    res.send(product);
  } catch (err) {
    if (err instanceof ZodError) {

        const errorMessage = err.issues[0].message; 
        
        return res.status(400).json({ 
            message: errorMessage 
        });
    }
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.list = async (req, res) => {
  try {
    // query good_name table
    const { count } = req.params;
    const products = await prisma.goods_name.findMany({
      take: parseInt(count),
      orderBy: { createdAt: "desc" },
    });
    res.send(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.read = async (req, res) => {
  try {
    // query findone
    const { id } = req.params;
    const products = await prisma.goods_name.findFirst({
      where: {
        goods_id: id,
      },
    });
    res.send(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.update = async (req, res) => {
  try {
    // validate data zod request body
    const validatedData = productSchema
      .omit({ goods_id: true })
      .parse(req.body);
    // request body
    const { goods_name } = req.body;
    const product = await prisma.goods_name.update({
      where: {
        goods_id: req.params.id,
      },
      data: {
        goods_name: goods_name,
        cost_unit: parseFloat(validatedData.cost_unit)
      },
    });
    res.send(product);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.remove = async (req, res) => {
  try {
    // delete good_name with id
    const { id } = req.params;
    const product = await prisma.goods_name.delete({
      where: {
        goods_id: id,
      },
    });
    if(!product){
      return res.status(400).json({message:"Product not Found!!"})
    }
    res.send('Deleted Success');
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.listby = async (req, res) => {
  try {
    const { sort, order, limit } = req.body;
    const products = await prisma.goods_name.findMany({
      take: limit,
      orderBy: {
        [sort]: order,
      },
    });
    res.send(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

const handleQuery = async (req, res, query) => {
  try {
    const products = await prisma.goods_name.findMany({
      where: {
        goods_name: {
          contains: query,
        },
      },
    });
    res.send(products);
  } catch (err) {
    console.log(err);
    res.status(500).send("search Error");
  }
};

exports.searchFilters = async (req, res) => {
  try {
    const { query, cost_unit } = req.body;

    if (query) {
      console.log("ได้อันนี้น้าา--->", query);
      await handleQuery(req,res,query)
    }
    if (cost_unit) {
      console.log("ได้ราคานี้น้า--->", cost_unit);
    }

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
