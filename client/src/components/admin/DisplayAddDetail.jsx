import React from "react";

const DisplayAddDetail = ({ detailsList }) => {
  const list = detailsList || [];

  // ฟังก์ชันจัดรูปแบบเงิน
  const formatPrice = (price) => {
    return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(price);
  };

  // ฟังก์ชันจัดรูปแบบวันที่
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString('th-TH');
  };

  return (
    <div className="w-full overflow-hidden rounded-lg border border-gray-200 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center w-16">รหัสสินค้า</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">รายละเอียด</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">วันกำหนดส่ง</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">วันที่ส่งสินค้าจริง</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">จำนวนที่สั่ง</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">ราคาต่อหน่วย</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">ราคารวม</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-100">
            {list.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-400">
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-sm">ยังไม่มีรายการสินค้าในใบสั่งซื้อนี้</span>
                  </div>
                </td>
              </tr>
            ) : (
              list.map((item, index) => {
                const total = Number(item.tot_prc);
                const price = Number(item.cost_unit);

                return (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-150">
                    
                    <td className="p-4 text-center font-bold text-gray-800 text-sm">
                      {item.goods_id}
                    </td>

                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className=" text-gray-400 font-medium text-sm ">
                            {item.product?.goods_name || "-"}
                        </span>
                    
                      </div>
                    </td>

                    <td className="p-4 text-center text-gray-600 text-sm">
                      {formatDate(item.ord_date)}
                    </td>

                    <td className="p-4 text-center text-sm">
                       {item.fin_date ? (
                          <span className="text-green-600 font-medium">{formatDate(item.fin_date)}</span>
                       ) : (
                          <span className="text-gray-400">-</span>
                       )}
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
                  </tr>
                );
              })
            )}
          </tbody>
          
          {list.length > 0 && (
            <tfoot className="bg-gray-50 border-t border-gray-200">
                <tr>
                    <td colSpan="6" className="p-4 text-right font-bold text-gray-700">ราคารวมทั้งหมด :</td>
                    <td className="p-4 text-right font-bold text-indigo-700 text-base">
                        {formatPrice(list.reduce((acc, item) => acc + Number(item.tot_prc), 0))}
                    </td>
                </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};

export default DisplayAddDetail;