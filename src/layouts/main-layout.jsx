import { Outlet } from "react-router"
import Sidebar from "../components/sidebar"
import useModal from "../store/useModal"
import FeedbackModal from "../components/feedback-modal"
import ReactModal from "react-modal"

const MainLayout = () => {
  const { isModal, toggleModal } = useModal()

  return (
    <div className="flex flex-row h-screen min-w-screen relative">
      <Sidebar />
      <main className="flex-1 p-3.5 bg-main-mb md:bg-main">
        <Outlet />
      </main>
      <ReactModal
        isOpen={isModal}
        ariaHideApp={false}
        onRequestClose={toggleModal}
        className="custom-modal"
        overlayClassName="custom-overlay"
      >
        <FeedbackModal close={toggleModal} />
      </ReactModal>
    </div>
  )
}

export default MainLayout
