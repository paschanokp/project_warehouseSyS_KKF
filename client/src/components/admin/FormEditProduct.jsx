import React, { useState, useEffect } from "react";
import { readProduct, updateProduct } from "../../api/Product";
import useWarehouse from "../../manage_zustand/warehouse";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { Save, ArrowLeft, Package } from "lucide-react"; // เพิ่มไอคอน

const initialState = {
  goods_id: "",
  goods_name: "",
  cost_unit: "",
};

const FormEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = useWarehouse((state) => state.token);

  const [form, setForm] = useState(initialState);

  useEffect(() => {
    fetchProduct(token, id);
  }, []);

  const fetchProduct = async (token, id) => {
    try {
      const res = await readProduct(token, id);
      console.log("res from backend", res);
      setForm(res.data);
    } catch (err) {
      console.log(err);
      toast.error("ไม่สามารถดึงข้อมูลสินค้าได้");
    }
  };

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
      const res = await updateProduct(token, id, product);
      console.log(res);

      toast.success(`อัพเดท ${res.data.goods_name} สำเร็จ`);
      navigate("/admin/products");
    } catch (err) {
      const errMsg = err.response?.data?.message;
      toast.error(errMsg);
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800 flex items-center justify-center">
      
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                <Package size={24} />
             </div>
             <h1 className="text-xl font-bold text-gray-800">แก้ไขข้อมูลสินค้า</h1>
          </div>
          
          <button 
            onClick={() => navigate('/admin/products')}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
            title="ย้อนกลับ"
          >
            <ArrowLeft size={24} />
          </button>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label htmlFor="goods_id" className="block text-sm font-medium text-gray-500 mb-1">
                รหัสสินค้า 
              </label>
              <input
                value={form.goods_id}
                onChange={handleOnChange}
                id="goods_id"
                name="goods_id"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 text-gray-500 cursor-not-allowed focus:outline-none"
                type="text"
                minLength={10}
                maxLength={10}
                disabled
                required
              />
              
            </div>

            <div>
              <label htmlFor="goods_name" className="block text-sm font-medium text-gray-700 mb-1">
                รายละเอียด
              </label>
              <input
                id="goods_name"
                name="goods_name"
                onChange={handleOnChange}
                value={form.goods_name}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="กรุณากรอกรายละเอียดสินค้า"
                type="text"
                required
              />
            </div>

            <div>
              <label htmlFor="cost_unit" className="block text-sm font-medium text-gray-700 mb-1">
                ราคาต่อหน่วย (บาท)
              </label>
              <input
                id="cost_unit"
                name="cost_unit"
                onChange={handleOnChange}
                value={form.cost_unit}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                type="number"
                placeholder="0.00"
                min="1"
                max="999999.9"
                step="any"
                required
              />
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button 
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <Save size={20} />
                บันทึกการแก้ไข
              </button>
              
              <button 
                type="button"
                onClick={() => navigate('/admin/products')}
                className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 font-semibold py-2.5 px-6 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default FormEditProduct;