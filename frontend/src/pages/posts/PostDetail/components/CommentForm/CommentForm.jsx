import { SendHorizonal } from "lucide-react";

export default function CommentForm({ 
  handleSubmit, 
  handleChange, 
  formData, 
  isSubmitting, 
  formErrors 
}) {
  return (
    <div className="comment-form-container">
      {formErrors.length > 0 && (
        <div className="alert alert-danger p-1 small mb-1">
          {formErrors[0]}
        </div>
      )}

      <form onSubmit={handleSubmit} className="d-flex gap-1 mt-2">
        <input
          type="text"
          name="body"
          value={formData.body}
          onChange={handleChange}
          autoComplete="off"
          required
          placeholder="Write your comment here..."
          className="form-control form-control-sm"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-sm btn-primary d-flex align-items-center gap-2"
        >
          {isSubmitting ? (
            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
          ) : (
            <SendHorizonal size={20} />
          )}
        </button>
      </form>
    </div>
  );
}
