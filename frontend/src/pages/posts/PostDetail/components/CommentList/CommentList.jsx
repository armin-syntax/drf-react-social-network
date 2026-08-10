import CommentCard from "../CommentCard/CommentCard";

export default function CommentList({ comments, onLike }) {
  if (comments.length === 0) {
    return <small className="fw-bold">No comments yet</small>;
  }

  return (
    <div className="d-flex flex-column gap-2">
      {comments.map((comment) => (
        <CommentCard
          key={comment.id}
          comment={comment}
          onLike={onLike}
        />
      ))}
    </div>
  );
}
