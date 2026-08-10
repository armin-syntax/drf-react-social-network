export default function MessageCard({ msg }) {
  return (
    <div
      className={`d-flex p-2 ${
        msg.sender === "me" ? "justify-content-end" : "justify-content-start"
      }`}
      style={{ backgroundColor: "white" }}
    >
      <div
        className={`p-3 ${
          msg.sender === "me" 
            ? "bg-primary text-white" 
            : "bg-light text-dark"
        }`}
        style={{ 
          maxWidth: "75%",
          fontSize: "0.9rem",
        }}
      >
        <div className="text-wrap">{msg.text}</div>
        <div
          className={`mt-1 ${
            msg.sender === "me" ? "text-white text-end" : "text-muted"
          }`}
          style={{ fontSize: "0.65rem" }}
        >
          {msg.time}
        </div>
      </div>
    </div>
  );
};
