import { useState } from "react"
import useModal from "../../../store/useModal"
import ai from "../../../assets/ai.png"
import user from "../../../assets/user.png"
import {
  FaRegThumbsDown,
  FaRegThumbsUp,
  FaThumbsDown,
  FaThumbsUp,
} from "react-icons/fa"
import ReactModal from "react-modal"
import FeedbackModal from "../../feedback-modal"

const MessageCard = ({ message, setConversation }) => {
  const [rate, setRate] = useState("")
  const { isModal, toggleModal } = useModal()

  const handleRate = (value) => {
    setRate(value)
    toggleModal()
    setConversation((prev) => {
      const newMessages = prev.messages.map((msg) => {
        if (msg.id === message.id) {
          return { ...msg, rate: value }
        }
        return msg
      })
      return { ...prev, messages: newMessages }
    })
  }

  return (
    <div className="shadow-card-shadow bg-secondary/13 rounded-[20px] p-4 flex flex-row items-start gap-x-5 w-full px-6">
      <img
        src={message.type === "Human" ? user : ai}
        alt={message.type}
        width={66}
        height={66}
      />
      <div className="flex flex-col justify-between gap-y-4">
        <div className="flex flex-col mb-4">
          <span className="font-bold text-base font-ubuntu">
            {message.type === "Human" ? "You" : "Soul AI"}
          </span>
          <p className="font-normal text-base font-opensans">{message.text}</p>
        </div>
        <div className="flex flex-row gap-x-5 items-center">
          <div className="font-normal text-xs font-opensans text-[#0000009E]">
            {message.date.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "numeric",
              hour12: true,
            })}
          </div>
          {message.type === "Ai" && (
            <div className="flex flex-row gap-x-3">
              <div onClick={() => handleRate("like")}>
                {(rate === "" || rate === "dislike") && (
                  <FaRegThumbsUp size={16} className="cursor-pointer" />
                )}
                {rate === "like" && (
                  <FaThumbsUp size={16} className="cursor-pointer" />
                )}
              </div>
              <div onClick={() => handleRate("dislike")}>
                {(rate === "" || rate === "like") && (
                  <FaRegThumbsDown size={16} className="cursor-pointer" />
                )}
                {rate === "dislike" && (
                  <FaThumbsDown size={16} className="cursor-pointer" />
                )}
              </div>
            </div>
          )}
        </div>
        {message.feedback && (
          <div className="font-opensans font-normal text-base">
            <span className="font-bold">Feedback:</span> {message.feedback}
          </div>
        )}
      </div>
      <ReactModal
        isOpen={isModal}
        ariaHideApp={false}
        onRequestClose={toggleModal}
        className="custom-modal"
        overlayClassName="custom-overlay"
      >
        <FeedbackModal
          setConversation={setConversation}
          message={message}
          close={toggleModal}
        />
      </ReactModal>
    </div>
  )
}
export default MessageCard
