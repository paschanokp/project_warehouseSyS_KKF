import axios from "axios";

export const createProduct = async (token, form) => {
  return await axios.post("http://localhost:5001/api/product", form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listProduct = async (token, count = 20) => {
  return await axios.get("http://localhost:5001/api/products/" + count, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const readProduct = async (token, id) => {
  return await axios.get("http://localhost:5001/api/product/"+id , {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const updateProduct = async (token, id, form) => {
  return await axios.put("http://localhost:5001/api/product/"+id ,form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const deleteProduct = async (token, id) => {
  return await axios.delete("http://localhost:5001/api/product/"+id, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
