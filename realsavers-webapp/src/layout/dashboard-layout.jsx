import {Outlet} from "react-router-dom"
import Header from "../component/header"
import Sidebar from "../component/sidebar"
import { useState } from "react"
import Mint from "../component/Mint"

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return (
      <div>
            <Mint />
        <div className="h-screen flex ">
          <Sidebar
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />
          <div className="flex-1 flex flex-col overflow-y-auto">
            <div className="sticky top-0 z-10 bg-white">
              <Header
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
              />
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    );
}

export default DashboardLayout