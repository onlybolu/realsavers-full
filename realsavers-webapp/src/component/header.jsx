import React from "react";
import { MdArrowDropDown, MdMenu, MdSearch } from "react-icons/md";
import { useUser } from "../hooks/usestore";

const Header = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const { user } = useUser();
  return (
    <div className="p-2 flex items-center shadow-xl justify-between z-10">
      <section>
        <MdMenu size={26} className="cursor-pointer md:hidden" onClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      </section>

      {/* <section className="hidden w-full md:flex">
        <div className="flex items-center gap-1 border w-full border-gray-100 py-1 px-3 rounded-2xl shadow-lg">
          <MdSearch size={20} />
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded-md w-full text-white outline-0"
          />
        </div>
      </section> */}

      <section className="flex items-center gap-4">
        {/* <MdSearch size={25} /> */}
        <div className="flex flex-col items-center cursor-pointer">
          <img
            src={user.avatar}
            alt="user avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex items-center -mt-1">
            <p className="text-[10px] text-center">{user.name}</p>
            <MdArrowDropDown size={20} className="cursor-pointer mx-auto" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Header;
