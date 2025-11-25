import React, { useState, useEffect } from "react";
import { createProduct, deleteProduct } from "../../api/Product";
import useWarehouse from "../../manage_zustand/warehouse";
import { toast } from "react-toastify";
import { Plus, Package } from "lucide-react"; 
import ProductItems from "./ProductItems";

const initialState = {
  goods_id: "",
  goods_name: "",
  cost_unit: "",
};

const FormProduct = () => {
  const token = useWarehouse((state) => state.token);
  const getProduct = useWarehouse((state) => state.getProduct);
  const products = useWarehouse((state) => state.products);

  const [form, setForm] = useState(initialState);

  useEffect(() => {
    getProduct(token, 1000);
  }, []);

  const handleOnChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const product = {
        ...form,
        cost_unit: Number(form.cost_unit),
      };
      const res = await createProduct(token, product);
      getProduct(token);
      setForm(initialState);
      toast.success(`เพิ่มข้อมูล ${res.data.goods_name} สำเร็จ`);
    } catch (err) {
      const errMsg = err.response?.data?.message;
      toast.error(errMsg);
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("ต้องการลบสินค้านี้ใช่หรือไม่?")) {
      try {
        await deleteProduct(token, id);
        toast.success("ลบสินค้าเรียบร้อยแล้ว");
        getProduct(token);
      } catch (err) {
        console.log(err);
        toast.error("เกิดข้อผิดพลาดในการลบ");
      }
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      
 
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 mb-8 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Package className="text-indigo-600" />
            เพิ่มสินค้า
          </h2>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
            
            <div className="w-full md:w-1/4">
              <label htmlFor="goods_id" className="block text-sm font-medium text-gray-500 mb-1">
                รหัสสินค้า
              </label>
              <input
                id="goods_id"
                name="goods_id"
                value={form.goods_id}
                onChange={handleOnChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                type="text"
                minLength={10}
                maxLength={10}
                placeholder="เช่น A001..."
                required
              />
            </div>

            <div className="w-full md:w-2/4">
              <label htmlFor="goods_name" className="block text-sm font-medium text-gray-500 mb-1">
                รายละเอียด
              </label>
              <input
                id="goods_name"
                name="goods_name"
                value={form.goods_name}
                onChange={handleOnChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="ระบุชื่อสินค้า..."
                type="text"
                required
              />
            </div>

            <div className="w-full md:w-1/4">
              <label htmlFor="cost_unit" className="block text-sm font-medium text-gray-500 mb-1">
                ราคาต่อหน่วย
              </label>
              <input
                id="cost_unit"
                name="cost_unit"

                value={form.cost_unit}
                onChange={handleOnChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                type="number"
                placeholder="0.00"
                min="1"
                max="999999.9"
                step="any"
                required
              />
            </div>

            <div className="w-full md:w-auto">
              <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                <Plus size={20} />
                <span>เพิ่มสินค้า</span>
              </button>
            </div>
          </form>
        </div>
      </div>

  
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
           <h3 className="text-lg font-bold text-gray-800">รายการสินค้าทั้งหมด ({products?.length || 0})</h3>
        </div>

        <div className="overflow-x-auto">
          <ProductItems products={products} handleDelete={handleDelete} formatPrice={formatPrice}/>
        </div>
        <div className="p-4 border-t border-gray-100 flex justify-center text-gray-400 text-sm gap-4">
            <span className="cursor-pointer hover:text-indigo-600">‹</span>
            <span className="text-indigo-600 font-bold bg-indigo-50 px-2 rounded">1</span>
            <span className="cursor-pointer hover:text-indigo-600">2</span>
            <span className="cursor-pointer hover:text-indigo-600">3</span>
            <span>...</span>
            <span className="cursor-pointer hover:text-indigo-600">›</span>
        </div>
      </div>
    </div>
  );
};

export default FormProduct;