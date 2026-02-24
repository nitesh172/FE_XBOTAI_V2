import { TbBulbFilled } from "react-icons/tb"
import { IoClose } from "react-icons/io5"
import TextArea from "../text-area"
import Button from "../button"

const FeedbackModal = ({ close, setConversation, message }) => {
  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const feedback = formData.get("feedback")

    setConversation((prev) => {
      const newMessages = prev.messages.map((msg) => {
        if (msg.id === message.id) {
          return { ...msg, feedback: feedback }
        }
        return msg
      })
      return { ...prev, messages: newMessages }
    })
    close()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-y-3.5 bg-[#FAF7FF] p-6"
    >
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-row gap-x-4">
          <TbBulbFilled size={24} color="#000000" />
          <div className="font-opensans font-normal text-[22px]">
            Provide Additional Feedback
          </div>
        </div>
        <IoClose size={24} onClick={close} className="cursor-pointer" />
      </div>
      <TextArea name="feedback" />
      <Button title="Submit" type="submit" className="self-end" />
    </form>
  )
}

export default FeedbackModal
