import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useWarehouse from "../../manage_zustand/warehouse";
import { createDetail, listDetail, readDetail } from "../../api/DetailOrder";
import { readProduct } from "../../api/Product";
import { toast } from "react-toastify";
import HeaderOrder from "../HeaderOrder";
import DetailOrder from "./DetailOrder";
import DisplayAddDetail from "./DisplayAddDetail";

const FormDetail = () => {
  const { id } = useParams();

  const token = useWarehouse((state) => state.token);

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

  const [detailsList, setDetailsList] = useState([]);

  // โหลดข้อมูลมาแสดงหรือโหลดมาเมื่อ id มีการเปลี่ยน
  useEffect(() => {
    loadData(token, id);
    fetchDetails(token, id);
  }, [token, id]);

  const loadData = async (token, id) => {
    try {
      const res = await readDetail(token, id);
      const data = res.data;

      console.log("Data form API:", data);

      setForm({
        order_no: data.order_no,
        cus_id: data.cus_id,
        // เข้าถึงข้อมูล customer อีกที
        cus_name: data.customer?.cus_name || "ไม่ระบุ",

        // แปลงวันที่จาก ISO String เป็น Date Format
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

  // คำนวณราคารวมโชว์หน้า front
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

  // บันทึกข้อมูล
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // เตรียมข้อมูลส่ง API
      const payload = {
        // เอามาจาก useParams
        order_no: Number(id),
        goods_id: detailForm.goods_id,
        amount: Number(detailForm.amount),
        // แปลงวันที่
        ord_date: new Date(detailForm.ord_date),
        // ถ้า fin_date ว่าง ให้ส่ง null ถ้ามีให้ส่ง Date Object
        fin_date: detailForm.fin_date ? new Date(detailForm.fin_date) : null,
      };

      const res = await createDetail(token, payload);

      console.log("บันทึกสำเร็จ:", res.data);
      toast.success("เพิ่มรายการสินค้าสำเร็จ");
      fetchDetails(token, id);
      // ล้างฟอร์ม
      setDetailForm({
        goods_id: "",
        goods_name: "",
        cost_unit: "",
        amount: "",
        tot_prc: 0,
        ord_date: "",
        fin_date: "",
      });
    } catch (err) {
      console.log(err);
      const errMsg = err.response?.data?.message || "บันทึกข้อมูลล้มเหลว";
      toast.error(errMsg);
    }
  };
  return (
    <div className="container mx-auto p-4 bg-white shadow-md">
      <p className="text-sm text-gray-900 mt-0.5">
        เพิ่มข้อมูล Detail
      </p>
      <HeaderOrder form={form} loadData={loadData} />
      <hr className="my-4 text-gray-400" />
      <DetailOrder
        handleSubmit={handleSubmit}
        detailForm={detailForm}
        handleDetailChange={handleDetailChange}
      />
      <hr className="my-4 text-gray-400" />
      <DisplayAddDetail detailsList={detailsList} />
      <br />
      <Link to={"/admin/orders"}>
        <button className="bg-blue-500 text-white p-2 rounded-md shadow-md hover:scale-105 hover:translate-y-1 hover:duration-200">
          กลับหน้าหลัก
        </button>
      </Link>
    </div>
  );
};

export default FormDetail;
