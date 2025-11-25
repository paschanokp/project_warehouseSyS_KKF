import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createMaster } from "../../api/Process";
import { toast } from "react-toastify";
import useWarehouse from "../../manage_zustand/warehouse";

const FormProcess = () => {
  const token = useWarehouse((state) => state.token);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleProcess = async () => {
    if (!startDate || !endDate) {
      alert("กรุณาระบุวันที่ให้ครบถ้วน");
      return;
    }

    const form = {
      gdoc_date1: startDate,
      gdoc_date2: endDate,
    };

    setLoading(true);
    try {
      const res = await createMaster(token, form);

      console.log(res.data);
      toast.success(`ประมวลผลข้อมูลสำเร็จ`);

      setStartDate("");
      setEndDate("");
    } catch (err) {
      console.error(err);
      const errorMsg =
        err.response?.data?.msg ||
        err.message ||
        "เกิดข้อผิดพลาดในการเชื่อมต่อ";
      alert("Error: " + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#D65A18] text-white text-xl font-bold p-3 border-b-2 border-gray-400 shadow-sm">
        การประมวลผลข้อมูลสั่งซื้อสินค้า
      </div>

      <div className="flex justify-center mt-10">
        <div className="flex flex-row items-start gap-4">
          <div className="border border-black w-[500px]">
            <div className="p-10 flex flex-col gap-4 items-center justify-center">
              <div className="flex items-center">
                <label className="w-40 text-right mr-3 text-black">
                  ระหว่างวันที่ส่งสินค้า :
                </label>
                <input
                  className="border border-black px-2 py-1 w-40 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  type="date"
                  name="gdoc_date1"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div className="flex items-center">
                <label className="w-40 text-right mr-3 text-black">
                  ถึงวันที่ :
                </label>
                <input
                  className="border border-black px-2 py-1 w-40 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  type="date"
                  name="gdoc_date2"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-black text-center">
              <button
                onClick={handleProcess}
                disabled={loading}
                className={`py-2 border-r border-black transition-colors ${
                  loading
                    ? "bg-gray-200 cursor-not-allowed"
                    : "hover:bg-gray-100 active:bg-gray-200"
                }`}
              >
                {loading ? "กำลังประมวลผล..." : "ตกลง"}
              </button>

              <Link to={"/admin"} className="block w-full">
                <button className="w-full py-2 hover:bg-gray-100 active:bg-gray-200 transition-colors">
                  ยกเลิก
                </button>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-8 text-sm text-gray-800"></div>
        </div>
      </div>
    </div>
  );
};

export default FormProcess;
