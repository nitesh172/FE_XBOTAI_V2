import { ConversationCard } from "../../components/cards"

const History = () => {
  const conversations = JSON.parse(localStorage.getItem("conversations")) || []

  console.log(conversations)

  return (
    <div className="flex flex-col justify-end flex-1 overflow-y-scroll">
      <h1 className="text-primary text-[28px] font-normal mb-1.5 self-center">
        Conversation History
      </h1>
      <div>
        <h3 className="text-primary text-[20px] font-normal mb-1.5">
          Todays Chats
        </h3>
        <div className="flex flex-col items-center flex-1 overflow-y-auto scroll-auto gap-y-4 px-2 pb-12">
          {conversations.map((conversation, index) => (
            <ConversationCard
              key={`conversation-${index}`}
              conversation={conversation}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default History
