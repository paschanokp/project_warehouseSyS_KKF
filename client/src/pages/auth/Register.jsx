import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom"; 

const Register = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleOnChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    if (form.password !== form.confirmPassword) {
      return toast.error("อีเมลล์หรือรหัสผ่านไม่ถูกต้อง");
    }

    // Send to Backend
    try {
      const res = await axios.post("http://localhost:5001/api/register", form);
      console.log(res.data);
      toast.success(res.data);
    } catch (err) {
      const errMsg = err.response?.data?.message;
      toast.error(errMsg);
      console.log(err);
    }
  };

  return (
  
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      
  
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl z-10">
        

        <div className="text-center">
          <h2 className="mt-2 text-3xl font-extrabold text-indigo-600">
            Register
          </h2>
       
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md space-y-5">
            
     
            <div>
              <label htmlFor="email" className="text-sm font-medium text-gray-400 block mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="appearance-none relative block w-full px-3 py-2 border-b-2 border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:border-indigo-500 focus:z-10 sm:text-sm bg-transparent transition-colors duration-200"
                placeholder="your.email@example.com"
                onChange={handleOnChange}
              />
            </div>

    
            <div>
              <label htmlFor="password" className="text-sm font-medium text-gray-400 block mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password" 
                required
                className="appearance-none relative block w-full px-3 py-2 border-b-2 border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:border-indigo-500 focus:z-10 sm:text-sm bg-transparent transition-colors duration-200"
                placeholder="********"
                onChange={handleOnChange}
              />
            </div>

      
            <div>
              <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-400 block mb-1">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password" 
                required
                className="appearance-none relative block w-full px-3 py-2 border-b-2 border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:border-indigo-500 focus:z-10 sm:text-sm bg-transparent transition-colors duration-200"
                placeholder="********"
                onChange={handleOnChange}
              />
            </div>
          </div>

        
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md transition-all duration-200"
            >
              Register
            </button>
          </div>

         
          <div className="text-center text-sm text-gray-400">
            มีบัญชีแล้ว? {" "}
            <Link to={'/login'}>
              <span className="text-indigo-600 hover:underline cursor-pointer">
                เข้าสู่ระบบ
              </span>
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Register;