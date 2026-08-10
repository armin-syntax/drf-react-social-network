import { Link } from "react-router-dom";
import FormErrors from "@/components/FormErrors/FormErrors";

export default function PostCreateForm({
  handleSubmit,
  handleChange,
  formData,
  isSubmitting,
  username,
  errors,
}) {
  return (
    <div
      className="d-flex justify-content-center py-5"
      style={{ backgroundColor: '#fff' }}
    >
      <div className="w-100" style={{ maxWidth: '500px' }}>
        <h4 className="fw-bold mb-4" style={{ letterSpacing: '-0.5px' }}>Create New Post</h4>

        <FormErrors errors={errors} />

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" encType="multipart/form-data">
          <div>
            <label className="small text-muted mb-1">Select Media</label>
            <input
              type="file"
              name="media"
              accept="image/*,video/*"
              required
              onChange={handleChange}
              className="form-control border-secondary-subtle"
            />
          </div>

          <div className="form-floating">
            <textarea
              name="description"
              placeholder="Write a description for your post..."
              value={formData.description}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
              style={{ height: '150px' }}
              id="postCaption"
            />
            <label htmlFor="postCaption" className="text-muted">Write a description for your post...</label>
          </div>

          <div className="d-flex gap-2 mt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-dark btn-lg flex-grow-1 fw-semibold d-flex align-items-center justify-content-center gap-1"
            >
              Create Post
              {isSubmitting && (
                <span className="spinner-border spinner-border-sm"></span>
              )}
            </button>
            <Link
              to={`/accounts/${username}/`}
              className="btn btn-outline-dark btn-lg px-4 fw-semibold"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
