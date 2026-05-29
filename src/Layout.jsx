import NavBar from "./Component/NavBar";
import { Outlet } from "react-router-dom";
function Layout(){
     return (
    <div className="flex h-screen w-[100%]">
      <NavBar />      {/* 👈 Stays on all pages */}
      <div className="flex-1 bg-gray-100 w-[100%] p-2">
        <Outlet />    {/* 👈 Child pages change here */}
      </div>
    </div>
  );
}

export default Layout;