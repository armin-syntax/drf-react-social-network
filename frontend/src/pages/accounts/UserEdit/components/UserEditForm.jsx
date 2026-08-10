import { Link } from "react-router-dom";
import FormErrors from "@/components/FormErrors/FormErrors";
import DefaultAvatar from "@/assets/images/default_user_avatar.jpeg";

export default function UserEditForm({
  formData,
  handleChange,
  handleSubmit,
  handleRemoveAvatar,
  errors,
  isLoading,
  isSubmitting,
}) {
  if (isLoading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  return (
    <div
      className="d-flex justify-content-center align-items-start py-5"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="w-100" style={{ maxWidth: "450px" }}>
        <div className="mb-4 text-center">
          <h4
            className="fw-bold mb-1"
            style={{ letterSpacing: "-0.5px" }}
          >
            Edit Profile
          </h4>

          <p className="text-muted small mb-0">
            Update your personal information
          </p>
        </div>

        <div className="d-flex flex-column align-items-center mb-4">
          <div className="position-relative">
            <img
              src={
                formData.avatar instanceof File
                  ? URL.createObjectURL(formData.avatar)
                  : formData.avatar || DefaultAvatar
              }
              alt="Avatar"
              className="rounded-circle border"
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
              }}
            />

            <label
              htmlFor="avatar"
              className="btn btn-dark position-absolute bottom-0 end-0 rounded-circle d-flex justify-content-center align-items-center"
              style={{
                width: "32px",
                height: "32px",
                minWidth: "32px",
                lineHeight: 1,
                cursor: "pointer",
              }}
            >
              +
            </label>

            {formData.avatar && (
              <button
                type="button"
                onClick={handleRemoveAvatar}
                className="btn btn-danger position-absolute bottom-0 start-0 rounded-circle d-flex justify-content-center align-items-center"
                style={{
                  width: "32px",
                  height: "32px",
                  minWidth: "32px",
                  lineHeight: 1,
                }}
              >
                −
              </button>
            )}

            <input
              id="avatar"
              type="file"
              name="avatar"
              accept="image/*"
              hidden
              onChange={handleChange}
            />
          </div>

          <span className="small text-muted mt-2">
            Current Avatar
          </span>
        </div>

        <FormErrors errors={errors} />

        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="d-flex flex-column gap-2"
        >
          <div className="form-floating">
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
            />

            <label htmlFor="username">Username</label>
          </div>

          <div className="form-floating">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
            />

            <label htmlFor="email">Email Address</label>
          </div>

          <div className="form-floating">
            <input
              type="text"
              id="full_name"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
            />

            <label htmlFor="full_name">Full Name</label>
          </div>

          <div className="form-floating">
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
              style={{ height: "100px" }}
            />

            <label htmlFor="bio">Bio</label>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-dark btn-lg flex-grow-1"
            >
              {isSubmitting ? (
                <span className="spinner-border spinner-border-sm" />
              ) : (
                "Save Changes"
              )}
            </button>

            <Link
              to="/settings/"
              className="btn btn-outline-dark btn-lg flex-grow-1"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
