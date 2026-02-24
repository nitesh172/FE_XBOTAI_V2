import { FaRegEdit } from "react-icons/fa"
import ai from "../../assets/ai.png"
import Button from "../button"
import useSidebar from "../../store/useSidebar"
import { useNavigate } from "react-router"

const Sidebar = () => {
  const { isSidebarOpen, toggleSideBar } = useSidebar()

  const navigate = useNavigate()

  return (
    <div
      className={`bg-black/50 ${isSidebarOpen ? "flex absolute top-0 left-0 bottom-0 w-full" : "hidden lg:flex"}`}
      onClick={toggleSideBar}
    >
      <div
        className="flex-col transition-all duration-300 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-2 bg-secondary flex flex-row items-center gap-x-4 mb-3">
          <img
            src={ai}
            alt="ai"
            width={32}
            height={32}
            className="rounded-l-3xl"
          />
          <div className="text-primary font-ubuntu font-normal text-[20px]">
            New Chat
          </div>
          <FaRegEdit
            onClick={() => navigate("/")}
            size={24}
            color="#000000"
            className="cursor-pointer"
          />
        </div>
        <div className="px-4">
          <Button
            className="w-full"
            onClick={() => navigate("/history")}
            type="button"
            title="Past Conversations"
          />
        </div>
      </div>
    </div>
  )
}

export default Sidebar
