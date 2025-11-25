import React from "react";
import { Link } from "react-router-dom";

const MainNav = () => {
  return (

    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          

          <div className="flex items-center gap-4">
            <Link to={"/"} className="text-2xl font-extrabold text-indigo-600 hover:text-indigo-500 transition-colors">
              WarehouseSyS
            </Link>
          </div>


          <div className="flex items-center gap-6">
            
          
            <Link 
              to={"register"} 
              className="text-gray-500 font-medium hover:text-indigo-600 transition-colors duration-200"
            >
              Register
            </Link>


            <Link 
              to={"login"} 
              className="bg-indigo-600 text-white px-5 py-2 rounded-xl font-bold shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Login
            </Link>
            
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MainNav;