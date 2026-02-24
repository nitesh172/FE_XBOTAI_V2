import ai from "../../../assets/ai.png"
import user from "../../../assets/user.png"

const ConversationCard = ({ conversation }) => {
  return (
    <div className="shadow-card-shadow bg-conversation-card rounded-[20px] p-4 flex flex-col gap-y-4 w-full px-6">
      {conversation.messages.map(
        (message, index) =>
          index < 2 && (
            <MessageCard key={`message-${index}`} message={message} />
          ),
      )}
    </div>
  )
}

const MessageCard = ({ message }) => {
  return (
    <div className="flex flex-row items-start gap-x-5">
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
        <div className="font-normal text-xs font-opensans text-[#0000009E]">
          {new Date(message?.date)?.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "numeric",
            hour12: true,
          })}
        </div>
        {message.feedback && (
          <div className="font-opensans font-normal text-base">
            <span className="font-bold">Feedback:</span> {message.feedback}
          </div>
        )}
      </div>
    </div>
  )
}

export default ConversationCard
