import axios from "axios";

export const readReport = async (token, form) => {
  return await axios.post("http://localhost:5001/api/report", form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};