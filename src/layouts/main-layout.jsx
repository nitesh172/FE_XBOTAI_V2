import { Outlet } from "react-router"
import Sidebar from "../components/sidebar"

const MainLayout = () => {
  return (
    <div className="flex flex-row h-screen min-w-screen relative">
      <Sidebar />
      <main className="flex-1 p-3.5 bg-main-mb md:bg-main">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
