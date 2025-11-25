import React from 'react'
import FormProduct from '../../components/admin/FormProduct'
import { PackageSearch } from 'lucide-react'

const Products = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-indigo-50 rounded-lg shadow-sm">
              <PackageSearch className="h-6 w-6 text-indigo-600" />
            </div>
            
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                การบันทึก/แก้ไข ข้อมูลสินค้า
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                จัดการรายการสินค้าทั้งหมดในระบบ
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="py-6">
        <FormProduct />
      </main>

    </div>
  )
}

export default Products