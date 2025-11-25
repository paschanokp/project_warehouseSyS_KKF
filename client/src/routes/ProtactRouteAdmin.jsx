import React, { useEffect, useState } from "react";
import useWarehouse from "../manage_zustand/warehouse";
import { currentAdmin } from "../api/auth";
import LoadingToRedirect from "./LoadingToRedirect";

const ProtactRouteAdmin = ({ element }) => {
  const [ok, setOk] = useState(false);
  const user = useWarehouse((state) => state.user);
  const token = useWarehouse((state) => state.token);

  useEffect(() => {
    if (user && token) {
      currentAdmin(token)
        .then((res) => setOk(true))
        .catch((err) => setOk(false));
    }
  }, []);
  return ok ? element : <LoadingToRedirect />;
};

export default ProtactRouteAdmin;
