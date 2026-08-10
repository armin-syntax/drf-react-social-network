import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function CommentCard({ comment, onLike }) {
  return (
    <div className="card p-0">
      <div className="card-header d-flex justify-content-between p-1">
        <div className="d-flex align-items-baseline gap-2">
          <Link
            to={`/accounts/${comment.user.username}/`}
            className="fw-bold text-dark"
          >
            <small>@{comment.user.username}</small>
          </Link>

          <small className="opacity-50">
            {comment.created_since}
          </small>
        </div>

        <div className="d-flex align-items-center gap-1">
          <small className="opacity-50">
            {comment.likes_count}
          </small>

          <button
            type="button"
            onClick={() => onLike(comment.id)}
            className="border-0 bg-light p-0"
          >
            <Heart
              size={22}
              fill={comment.is_liked ? "red" : "none"}
              stroke={comment.is_liked ? "red" : "black"}
            />
          </button>
        </div>
      </div>

      <div className="card-body p-2">
        <small>{comment.body}</small>
      </div>
    </div>
  );
}
