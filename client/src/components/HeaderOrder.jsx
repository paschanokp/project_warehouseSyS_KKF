import React from "react";
import { User, Calendar, Hash, FileText } from "lucide-react"; 

const HeaderOrder = (props) => {
  const { form } = props;

  const readOnlyInputClass =
    "w-full border border-gray-200 rounded-lg px-4 py-2 bg-gray-100 text-gray-600 cursor-not-allowed focus:outline-none font-medium";
  
  const labelClass = "block text-sm font-medium text-gray-500 mb-1 flex items-center gap-2";

  return (
    <div className="w-full">
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="order_no" className={labelClass}>
            <Hash size={16} className="text-indigo-500" />
            เลขที่ใบสั่งซื้อ (Order No)
          </label>
          <input
            value={form.order_no || "-"}
            readOnly
            className={`${readOnlyInputClass} text-indigo-700 font-bold`}
            type="text"
            name="order_no"
            id="order_no"
          />
        </div>

        <div>
          <label htmlFor="order_date" className={labelClass}>
            <Calendar size={16} className="text-gray-400" />
            วันที่สั่งสินค้า
          </label>
          <input
            value={form.order_date || "-"}
            readOnly
            className={readOnlyInputClass}
            type="text"
            name="order_date"
            id="order_date"
          />
        </div>
        <div>
          <label htmlFor="cus_id" className={labelClass}>
            <User size={16} className="text-gray-400" />
            รหัสลูกค้า
          </label>
          <input
            value={form.cus_id || "-"}
            className={readOnlyInputClass}
            type="text"
            name="cus_id"
            id="cus_id"
            readOnly
          />
        </div>

        <div>
          <label htmlFor="cus_name" className={labelClass}>
            <FileText size={16} className="text-gray-400" />
            ชื่อลูกค้า
          </label>
          <input
            value={form.cus_name || "ไม่ระบุ"}
            readOnly
            className={readOnlyInputClass}
            type="text"
            name="cus_name"
            id="cus_name"
          />
        </div>

      </form>
    </div>
  );
};

export default HeaderOrder;