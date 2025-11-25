import axios from "axios";

export const readCustomer = async (token, id) => {
  return await axios.get("http://localhost:5001/api/customer/"+id , {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};