import React from "react";
import { Link } from "react-router-dom";
import { Package, BarChart3, ArrowRight, Box, Truck } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-800 overflow-hidden relative">
      
      {/* --- Navbar (Minimalist) --- */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
            W
          </div>
          <span className="text-xl font-bold text-indigo-900 tracking-tight">
            Warehouse<span className="text-indigo-400">Sys</span>
          </span>
        </div>
        

      </nav>

      {/* --- Hero Section --- */}
      <main className="max-w-7xl mx-auto px-8 pt-10 md:pt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Text Content */}
        <div className="space-y-8 z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-indigo-900 leading-[1.1]">
            Smart <br />
            <span className="text-indigo-500">Inventory</span> <br />
            Control
          </h1>
          
        

          <div className="flex items-center gap-4">
            <Link to="/login">
              <button className="px-8 py-3 rounded-full bg-white border-2 border-indigo-100 text-indigo-600 font-bold shadow-sm hover:bg-indigo-50 hover:border-indigo-200 transition-all transform hover:-translate-y-1">
                Get Started
              </button>
            </Link>
            <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-indigo-600 transition-colors text-sm font-medium">
              View Demo <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Right: Abstract Visuals (เลียนแบบการวางของในรูปตัวอย่าง) */}
        <div className="relative h-[500px] w-full hidden md:block">
          
          {/* พื้นหลังวงกลมจางๆ */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-3xl opacity-50"></div>

          {/* Platform 1: กล่องสินค้า (เหมือนชามใบใหญ่ในรูป) */}
          <div className="absolute top-20 right-10 bg-white p-6 rounded-3xl shadow-xl border border-indigo-50 animate-float-slow">
             <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-4 text-indigo-600">
                <Package size={32} />
             </div>
             <div className="space-y-2">
                <div className="h-2 w-24 bg-gray-200 rounded-full"></div>
                <div className="h-2 w-16 bg-gray-100 rounded-full"></div>
             </div>
             <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-400 rounded-full border-2 border-white"></div>
          </div>

          {/* Platform 2: แท่นวาง (เหมือนแท่นสี่เหลี่ยมในรูป) */}
          <div className="absolute bottom-20 left-20 w-64 h-32 bg-white rounded-2xl shadow-lg border-b-4 border-indigo-100 transform -rotate-6 z-0"></div>

          {/* Item on Platform 2: รถยก (เหมือนผลไม้ในรูป) */}
          <div className="absolute bottom-32 left-28 z-10">
             <div className="bg-white p-4 rounded-2xl shadow-md border border-indigo-50">
                <Truck size={48} className="text-indigo-400" />
             </div>
          </div>

          {/* Floating Card: Statistics (เหมือนชามใบเล็ก) */}
          <div className="absolute top-1/2 left-0 bg-white p-5 rounded-2xl shadow-2xl border border-indigo-50 transform -translate-y-1/2 animate-float-fast">
             <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                   <BarChart3 size={20} />
                </div>
                <div>
                   <p className="text-xs text-gray-400">Total Sales</p>
                   <p className="font-bold text-gray-800">$12,450</p>
                </div>
             </div>
             <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-green-500 rounded-full"></div>
             </div>
          </div>

        </div>
      </main>

      {/* Decorative Curve (มุมล่างซ้ายเหมือนรูปตัวอย่าง) */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-50 rounded-full blur-2xl opacity-60"></div>

      {/* Custom Animations (ต้องใส่ใน tailwind.config.js หรือเขียน inline style แบบนี้ถ้าไม่ได้ config ไว้) */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(-50%) translateY(0px); }
          50% { transform: translateY(-50%) translateY(-10px); }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;