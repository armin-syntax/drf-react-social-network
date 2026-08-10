import { useState } from "react";
import MessageListPageSkeleton from "./skeletons/MessageListPageSkeleton";
import ConversationCard from "../ConversationCard/ConversationCard";;

export default function MessageListPage() {
  const [conversations, setConversations] = useState([
    {
      id: "1",
      participant: {
        name: "James Anderson",
        username: "james_and",
        avatar: null,
      },
      last_message_text: "That was a great idea, I will definitely test it!",
      last_message_time: "12:40 PM",
      unread_count: 0
    },
    {
      id: "2",
      participant: {
        name: "Sarah Jenkins",
        username: "s_jenkins",
        avatar: null,
      },
      last_message_text: "Hi, could you please send me the code?",
      last_message_time: "Yesterday",
      unread_count: 2
    },
    {
      id: "3",
      participant: {
        name: "Michael Ross",
        username: "m_ross_dev",
        avatar: null,
      },
      last_message_text: "Thanks for your explanation. It helped a lot!",
      last_message_time: "3 days ago",
      unread_count: 0
    },
    {
      id: "4",
      participant: {
        name: "Emily Watson",
        username: "emily_w",
        avatar: null,
      },
      last_message_text: "Are we still meeting at 5 PM?",
      last_message_time: "Today",
      unread_count: 1
    },
    {
      id: "5",
      participant: {
        name: "David Clark",
        username: "d_clark",
        avatar: null,
      },
      last_message_text: "The deployment was successful. Great job team!",
      last_message_time: "Oct 12",
      unread_count: 0
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  if (isLoading) {
    return <MessageListPageSkeleton />
  }

  return (
    <div className="container py-4" style={{ maxWidth: "720px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Messages</h4>
      </div>

      <div className="d-flex flex-column">
        {conversations.length > 0 ? (
          conversations.map((conv) => (
            <ConversationCard key={conv.id} conversation={conv} />
          ))
        ) : (
          <div className="text-center py-5 text-muted">
            <p>No conversations found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
