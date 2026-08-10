import { Link } from "react-router-dom";
import FormErrors from "@/components/FormErrors/FormErrors";

export default function PostEditForm({
  post,
  formData,
  handleChange,
  handleSubmit,
  isLoading,
  isSubmitting,
  errors,
}) {
  if (isLoading) {
    return (
      <div className="text-center py-5">
        Loading...
      </div>
    );
  }

  return (
    <div
      className="d-flex justify-content-center py-5"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="w-100" style={{ maxWidth: "500px" }}>
        <h4
          className="fw-bold mb-1"
          style={{ letterSpacing: "-0.5px" }}
        >
          Edit Post
        </h4>

        <p className="text-muted small mb-4">
          You can only edit the description of a post.
        </p>

        <FormErrors errors={errors} />

        <form
          onSubmit={handleSubmit}
          className="d-flex flex-column gap-3"
        >
          <div className="form-floating">
            <textarea
              id="editPostDescription"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
              style={{ height: "150px" }}
              placeholder="Edit description..."
            />

            <label htmlFor="editPostDescription">
              Edit description...
            </label>
          </div>

          <div className="d-flex gap-2 mt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-dark btn-lg flex-grow-1 d-flex justify-content-center align-items-center gap-2"
            >
              Save Changes

              {isSubmitting && (
                <span className="spinner-border spinner-border-sm" />
              )}
            </button>

            <Link
              to={`/posts/${post.id}/`}
              className="btn btn-outline-dark btn-lg px-4"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
