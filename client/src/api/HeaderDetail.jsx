import axios from "axios";


export const createHeader = async (token, form) => {
  return await axios.post("http://localhost:5001/api/header-order", form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listProductSummary = async (token) => {
  return await axios.get("http://localhost:5001/api/detail-order", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteHeader = async (token, id) => {
  return await axios.delete("http://localhost:5001/api/header_order/"+id, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};



