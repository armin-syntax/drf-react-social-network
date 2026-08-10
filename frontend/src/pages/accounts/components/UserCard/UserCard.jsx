import { Link } from "react-router-dom";
import DefaultUserAvatar from "@/assets/images/default_user_avatar.jpeg";

export default function UserCard({ user }) {
  return (
    <Link 
      to={`/accounts/${user.username}/`}
      className="d-flex align-items-center text-decoration-none p-3 mb-2 rounded"
      style={{
        border: '1px solid var(--border)',
        backgroundColor: 'var(--bg-secondary)',
        height: '100%'
      }}
    >
      <img 
        src={user.avatar || DefaultUserAvatar}
        alt={user.username}
        className="rounded-circle"
        style={{ width: '70px', height: '70px', objectFit: "cover" }}
      />
      <div className="ms-3 overflow-hidden">
        <h6 className="mb-0 text-dark text-truncate" style={{ fontSize: '0.95rem', fontWeight: '600' }}>
          {user.full_name}
        </h6>
        <small className="text-muted text-truncate d-block" style={{ fontSize: '0.8rem' }}>
          @{user.username}
        </small>
      </div>
    </Link>
  );
};
