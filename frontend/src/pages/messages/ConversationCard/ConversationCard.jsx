import { Link } from "react-router-dom";
import DefaultUserAvatar from "@/assets/images/default_user_avatar.jpeg";

export default function ConversationCard({ conversation }) {
  return (
    <Link
      to={`/messages/${conversation.id}/`}
      className="d-flex align-items-center gap-3 p-3 p-md-4 text-decoration-none border-bottom" // Increased padding, added bottom border
      style={{ backgroundColor: "white" }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f9f9f9")} // Subtle hover effect
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
    >
      <img
        src={conversation.participant.avatar || DefaultUserAvatar} // Use provided avatar or default
        alt={conversation.participant.username}
        className="rounded-circle object-fit-cover flex-shrink-0"
        style={{ width: "45px", height: "45px" }} // Consistent avatar size
      />

      <div className="flex-grow-1 min-w-0 d-flex justify-content-between align-items-center">
        <div className="flex-grow-1 min-w-0 me-3">
          <h6 className="mb-0 text-dark fw-bold text-truncate" style={{ fontSize: '0.9rem' }}>
            {conversation.participant.name}
          </h6>
          <p className="mb-0 text-secondary" style={{ fontSize: '0.85rem' }}>
            {conversation.last_message_text}
          </p>
        </div>

        <div className="d-flex flex-column align-items-end flex-shrink-0 text-nowrap">
          <small className="text-muted" style={{ fontSize: '0.75rem' }}>
            {conversation.last_message_time}
          </small>
          
          {conversation.unread_count > 0 && (
            <span
              className="badge rounded-pill bg-primary ms-2"
              style={{ fontSize: '0.7rem', padding: '0.25em 0.5em' }}
            >
              {conversation.unread_count}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
