import React, { useEffect, useState } from "react";
import HeaderOrder from "../HeaderOrder";
import { readDetail, listComDetail, updateDetail } from "../../api/DetailOrder";
import { readProduct } from "../../api/Product";
import useWarehouse from "../../manage_zustand/warehouse";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  SquarePen,
  ArrowLeft,
  FileText,
  Save,
  Package,
  Hash,
  DollarSign,
  Calculator,
  Calendar,
  CheckCircle,
  X,
} from "lucide-react";

const dateFormat = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toISOString().split("T")[0];
};

const FormUpdateDetail = () => {
  const params = useParams();
  const { order_no, goods_id } = params;
  const token = useWarehouse((state) => state.token);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    cus_id: "",
    cus_name: "",
    order_date: "",
    order_no: "",
  });

  const [detailForm, setDetailForm] = useState({
    goods_id: "",
    goods_name: "",
    cost_unit: "",
    amount: "",
    tot_prc: 0,
    ord_date: "",
    fin_date: "",
  });

  useEffect(() => {
    if (order_no || params.id) {
      loadData(token, order_no || params.id);
    }
  }, [token, order_no, params.id]);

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

  useEffect(() => {
    if (order_no && goods_id) {
      loadDetailData(token, order_no, goods_id);
    }
  }, [token, order_no, goods_id]);

  const loadDetailData = async (token, orderId, goodsId) => {
    try {
      const res = await listComDetail(token, orderId, goodsId);
      if (res.data.details && res.data.details.length > 0) {
        const item = res.data.details[0];
        setDetailForm({
          goods_id: item.goods_id,
          goods_name: "", // รอ fetch ชื่อสินค้า
          cost_unit: item.cost_unit,
          amount: item.amount,
          tot_prc: item.tot_prc,
          ord_date: dateFormat(item.ord_date),
          fin_date: dateFormat(item.fin_date),
        });
      }
    } catch (err) {
      console.log("Error loading detail:", err);
      toast.error("ไม่สามารถดึงข้อมูลรายการสินค้าได้");
    }
  };

  useEffect(() => {
    if (!detailForm.goods_id) {
      setDetailForm((prev) => ({
        ...prev,
        goods_name: "",
        cost_unit: "",
        tot_prc: 0,
      }));
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      try {
        const res = await readProduct(token, detailForm.goods_id);
        setDetailForm((prev) => ({
          ...prev,
          goods_name: res.data.goods_name,
          cost_unit: res.data.cost_unit,
        }));
      } catch (err) {
        setDetailForm((prev) => ({
          ...prev,
          goods_name: "ไม่พบสินค้า",
          cost_unit: "",
          tot_prc: 0,
        }));
      }
    }, 800);
    return () => clearTimeout(delayDebounceFn);
  }, [detailForm.goods_id, token]);

  useEffect(() => {
    const amount = parseFloat(detailForm.amount) || 0;
    const cost = parseFloat(detailForm.cost_unit) || 0;
    setDetailForm((prev) => ({ ...prev, tot_prc: amount * cost }));
  }, [detailForm.amount, detailForm.cost_unit]);

  const handleDetailChange = (e) => {
    setDetailForm({
      ...detailForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        goods_id: detailForm.goods_id,
        amount: Number(detailForm.amount),
        ord_date: new Date(detailForm.ord_date),
        fin_date: detailForm.fin_date ? new Date(detailForm.fin_date) : null,
      };

      const id = `${order_no}/${goods_id}`;
      await updateDetail(token, id, payload);
      toast.success("บันทึกการแก้ไขสำเร็จ");
      navigate(`/admin/order/${order_no}`);
    } catch (err) {
      console.log(err);
      const errMsg = err.response?.data?.message || "บันทึกข้อมูลล้มเหลว";
      toast.error(errMsg);
    }
  };

  // --- Styles ---
  const labelClass =
    "block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2";
  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all";
  const readOnlyClass =
    "w-full border border-gray-200 rounded-lg px-4 py-2 bg-gray-100 text-gray-500 cursor-not-allowed focus:outline-none";

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-m font-bold text-indigo-900 flex items-center gap-2">
            <SquarePen className="text-indigo-600" />
            สถานะ แก้ไขรายการส่วน Detail การรับคำสั่งซื้อสินค้า
          </h1>
          <button
            onClick={() => navigate(`/admin/order/${order_no}`)}
            className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            ย้อนกลับ
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex items-center gap-2">
            <FileText className="text-indigo-600" size={20} />
            <h2 className="font-bold text-indigo-900">เพิ่มข้อมูล Detail</h2>
          </div>
          <div className="p-6">
            <HeaderOrder form={form} loadData={loadData} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         

          <div className="p-8">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="goods_id" className={labelClass}>
                    <Package size={16} className="text-indigo-500" />
                    รหัสสินค้า 
                  </label>
                  <input
                    value={detailForm.goods_id}
                    onChange={handleDetailChange}
                    className={inputClass}
                    type="text"
                    name="goods_id"
                    id="goods_id"
                    minLength={10}
                    maxLength={10}
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="goods_name" className={labelClass}>
                    <FileText size={16} className="text-gray-400" />
                    ชื่อสินค้า
                  </label>
                  <input
                    value={detailForm.goods_name || ""}
                    readOnly
                    className={readOnlyClass}
                    type="text"
                    name="goods_name"
                    id="goods_name"
                  />
                </div>

                <div>
                  <label htmlFor="amount" className={labelClass}>
                    <Hash size={16} className="text-gray-500" />
                    จำนวนที่สั่ง
                  </label>
                  <input
                    value={detailForm.amount}
                    onChange={handleDetailChange}
                    className={inputClass}
                    type="number"
                    name="amount"
                    id="amount"
                    min="1"
                    max="9999999.99"
                    step="any"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cost_unit" className={labelClass}>
                    <DollarSign size={16} className="text-gray-400" />
                    ราคา/หน่วย
                  </label>
                  <input
                    value={detailForm.cost_unit || ""}
                    readOnly
                    className={readOnlyClass}
                    type="number"
                    name="cost_unit"
                    id="cost_unit"
                  />
                </div>
                <div>
                  <label htmlFor="tot_prc" className={labelClass}>
                    <Calculator size={16} className="text-gray-400" />
                    ราคารวม
                  </label>
                  <input
                    value={detailForm.tot_prc || ""}
                    readOnly
                    className={`${readOnlyClass} font-bold text-indigo-700`}
                    type="number"
                    name="tot_prc"
                    id="tot_prc"
                  />
                </div>

                <div>
                  <label htmlFor="ord_date" className={labelClass}>
                    <Calendar size={16} className="text-indigo-500" />
                    วันกำหนดส่ง
                  </label>
                  <input
                    value={detailForm.ord_date}
                    onChange={handleDetailChange}
                    className={inputClass}
                    type="date"
                    name="ord_date"
                    id="ord_date"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="fin_date" className={labelClass}>
                    <CheckCircle size={16} className="text-gray-500" />
                    วันที่ส่งสินค้าจริง
                  </label>
                  <input
                    value={detailForm.fin_date}
                    onChange={handleDetailChange}
                    className={inputClass}
                    type="date"
                    name="fin_date"
                    id="fin_date"
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center justify-end gap-3 border-t border-gray-100 pt-6">
                <button
                  type="button"
                  onClick={() => navigate(`/admin/order/${order_no}`)}
                  className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2.5 px-6 rounded-lg transition-colors"
                >
                  <X size={20} />
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  <Save size={20} />
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormUpdateDetail;
