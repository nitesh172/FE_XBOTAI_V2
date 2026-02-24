import React from "react"
import { TbBulbFilled } from "react-icons/tb"
import useModal from "../../store/useModal"

const FeedbackModal = ({ close }) => {
  const { conversationId, messageId } = useModal()
  console.log("FeedbackModal", conversationId, messageId)
  return (
    <div className="flex flex-col gap-x-3.5">
      <div>
        <TbBulbFilled size={24} color="#000000" />
      </div>
    </div>
  )
}

export default FeedbackModal
