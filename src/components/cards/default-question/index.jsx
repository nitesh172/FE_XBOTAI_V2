const DefaultQuestionCard = ({ question, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white shadow-box-shadow p-4 min-h-28 cursor-pointer"
    >
      <div className="font-ubuntu font-bold text-[20px] text-primary">
        {question}
      </div>
      <div className="font-opensans text-base font-normal text-primary/50">
        Get immediate AI generated response
      </div>
    </div>
  )
}

export default DefaultQuestionCard
