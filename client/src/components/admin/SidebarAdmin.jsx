import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Database,
  Package,
  Users,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  ShoppingCart,
  Cpu,
  FileBarChart,
  CalendarClock,
  LogOut,
} from "lucide-react";

const SidebarAdmin = () => {
  const navigate = useNavigate();

  // State สำหรับจัดการการเปิด-ปิดเมนู
  const [openMenus, setOpenMenus] = useState({
    reference: true,
    daily: false,
    report: false,
  });

  const toggleMenu = (menuName) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuName]: !prev[menuName],
    }));
  };

  const handleLogout = () => {
    if (window.confirm("คุณต้องการออกจากระบบหรือไม่?")) {
      localStorage.clear();
      navigate("/login");
    }
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "bg-indigo-600 text-white flex items-center px-4 py-3 mx-2 rounded-xl shadow-md transition-all duration-200"
      : "text-gray-500 flex items-center px-4 py-3 mx-2 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all duration-200";

  const subNavLinkClass = ({ isActive }) =>
    isActive
      ? "text-indigo-600 bg-indigo-50 font-medium flex items-center px-4 py-2 mx-2 rounded-lg transition-colors"
      : "text-gray-400 flex items-center px-4 py-2 mx-2 hover:text-indigo-600 hover:bg-gray-50 rounded-lg transition-colors";

  const menuButtonClass = (isOpen) =>
    `w-full flex items-center justify-between px-4 py-3 mx-2 rounded-xl transition-colors focus:outline-none ${
      isOpen
        ? "text-indigo-700 bg-indigo-50 font-semibold"
        : "text-gray-500 hover:bg-gray-50 hover:text-indigo-600"
    }`;

  return (
    <div className="bg-white w-64 h-screen flex flex-col font-sans border-r border-gray-100 shadow-sm">
      
      <div className="h-20 flex items-center px-8 ">
        <div className="flex items-center gap-2 text-indigo-700">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
            <span className="text-xl font-bold tracking-tight">Admin Panel</span>
        </div>
      </div>

      <nav 
        className="flex-1 overflow-y-auto py-4 space-y-2 [&::-webkit-scrollbar]:hidden" 
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        
        <div className="mb-2">
           <NavLink to={"/admin"} end className={navLinkClass}>
            <LayoutDashboard className="mr-3 h-5 w-5" />
            <span className="font-medium">หน้าหลัก</span>
           </NavLink>
        </div>

        <div className="px-6 mt-6 mb-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Management Tools</p>
        </div>

        <div>
          <button onClick={() => toggleMenu("reference")} className={menuButtonClass(openMenus.reference)}>
            <div className="flex items-center">
              <Database className="mr-3 h-5 w-5" />
              <span className="font-medium">ฐานข้อมูลอ้างอิง</span>
            </div>
            {openMenus.reference ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>

          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenus.reference ? 'max-h-40 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
            <div className="pl-6 space-y-1 border-l-2 border-indigo-100 ml-6 my-1">
              <NavLink to={"customers"} className={subNavLinkClass}>
                <Users className="mr-2 h-4 w-4" /> บันทึก/แก้ไข ข้อมูลลูกค้า
              </NavLink>
              <NavLink to={"products"} className={subNavLinkClass}>
                <Package className="mr-2 h-4 w-4" /> บันทึก/แก้ไข ข้อมูลสินค้า
              </NavLink>
            </div>
          </div>
        </div>

        <div>
          <button onClick={() => toggleMenu("daily")} className={menuButtonClass(openMenus.daily)}>
            <div className="flex items-center">
              <ClipboardList className="mr-3 h-5 w-5" />
              <span className="font-medium">การทำงานประจำวัน</span>
            </div>
            {openMenus.daily ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>

          {openMenus.daily && (
             <div className="pl-6 space-y-1 border-l-2 border-indigo-100 ml-6 mt-1">
              <NavLink to={"orders"} className={subNavLinkClass}>
                <ShoppingCart className="mr-2 h-4 w-4" /> บันทึก/แก้ไข การสั่งซื้อสินค้า
              </NavLink>
              <NavLink to={"process-orders"} className={subNavLinkClass}>
                <Cpu className="mr-2 h-4 w-4" /> การประมวลผลข้อมูลการสั่งซื้อสินค้า
              </NavLink>
            </div>
          )}
        </div>

        <div className="px-6 mt-6 mb-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Analytics</p>
        </div>

        <div>
          <button onClick={() => toggleMenu("report")} className={menuButtonClass(openMenus.report)}>
            <div className="flex items-center">
              <FileBarChart className="mr-3 h-5 w-5" />
              <span className="font-medium">รายงาน</span>
            </div>
            {openMenus.report ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>

          {openMenus.report && (
             <div className="pl-6 space-y-1 border-l-2 border-indigo-100 ml-6 mt-1">
              <NavLink to={"/report"} className={subNavLinkClass}>
                <CalendarClock className="mr-2 h-4 w-4" /> รายงานกำหนดส่งสินค้า
              </NavLink>
            </div>
          )}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-100 ">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-red-600 hover:bg-red-50 py-3 rounded-xl transition-all duration-200 group"
        >
          <LogOut className="h-5 w-5 group-hover:rotate-180 transition-transform duration-300" />
          <span className="font-medium">Log out</span>
        </button>
      </div>
    </div>
  );
};

export default SidebarAdmin;