import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../css/OrderReport.css";
import useWarehouse from "../../manage_zustand/warehouse";
import { readReport } from "../../api/Report";

const FormReport = () => {
  const token = useWarehouse((state) => state.token);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reportData, setReportData] = useState([]);

  const handleSearch = async () => {
    if (!startDate || !endDate) {
      alert("กรุณาเลือกวันที่");
      return;
    }

    const form = {
      gdoc_date1: startDate,
      gdoc_date2: endDate,
    };

    try {
      const res = await readReport(token, form);

      setReportData(res.data);
      console.log("API Data:", res.data);
    } catch (err) {
      console.log(err);
      alert("เกิดข้อผิดพลาดในการดึงข้อมูล หรือ Token หมดอายุ");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("th-TH");
  };

  const totalAmount = reportData.reduce(
    (acc, item) => acc + Number(item.amount),
    0
  );
  const totalPrice = reportData.reduce(
    (acc, item) => acc + Number(item.tot_prc),
    0
  );

  return (
    <div className="page-container">
      <div className="report-header">
        <h2>รายงานแสดงข้อมูลที่ครบกำหนดส่งสินค้าแล้วยังไม่ได้ส่งสินค้า</h2>
      </div>

      <div className="filter-section">
        <div className="input-group">
          <label>วันที่กำหนดส่งตามแผน :</label>
          <div className="inputs">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />

            <div style={{ marginTop: "5px" }}>
              <span style={{ marginRight: "10px" }}>ถึงวันที่</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="action-btn-group no-print">
          <button className="btn-show" onClick={handleSearch}>
            แสดง
          </button>
        </div>
      </div>

      <table className="report-table">
        <thead>
          <tr>
            <th>ลำดับ</th>
            <th>รายละเอียดลูกค้า</th>
            <th>รายละเอียดสินค้า</th>
            <th>วันที่สั่ง</th>
            <th>เลขที่สั่ง</th>
            <th>วันกำหนดส่ง</th>
            <th>จำนวน</th>
            <th>ราคา/หน่วย</th>
            <th>ราคารวม</th>
          </tr>
        </thead>
        <tbody>
          {reportData.length > 0 ? (
            reportData.map((item, index) => (
              <tr key={index}>
                <td className="text-center">{index + 1}</td>

                <td>
                  {item.order?.customer?.cus_id} :{" "}
                  {item.order?.customer?.cus_name}
                </td>

                <td>
                  {item.product?.goods_id} : {item.product?.goods_name}
                </td>

                <td className="text-center">
                  {formatDate(item.order?.order_date)}
                </td>

                <td className="text-center">{item.order_no}</td>

                <td className="text-center">{formatDate(item.ord_date)}</td>

                <td className="text-right">
                  {Number(item.amount).toLocaleString()}
                </td>
                <td className="text-right">
                  {Number(item.cost_unit).toFixed(2)}
                </td>
                <td className="text-right">
                  {Number(item.tot_prc).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" style={{ textAlign: "center", padding: "20px" }}>
                -- ไม่พบข้อมูล --
              </td>
            </tr>
          )}
        </tbody>

        <tfoot>
          <tr className="footer-row">
            <td colSpan="6" style={{ textAlign: "left" }}>
              รวม
            </td>
            <td className="text-right">{totalAmount.toLocaleString()}</td>
            <td></td>
            <td className="text-right">
              {totalPrice.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </td>
          </tr>
        </tfoot>
      </table>

      <div className="bottom-actions no-print">
        <button onClick={() => window.print()}>พิมพ์</button>
        <Link to={"/admin"}>
          <button>ออก</button>
        </Link>
      </div>
    </div>
  );
};

export default FormReport;
