import React from 'react';
import { 
  MoreVertical, 
  MessageSquare, 
  Phone, 
  ChevronLeft, 
  ChevronRight, 
  Search 
} from 'lucide-react';
import useWarehouse from '../../manage_zustand/warehouse';

const HomeMenu = () => {
  const user = useWarehouse((state)=>state.user)
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-gray-800">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-indigo-600 rounded-3xl p-8 text-white flex justify-between items-center relative overflow-hidden shadow-lg">
            <div className="z-10 relative max-w-md">
              <h1 className="text-3xl font-bold mb-2">Hello {user.email}</h1>
              <p className="text-indigo-100 mb-6 text-sm leading-relaxed">
                เป็นแค่หน้าจำลองที่มีแค่ tailwind css ล้วนเท่านั้นไม่มีการส่งข้อมูลใด ๆ 
              </p>
              <button className="text-sm font-medium underline hover:text-indigo-200">
                review it!
              </button>
            </div>
            <div className="hidden sm:block relative">
               <div className="w-32 h-32 bg-indigo-400 rounded-full opacity-50 absolute -top-10 -right-10 blur-2xl"></div>
               <div className="w-40 h-40 bg-indigo-300 rounded-full flex items-center justify-center">
                  <span className="text-4xl">👩🏻‍💻</span> 
               </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">You need to hire</h2>
              <a href="#" className="text-sm text-gray-400 hover:text-indigo-600">see all</a>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <StatCard number="3" title="Content Designers" candidates="5" percent={75} color="text-indigo-600" ringColor="text-indigo-600" />
              <StatCard number="9" title="Node.js Developers" candidates="12" percent={28} color="text-red-500" ringColor="text-red-400" />
              <StatCard number="1" title="Senior UI Designer" candidates="2" percent={0} color="text-gray-300" ringColor="text-gray-200" />
              <StatCard number="2" title="Marketing Managers" candidates="10" percent={45} color="text-indigo-600" ringColor="text-indigo-600" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recruitment progress</h2>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md hover:bg-indigo-700">
                See all
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-gray-400 text-xs uppercase">
                  <tr>
                    <th className="pb-4 font-medium">Full name</th>
                    <th className="pb-4 font-medium">Profession</th>
                    <th className="pb-4 font-medium">Status</th>
                    <th className="pb-4 font-medium text-right"></th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-gray-100">
                  <TableRow name="John Doe" role="UI Designer" status="Tech interview" statusColor="bg-indigo-500" />
                  <TableRow name="Ella Cintion" role="Content designer" status="Task" statusColor="bg-red-400" />
                  <TableRow name="Mike Tyler" role="Node.js Developer" status="Resume review" statusColor="bg-teal-400" />
                  <TableRow name="Marie Arch" role="Node.js Developer" status="Task" statusColor="bg-red-400" />
                  <TableRow name="Sandra Huffman" role="UX Designer" status="Final interview" statusColor="bg-yellow-400" />
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <div className="space-y-8">
          
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <button className="text-gray-400 hover:text-gray-600"><ChevronLeft size={20} /></button>
              <h3 className="font-bold text-gray-800">March 2020</h3>
              <button className="text-gray-400 hover:text-gray-600"><ChevronRight size={20} /></button>
            </div>
            
            <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2">
              {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => (
                <div key={d} className="text-xs text-gray-400 font-medium">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-gray-600">
              <div className="py-2 text-gray-300">24</div><div className="py-2 text-gray-300">25</div>
              <div className="py-2 text-gray-300">26</div><div className="py-2 text-gray-300">27</div>
              <div className="py-2 text-gray-300">28</div><div className="py-2 text-gray-300">29</div>
              <div className="py-2">1</div>
              
              <div className="py-2">2</div><div className="py-2">3</div>
              <div className="py-2">4</div><div className="py-2">5</div>
              <div className="py-2">6</div><div className="py-2">7</div>
              <div className="py-2">8</div>

              <div className="py-2">9</div>
              <div className="py-2 relative">
                 10 <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-500 rounded-full"></span>
              </div>
              <div className="py-2">11</div><div className="py-2">12</div>
              <div className="py-2 bg-indigo-100 text-indigo-600 rounded-full relative">
                 13 <span className="absolute top-0 right-1 w-1.5 h-1.5 bg-red-400 rounded-full border border-white"></span>
              </div>
              <div className="py-2">14</div><div className="py-2">15</div>

              <div className="py-2">16</div><div className="py-2">17</div>
              <div className="py-2">18</div><div className="py-2">19</div>
              <div className="py-2">20</div><div className="py-2">21</div>
              <div className="py-2">22</div>

              <div className="py-2">23</div><div className="py-2">24</div>
              <div className="py-2 relative">
                 25 <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-400 rounded-full"></span>
              </div>
              <div className="py-2">26</div>
              <div className="py-2">27</div><div className="py-2">28</div>
              <div className="py-2">29</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800">New Applicants</h3>
              <a href="#" className="text-sm text-gray-400 hover:text-indigo-600">see all</a>
            </div>

            <div className="space-y-6">
              <ApplicantItem name="พี่ดากะ" role="Applied for iOS Developer" img="https://i.pinimg.com/736x/94/90/50/949050a0203ba9b34345ea2dcb51f9d2.jpg" />
              <ApplicantItem name="บาเบลน่ารักที่สุด" role="Applied for Node.js Developer" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVp4LdOcJ83k2mznL9F9Xck9cKmW8TL9exiw&s" />
              <ApplicantItem name="จารไช" role="Applied for Marketing Manager" img="https://yt3.googleusercontent.com/4o5zb9Ng7z_KOplotTl431XEWWk3YmpIr08y6fOaWItXZzsGYnjdWppZbGUAR_cMtVvP6zqHt4A=s900-c-k-c0x00ffffff-no-rj" />
              <ApplicantItem name="จินนิคคคค" role="Applied for iOS Developer" img="https://yt3.googleusercontent.com/0S2TEPAquwLDMxTB2Jb4EX9s7_0IZjcyoyP5hFZ572tg4HEy7jSrCDvvwmVfSHme-KxgissZ2A=s900-c-k-c0x00ffffff-no-rj" />
              <ApplicantItem name="พี่มอร์." role="Applied for Junior UX Designer" img="https://yt3.googleusercontent.com/5312ZipNKz7JFwV-k6FkmASakQ-PZWHF4Asjf1H4FyvIyh_5pMLZv23MYIEuzQtDJM6Kiwsl9uk=s900-c-k-c0x00ffffff-no-rj" />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

// --- Sub Components for cleaner code ---

const StatCard = ({ number, title, candidates, percent, color, ringColor }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center justify-between">
    <div>
      <div className="text-4xl font-bold text-gray-800 mb-1">{number}</div>
      <div className="text-sm font-bold text-gray-800">{title}</div>
      <div className="text-xs text-gray-400 mt-1">{candidates} candidates</div>
    </div>
    <div className="relative w-12 h-12 flex items-center justify-center">
       {/* Simple SVG Ring */}
       <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <path className="text-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
          <path className={ringColor} strokeDasharray={`${percent}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
       </svg>
       <span className={`absolute text-[10px] font-bold ${color}`}>{percent > 0 ? `${percent}%` : ''}</span>
    </div>
  </div>
);

const TableRow = ({ name, role, status, statusColor }) => (
  <tr className="group hover:bg-gray-50 transition-colors">
    <td className="py-4 font-medium text-gray-700">{name}</td>
    <td className="py-4 text-gray-500">{role}</td>
    <td className="py-4">
      <span className="flex items-center gap-2 text-gray-700">
        <span className={`w-2 h-2 rounded-full ${statusColor}`}></span>
        {status}
      </span>
    </td>
    <td className="py-4 text-right">
      <button className="text-gray-300 hover:text-gray-600">
        <MoreVertical size={18} />
      </button>
    </td>
  </tr>
);

const ApplicantItem = ({ name, role, img }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <img src={img} alt={name} className="w-10 h-10 rounded-full object-cover" />
      <div>
        <div className="text-sm font-bold text-gray-800">{name}</div>
        <div className="text-xs text-gray-400">{role}</div>
      </div>
    </div>
    <div className="flex gap-2">
      <button className="p-2 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100">
        <MessageSquare size={14} />
      </button>
      <button className="p-2 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100">
        <Phone size={14} />
      </button>
    </div>
  </div>
);

export default HomeMenu;