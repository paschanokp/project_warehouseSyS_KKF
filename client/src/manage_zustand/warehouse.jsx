import axios from "axios";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { listProduct } from "../api/Product";

const wareHouse = (set) => ({
  user: null,
  token: null,
  products: [],
  actionLogin: async (form) => {
    const res = await axios.post("http://localhost:5001/api/login", form);
    set({
      user: res.data.payload,
      token: res.data.token,
    });
    return res;
  },
  getProduct: async (token, count) => {
    try {
      const res = await listProduct(token, count);
      set({ products: res.data });
    } catch (err) {
      console.log(err);
    }
  },
});
const usePersist = {
  name: "warehouse",
  storage: createJSONStorage(() => localStorage),
};

const useWarehouse = create(persist(wareHouse, usePersist));

export default useWarehouse;
