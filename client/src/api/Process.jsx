import axios from "axios";

export const createMaster = async (token, form) => {
  return await axios.post("http://localhost:5001/api/master", form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};