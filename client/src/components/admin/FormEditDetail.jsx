import React, { useEffect, useState } from "react";
import HeaderOrder from "../HeaderOrder";
import { Link, useParams } from "react-router-dom";
import useWarehouse from "../../manage_zustand/warehouse";
import { deleteDetail, listDetail, readDetail } from "../../api/DetailOrder";
import {
  SquarePen,
  Trash2,
  ArrowLeft,
  FileText,
  ShoppingCart,
  AlertCircle,
} from "lucide-react";
import { toast } from "react-toastify";

const FormEditDetail = () => {
  const { id } = useParams();
  const token = useWarehouse((state) => state.token);

  const [form, setForm] = useState({
    cus_id: "",
    cus_name: "",
    order_date: "",
    order_no: "",
  });

  const [detailsList, setDetailsList] = useState([]);

  useEffect(() => {
    loadData(token, id);
    fetchDetails(token, id);
  }, [token, id]);

  const loadData = async (token, id) => {
    try {
      const res = await readDetail(token, id);
      const data = res.data;
      setForm({
        order_no: data.order_no,
        cus_id: data.cus_id,
        cus_name: data.customer?.cus_name || "ไม่ระบุ",
        order_date: new Date(data.order_date).toLocaleString(),
      });
    } catch (err) {
      console.log(err);
    }
  };

  const fetchDetails = async (token, id) => {
    try {
      const res = await listDetail(token, id);
      setDetailsList(res.data);
    } catch (err) {
      console.log("Error loading details:", err);
    }
  };

  const handleDelete = async (order_no, goods_id) => {
    if (window.confirm("คุณต้องการลบรายการสินค้านี้ใช่หรือไม่?")) {
      try {
        await deleteDetail(token, order_no, goods_id);
        toast.success("ลบรายการสำเร็จ");
        fetchDetails(token, order_no);
      } catch (err) {
        console.log(err);
        toast.error("ลบไม่สำเร็จ");
      }
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("th-TH", { minimumFractionDigits: 2 }).format(
      price
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-m font-bold text-indigo-900 flex items-center gap-2">
            <SquarePen className="text-indigo-600" />
            สถานะ แก้ไขส่วน Detail การรับคำสั่งซื้อสินค้า
          </h1>
          <Link to="/admin/orders">
            <button className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-medium">
              <ArrowLeft size={20} />
              กลับหน้าหลัก
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex items-center gap-2">
            <FileText className="text-indigo-600" size={20} />
            <h2 className="font-bold text-indigo-900">แก้ไขข้อมูล Detail</h2>
          </div>
          <div className="p-6">
            <HeaderOrder form={form} loadData={loadData} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingCart className="text-indigo-600" size={20} />
              <h2 className="font-bold text-gray-800">
                รายการสินค้าในคำสั่งซื้อ ({detailsList.length})
              </h2>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center w-16">
                    รหัสสินค้า
                  </th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    รายละเอียด
                  </th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">
                    วันกำหนดส่ง
                  </th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                    วันที่ส่งสินค้าจริง
                  </th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                    จำนวนที่สั่ง
                  </th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                    ราคาต่อหน่วย
                  </th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                    ราคารวม
                  </th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {detailsList.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-12 text-center text-gray-400">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <AlertCircle size={32} className="text-gray-300" />
                        <span>ยังไม่มีรายการสินค้า</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  detailsList.map((item, index) => {
                    const total = Number(item.tot_prc);
                    const price = Number(item.cost_unit);

                    return (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-colors duration-150"
                      >
                        <td className="font-bold p-4 text-center text-gray-800 font-medium text-sm">
                          {item.goods_id}
                        </td>

                        <td className="p-4">
                          <div className="flex flex-col">
                            <span className=" text-gray-400 text-sm">
                              {item.product?.goods_name || "-"}
                            </span>
                          </div>
                        </td>

                        <td className="p-4 text-center text-sm">
                          <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-500">
                              {" "}
                              {new Date(item.ord_date).toLocaleDateString()}
                            </span>
                          </div>
                        </td>

                        <td className="p-4 text-center text-sm">
                          <div className="flex flex-col gap-1">
                            {item.fin_date ? (
                              <span className="text-xs text-green-600">
                                {" "}
                                {new Date(item.fin_date).toLocaleDateString(
                                  "th-TH"
                                )}
                              </span>
                            ) : (
                              // ถ้า fin_date เป็น null หรือว่าง ให้แสดงขีด
                              <span className="text-xs text-gray-300">
                                null
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="p-4 text-right font-medium text-gray-700 text-sm">
                          {Number(item.amount).toLocaleString()}
                        </td>

                        <td className="p-4 text-right text-gray-500 text-sm">
                          {formatPrice(price)}
                        </td>

                        <td className="p-4 text-right font-bold text-indigo-600 text-sm">
                          {formatPrice(total)}
                        </td>

                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/admin/order/${item.order_no}/${item.goods_id}`}
                              className="p-2 text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                              title="แก้ไขรายการนี้"
                            >
                              <SquarePen size={18} />
                            </Link>

                            <button
                              onClick={() =>
                                handleDelete(item.order_no, item.goods_id)
                              }
                              className="p-2 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                              title="ลบรายการนี้"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          <Link to={"/admin/orders"}>
            <button className="bg-blue-500 text-white p-2 rounded-md shadow-md hover:scale-105 hover:translate-y-1 hover:duration-200">
              กลับหน้าหลัก
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FormEditDetail;
