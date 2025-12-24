import React from 'react'
import { FaHome } from 'react-icons/fa'
import { MdClose } from 'react-icons/md'


const navLinks = [
    {
        id: 1,
        name: "Dashboard",
        icon: <FaHome />,
        link: "/dashboard"
    },
    {
        id: 2,
        name: "Savings",
        icon: <FaHome />,
        link: "/savings"
    },
    {
        id: 3,
        name: "Groups",
        icon: <FaHome />,
        link: "/groups"
    },
    {
        id: 4,
        name: "Transactions",
        icon: <FaHome />,
        link: "/transactions"
    },
    {
        id: 5,
        name: "Profile",
        icon: <FaHome />,
        link: "/profile"
    },
    
]

const Sidebar = ({isSidebarOpen, setIsSidebarOpen}) => {
  return (
    <div className={`w-64 border-r border-r-gray-200 shadow-xl transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out absolute md:relative h-full bg-white z-20`}>
        <div className='flex items-center justify-between'>
            <h2 className='text-2xl font-bold text-center py-6 px-4'>RealSavers</h2>
            <MdClose size={24} className="cursor-pointer md:hidden mr-4" onClick={() => setIsSidebarOpen(false)} />
        </div>
        <div className='p-4 flex flex-col gap-6 mt-10'>
            {navLinks.map((item) => (
                <a href={item.link} key={item.id} className='flex items-center gap-3 text-gray-700 hover:text-orange-500'>
                    {item.icon}
                    <span>{item.name}</span>
                </a>
            ))}
        </div>
    </div>
  )
}

export default Sidebar
