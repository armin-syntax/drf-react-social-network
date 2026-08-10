import { SendHorizonal } from "lucide-react";

export default function MessageForm() {
  return (
    <div className="p-2 bg-white">
      <div className="input-group">
        <input
          type="text"
          className="form-control bg-light"
          placeholder="Type a message..."
          style={{ fontSize: "0.9rem" }}
        />
        <button className="btn btn-primary" type="button">
          <SendHorizonal size={25} />
        </button>
      </div>
    </div>
  );
};