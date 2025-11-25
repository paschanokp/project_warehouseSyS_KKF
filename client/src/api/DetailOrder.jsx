import axios from "axios";

export const readDetail = async (token, id) => {
  return await axios.get("http://localhost:5001/api/header_order/"+id , {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const createDetail = async (token, form) => {
  return await axios.post("http://localhost:5001/api/detail-order", form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listDetail = async (token, id) => {
  return await axios.get("http://localhost:5001/api/detail-orders/"+id , {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const updateDetail = async (token, id, form) => {
  return await axios.put("http://localhost:5001/api/detail-order/"+id ,form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const deleteDetail = async (token, order_no, goods_id) => {
  return await axios.delete(`http://localhost:5001/api/detail-order/${order_no}/${goods_id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const listComDetail = async (token, order_no, goods_id) => {
  return await axios.get(`http://localhost:5001/api/detail-order/${order_no}/${goods_id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};


