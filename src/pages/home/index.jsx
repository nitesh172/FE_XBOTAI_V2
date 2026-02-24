import { GiHamburgerMenu } from "react-icons/gi"
import ai from "../../assets/ai.png"
import InputBox from "../../components/input"
import Button from "../../components/button"
import { DefaultQuestionCard, MessageCard } from "../../components/cards"
import { defaultQuestions } from "./config"
import useSidebar from "../../store/useSidebar"
import { useState } from "react"
import data from "../../data/sampleData.json"

function getID() {
  const min = 100000
  const max = 999999
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const Home = () => {
  const { toggleSideBar } = useSidebar()
  const [conversation, setConversation] = useState({
    id: getID(),
    messages: [],
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)

    const response = data.find(
      (item) =>
        item.question.toLowerCase() === formData.get("text").toLowerCase(),
    )

    let answer = "Sorry, Did not understand your query!"

    if (response) {
      answer = response.response
    }

    setConversation({
      ...conversation,
      messages: [
        ...conversation.messages,
        {
          id: getID(),
          text: formData.get("text"),
          date: new Date(),
          type: "Human",
        },
        {
          id: getID(),
          text: answer,
          date: new Date(),
          type: "Ai",
        },
      ],
    })
  }

  const handleSave = () => {
    const conversations =
      JSON.parse(localStorage.getItem("conversations")) || []

    const existConversation = conversations.find(
      (item) => item.id === conversation.id,
    )

    if (existConversation) {
      let newConversations = conversations.map((item) => {
        if (item.id === conversation.id) {
          return conversation
        }
        return item
      })

      localStorage.setItem("conversations", JSON.stringify(newConversations))
    } else {
      localStorage.setItem(
        "conversations",
        JSON.stringify([...conversations, conversation]),
      )
    }
  }

  return (
    <div className="w-full h-full flex flex-col">
      <header className="flex flex-row gap-x-3.5 items-center mb-4">
        <GiHamburgerMenu
          size={24}
          color="#9785BA"
          className="cursor-pointer lg:hidden"
          onClick={toggleSideBar}
        />
        <h1 className="text-primary-main text-[28px] font-bold">Bot AI</h1>
      </header>
      {conversation.messages.length === 0 ? (
        <EmptyState setConversation={setConversation} />
      ) : (
        <div className="flex flex-col items-center flex-1 overflow-y-auto scroll-auto gap-y-4 px-2 pb-12">
          {conversation.messages.map((message, index) => (
            <MessageCard
              key={`message-${index}`}
              message={message}
              setConversation={setConversation}
            />
          ))}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-row gap-x-6">
        <InputBox
          className="flex-1"
          name="text"
          placeholder="Message Bot AI..."
        />
        <Button type="submit" title="Ask" />
        <Button type="button" onClick={handleSave} title="Save" />
      </form>
    </div>
  )
}

const EmptyState = ({ setConversation }) => {
  const handleClick = (question) => {
    const response = data.find(
      (item) => item.question.toLowerCase() === question.toLowerCase(),
    )

    let answer = "Sorry, Did not understand your query!"

    if (response) {
      answer = response.response
    }

    setConversation((conversation) => ({
      ...conversation,
      messages: [
        ...conversation.messages,
        {
          id: getID(),
          text: question,
          date: new Date(),
          type: "Human",
        },
        {
          id: getID(),
          text: answer,
          date: new Date(),
          type: "Ai",
        },
      ],
    }))
  }
  return (
    <div className="flex flex-col items-center justify-end flex-1 overflow-y-scroll">
      <h1 className="text-primary text-[28px] font-medium mb-1.5">
        How Can I Help You Today?
      </h1>
      <img src={ai} alt="ai" width={66} height={66} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-28 mb-12 w-full">
        {defaultQuestions.map((question, index) => (
          <DefaultQuestionCard
            question={question}
            key={`question-${index}`}
            onClick={() => handleClick(question)}
          />
        ))}
      </div>
    </div>
  )
}

export default Home
