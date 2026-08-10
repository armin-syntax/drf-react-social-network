import { Link } from "react-router-dom";

export default function PostInfo({ post }) {
  return (
    <div className="d-flex flex-column mt-1 mb-2">
      <div className="d-flex align-items-baseline gap-2">
        <Link
          to={`/accounts/${post.user.username}/`}
          className="fw-bold text-dark"
        >
          @{post.user.username}
        </Link>
        <small className="opacity-50">{post.created_since}</small>
      </div>

      {post.description && (
        <p style={{ whiteSpace: "pre-line" }}>
          {post.description}
        </p>
      )}
    </div>
  );
};
