import React, { useEffect, useState } from "react";
import useWarehouse from "../../manage_zustand/warehouse";
import { createHeader } from "../../api/HeaderDetail";
import { toast } from "react-toastify";
import { readCustomer } from "../../api/Customer";
import { Link, useNavigate } from "react-router-dom";
import { FilePlus, User, Calendar, Save, X } from "lucide-react"; // เพิ่ม Icons
import HeaderEdit from "./HeaderEdit";

const FormHeader = () => {
  const token = useWarehouse((state) => state.token);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    cus_id: "",
    cus_name: "", // เพิ่ม field นี้ใน state เพื่อรอรับค่าจากการค้นหา
    order_date: "",
  });

  useEffect(() => {
    if (!form.cus_id) {
      setForm((prev) => ({ ...prev, cus_name: "" }));
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      try {
        const res = await readCustomer(token, form.cus_id);
        setForm((prev) => ({
          ...prev,
          cus_name: res.data.cus_name,
        }));
      } catch (err) {
        setForm((prev) => ({ ...prev, cus_name: "ไม่พบข้อมูลลูกค้า" }));
      }
    }, 800);

    return () => clearTimeout(delayDebounceFn);
  }, [form.cus_id, token]);

  const handleOnChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const header = {
        cus_id: form.cus_id,
        order_date: new Date(form.order_date),
      };

      const res = await createHeader(token, header);
      console.log(res);
      
      const newOrderNo = res.data.order_no;
      toast.success('สร้างใบสั่งซื้อสำเร็จ');
      // ไปหน้าถัดไปเพื่อเพิ่มสินค้า
      navigate(`/admin/header-order/${newOrderNo}`);
    } catch (err) {
      const errMsg = err.response?.data?.message || "เกิดข้อผิดพลาด";
      toast.error(errMsg);
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans text-gray-800">
      
      <div className="max-w-lg w-full bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        
        <div className="p-6 border-b border-gray-100 bg-white flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
             <FilePlus size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">สถานะ เพิ่มรายการส่วน Header การรับคำสั่งซื้อสินค้า</h1>
            <p className="text-sm text-gray-900">เพิ่มข้อมูล Header</p>
          </div>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="cus_id" className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                <User size={16} className="text-gray-400" />
                รหัสลูกค้า
              </label>
              <input
                value={form.cus_id}
                onChange={handleOnChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-400"
                type="text"
                name="cus_id"
                id="cus_id"
                placeholder="กรอกรหัสลูกค้า"
                required
                autoFocus
              />
            </div>

            <div>
              <label htmlFor="cus_name" className="block text-sm font-medium text-gray-500 mb-1">
                ชื่อลูกค้า
              </label>
              <input
                value={form.cus_name || ""}
                readOnly
                className={`w-full border border-gray-200 rounded-lg px-4 py-2.5 bg-gray-100 text-gray-600 cursor-not-allowed focus:outline-none ${
                    form.cus_name === "ไม่พบข้อมูลลูกค้า" ? "text-red-500 bg-red-50 border-red-200" : ""
                }`}
                type="text"
                name="cus_name"
                id="cus_name"
                placeholder="..."
              />
            </div>
            <div>
              <label htmlFor="order_date" className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                <Calendar size={16} className="text-gray-400" />
                วันที่สั่งสินค้า
              </label>
              <input
                value={form.order_date}
                onChange={handleOnChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-700"
                type="date"
                name="order_date"
                id="order_date"
                required
              />
            </div>

            <div className="pt-4 flex items-center gap-3">
              <button 
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <Save size={18} />
                บันทึกและเพิ่มรายการสินค้าต่อ
              </button>
              
              <Link to={"/admin/orders"} className="flex-1">
                <button 
                  type="button"
                  className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-600 hover:bg-gray-50 hover:text-gray-800 font-semibold py-2.5 px-4 rounded-lg transition-colors"
                >
                  <X size={18} />
                  ยกเลิก
                </button>
              </Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default FormHeader;