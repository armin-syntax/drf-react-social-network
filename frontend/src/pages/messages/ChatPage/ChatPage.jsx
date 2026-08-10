import { useState } from "react";
import { Link } from "react-router-dom";
import ChatPageSkeleton from "./skeletons/ChatPageSkeleton";
import MessageCard from "./components/MessageCard/MessageCard";
import MessageForm from "./components/MessageForm/MessageForm";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hey, did you manage to fix that bug in the authentication flow?",
      sender: "other",
      time: "10:00 AM",
    },
    {
      id: "2",
      text: "Yes, I've just pushed the changes to the development branch.",
      sender: "me",
      time: "10:05 AM",
    },
    {
      id: "3",
      text: "Awesome! Could you please double-check the responsive layout on mobile devices?",
      sender: "other",
      time: "10:06 AM",
    },
    {
      id: "4",
      text: "Sure thing, I'm applying some Bootstrap utility classes to fix it right now.",
      sender: "me",
      time: "10:10 AM",
    },
    {
      id: "5",
      text: "Perfect. Let me know once it's ready for review.",
      sender: "other",
      time: "10:12 AM",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  if (isLoading) {
    return <ChatPageSkeleton />
  }

  return (
    <div className="container-fluid py-0" style={{ maxWidth: "800px" }}>
      <div className="d-flex align-items-center p-3 border-bottom bg-white">
        <div className="flex-grow-1">
          <Link
            to="/accounts/armin.syntax/"
            className="text-decoration-none text-reset"
          >
            <h6 className="mb-0 fw-bold">Armin Emami</h6>
          </Link>
          <small className="text-success" style={{ fontSize: "0.75rem" }}>Online</small>
        </div>
      </div>

      <div className="d-flex flex-column">
        {messages.map((msg) => (
          <MessageCard msg={msg} key={msg.id} />
        ))}
      </div>

      <MessageForm />
    </div>
  );
}
