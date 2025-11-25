import React from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";

const ProductItems = (props) => {
  const { products, handleDelete, formatPrice } = props;
  return (
    <div>
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-5 text-sm font-semibold text-gray-500 uppercase tracking-wider">
              รหัสสินค้า
            </th>
            <th className="p-5 text-sm font-semibold text-gray-500 uppercase tracking-wider">
              รายละเอียด
            </th>
            <th className="p-5 text-sm font-semibold text-gray-500 uppercase tracking-wider">
              ราคาต่อหน่วย
            </th>

            <th className="p-5 text-sm font-semibold text-gray-500 uppercase tracking-wider text-right">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {products && products.length > 0 ? (
            products.map((item, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 transition-colors duration-150"
              >
                <td className="p-5">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-900 text-base">
                      {item.goods_id}
                    </span>
                  </div>
                </td>

                <td className="p-5">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-900 text-base">
                      {item.goods_name}
                    </span>
                  </div>
                </td>

                <td className="p-5 text-gray-700 font-medium">
                  {formatPrice(item.cost_unit)}
                </td>

                <td className="p-5 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Link to={"/admin/product/" + item.goods_id}>
                      <button className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors shadow-sm">
                        <Pencil size={14} />
                        แก้ไข
                      </button>
                    </Link>

                    <button
                      onClick={() => handleDelete(item.goods_id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="p-8 text-center text-gray-400">
                ไม่พบข้อมูลสินค้า
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductItems;
