function Message({ sender, senderId, createdAt, content, showMetadata }) {
  const d = new Date(createdAt);
  const valid = !Number.isNaN(d.getTime());
  const timestamp = valid
    ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";
  const date = valid
    ? d.toLocaleDateString([], { day: "2-digit", month: "short", year: "2-digit" })
    : "";

  return (
    <div className="flex flex-col">
      {showMetadata && (
        <div className="flex justify-between px-2 text-[#65676B]">
          <div>
            <span>{sender}</span>
            <span className="ml-2 text-[75%]">{senderId}</span>
          </div>
          <span>
            {timestamp} | {date}
          </span>
        </div>
      )}
      <div className="w-fit rounded-lg bg-[#BEF8DF] p-3 text-justify max-w-[80%]">
        <span>{content}</span>
      </div>
    </div>
  );
}

export default Message;