import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SquarePen, Trash2, ShoppingCart, Plus, LogOut } from "lucide-react";
import useWarehouse from "../../manage_zustand/warehouse";
import { deleteHeader, listProductSummary } from "../../api/HeaderDetail";
import { toast } from "react-toastify";

const DisplayOrders = () => {
  const token = useWarehouse((state) => state.token);
  const [summary, setSummary] = useState([]);

  const loadData = async (token) => {
    try {
      const res = await listProductSummary(token);
      setSummary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData(token);
  }, [token]);

  const handleDelete = async (id) => {
    if (window.confirm("ต้องการลบรายการสั่งซื้อนี้ใช่หรือไม่?")) {
      try {
        const res = await deleteHeader(token, id);
        console.log(res);
        toast.success("ลบรายการเรียบร้อยแล้ว");
        loadData(token);
      } catch (err) {
        console.log(err);
        toast.error("เกิดข้อผิดพลาดในการลบ");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <ShoppingCart size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                รายการสั่งซื้อสินค้า
              </h1>
              <p className="text-sm text-gray-400">
                จัดการข้อมูลการสั่งซื้อทั้งหมด ({summary.length} รายการ)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link to={"/admin/header-order"}>
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-md transition-all transform hover:-translate-y-0.5 font-medium">
                <Plus size={20} />
                เพิ่มข้อมูลการสั่งซื้อสินค้า
              </button>
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-5 text-m font-semibold text-gray-500 uppercase tracking-wider">
                  รหัสลูกค้า
                </th>
                <th className="p-5 text-m font-semibold text-gray-500 uppercase tracking-wider">
                  ชื่อลูกค้า
                </th>
                <th className="p-5 text-m font-semibold text-gray-500 uppercase tracking-wider text-center w-16">
                  ลำดับ
                </th>
                <th className="p-5 text-m font-semibold text-gray-500 uppercase tracking-wider text-center">
                  จำนวนรายการที่สั่ง
                </th>
                <th className="p-5 text-m font-semibold text-gray-500 uppercase tracking-wider text-right">
                  จำนวนที่สั่ง
                </th>
                <th className="p-5 text-m font-semibold text-gray-500 uppercase tracking-wider text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {summary.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 transition-colors duration-150"
                >
                  <td className="p-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800 text-base">
                        {item.cus_id}
                      </span>
                    </div>
                  </td>

                  <td className="p-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-600 font-medium">
                        {item.cus_name}
                      </span>
                    </div>
                  </td>

                  <td className="p-5 text-center">
                    <span className="bg-gray-100 text-gray-600 py-1 px-3 rounded-full text-xs font-bold">
                      #{item.order_no}
                    </span>
                  </td>

                  <td className="p-5 text-center text-gray-600 font-medium">
                    {item.cnt} รายการ
                  </td>

                  <td className="p-5 text-right font-bold text-indigo-600">
                    {Number(item.amount).toLocaleString()}
                  </td>

                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={"/admin/order/" + item.order_no}
                        className="p-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                        title="แก้ไข"
                      >
                        <SquarePen size={18} />
                      </Link>

                      <button
                        onClick={() => handleDelete(item.order_no)}
                        className="p-2 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        title="ลบ"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {summary.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400">
                    ไม่พบรายการสั่งซื้อ
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <Link to={"/admin"}>
            <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              <LogOut size={16} />
              กลับหน้าหลัก
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DisplayOrders;
