const TextArea = ({ onChange, name, placeholder, className, icon, id }) => {
  return (
    <div
      id={id}
      className={
        "bg-white border border-black/50 rounded-lg flex flex-row items-center gap-x-3 px-4 py-3 " +
        className
      }
    >
      {icon}
      <textarea
        onChange={onChange}
        name={name}
        placeholder={placeholder}
        rows={6}
        className="h-full w-full appearance-none outline-none text-sm"
      />
    </div>
  )
}

export default TextArea
