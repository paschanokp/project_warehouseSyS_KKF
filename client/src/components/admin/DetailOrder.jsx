import React from "react";
import { Package, FileText, Calendar, CheckCircle, Hash, DollarSign, Calculator, Plus } from "lucide-react";

const DetailOrder = (props) => {
  const { handleSubmit, detailForm, handleDetailChange } = props;

  // --- Styles ---
  const labelClass = "block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2";
  
  const inputClass = 
    "w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all";
  
  const readOnlyClass = 
    "w-full border border-gray-200 rounded-lg px-4 py-2 bg-gray-100 text-gray-500 cursor-not-allowed focus:outline-none";

  return (
    <div className="w-full">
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
              placeholder="กรอกรหัสสินค้า..."
              required
              autoFocus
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
              className={`${readOnlyClass} ${detailForm.goods_name === "ไม่พบสินค้า" ? "text-red-500 bg-red-50 border-red-200" : ""}`}
              type="text"
              name="goods_name"
              id="goods_name"
              placeholder="..."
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
              max="9999999.9"
              step="any"
              placeholder="0"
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
              placeholder="0.00"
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
              placeholder="0.00"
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
              วันที่ส่งสินค้าจริง (ถ้ามี)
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

          <div className="flex items-end justify-end md:col-start-3">
            <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
              <Plus size={20} />
              เพิ่มรายการ
            </button>
          </div>

        </div>
      </form>
    </div>
  );
};

export default DetailOrder;