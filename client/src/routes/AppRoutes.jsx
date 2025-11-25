import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import Layout from "../layouts/Layout";
import Customers from "../pages/admin/Customers";
import HomeMenu from "../pages/admin/HomeMenu";
import Orders from "../pages/admin/Orders";
import ProcessOrders from "../pages/admin/ProcessOrders";
import Products from "../pages/admin/Products";
import Report from "../pages/admin/Report";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import LayoutAdmin from "../layouts/LayoutAdmin";
import LayoutUser from "../layouts/LayoutUser";
import HomeUser from "../pages/user/HomeUser";
import ProtectRouteUser from "./ProtectRouteUser";
import ProtactRouteAdmin from "./ProtactRouteAdmin";
import EditProduct from "../pages/admin/EditProduct";
import AddHeader from "../pages/admin/AddHeader";
import AddDetail from "../pages/admin/AddDetail";
import EditDetail from "../pages/admin/EditDetail";
import UpdateDetail from "../pages/admin/UpdateDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
    path: "/admin",
    element: <ProtactRouteAdmin element={<LayoutAdmin/>}/>,
    children: [
      { index: true, element: <HomeMenu /> },
      { path: "customers", element: <Customers /> },
      { path: "orders", element: <Orders /> },
      { path: "order/:id", element: <EditDetail /> },
      { path: "order/:order_no/:goods_id", element: <UpdateDetail /> },
      { path: "process-orders", element: <ProcessOrders /> },
      { path: "products", element: <Products /> },
      { path: "product/:id", element: <EditProduct /> },
      { path: "header-order", element: <AddHeader /> },
      { path: "header-order/:id", element: <AddDetail /> },
    ],
  },
  {
    path: '/user',
    element: <ProtectRouteUser element={<LayoutUser />} />,
    children: [
      {index:true, element: <HomeUser/>}
    ]
  },
   { path: "/report", element: <ProtactRouteAdmin element={ <Report />}/> },
]);

const AppRoutes = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default AppRoutes;
