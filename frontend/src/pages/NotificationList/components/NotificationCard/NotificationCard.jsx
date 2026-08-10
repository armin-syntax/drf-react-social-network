import { Link } from "react-router-dom";

const getNotificationText = (type) => {
  switch (type) {
    case "follow": return "started following you";
    case "post": return "posted a new idea";
    case "comment": return "commented on your post";
    case "story": return "has a new story";
    case "like": return "liked your post";
    default: return "sent you a notification";
  }
};

export default function NotificationCard({ notification }) {
  return (
    <div
      className="d-flex align-items-center gap-3 p-3 position-relative rounded"
      style={{
        border: "1px solid var(--border)",
        backgroundColor: "transparent"
      }}
    >
      <img
        src={notification.user.avatar}
        alt={notification.user.username}
        className="rounded-circle object-fit-cover flex-shrink-0"
        style={{ width: "44px", height: "44px" }}
      />

      <div className="flex-grow-1 min-w-0">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start gap-1">
          
          <div className="text-break">
            <Link
              to={`/accounts/${notification.user.username}/`}
              className="fw-semibold text-dark text-decoration-none me-1"
            >
              @{notification.user.username}
            </Link>
            <span className="text-muted">
              {getNotificationText(notification.type)}
            </span>
          </div>

          <div className="d-flex align-items-center gap-2 flex-shrink-0">
            <small className="text-muted" style={{ fontSize: '0.75rem' }}>
              {notification.date}
            </small>
            
            {!notification.is_read && (
              <span
                className="rounded-circle flex-shrink-0"
                style={{
                  width: "8px",
                  height: "8px",
                  backgroundColor: "var(--bs-primary)"
                }}
                title="Unread"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
