import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

import FormErrors from "@/components/FormErrors/FormErrors";

export default function UserDeleteForm({
  username,
  confirmation,
  setConfirmation,
  isConfirmed,
  handleSubmit,
  errors,
  isSubmitting,
}) {
  return (
    <div
      className="d-flex justify-content-center align-items-start py-5"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="w-100" style={{ maxWidth: "450px" }}>
        <div className="text-center mb-4">
          <AlertTriangle
            size={48}
            className="text-danger mb-3"
            strokeWidth={1.8}
          />

          <h4 className="fw-bold mb-2">
            Delete Account
          </h4>

          <p className="text-muted small mb-0">
            This action is permanent and cannot be undone.
          </p>
        </div>

        <div className="alert alert-danger mb-4">
          <strong>Warning</strong>

          <div className="mt-2">
            Deleting your account will permanently remove:
          </div>

          <ul className="mb-3 mt-2">
            <li>Your profile</li>
            <li>Your posts</li>
            <li>Your comments</li>
            <li>Your saved posts</li>
            <li>Your followers and following data</li>
          </ul>

          <div className="small">
            To continue, type your username:
            <br />
            <strong>{username}</strong>
          </div>
        </div>

        <FormErrors errors={errors} />

        <form
          onSubmit={handleSubmit}
          className="d-flex flex-column gap-3"
        >
          <div className="form-floating">
            <input
              id="confirmation"
              type="text"
              className="form-control border-secondary-subtle"
              placeholder={username}
              autoComplete="off"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
            />

            <label htmlFor="confirmation">
              Type your username to confirm
            </label>
          </div>

          <button
            type="submit"
            disabled={!isConfirmed || isSubmitting}
            className={`btn btn-lg ${
              isConfirmed
                ? "btn-danger"
                : "btn-outline-danger"
            }`}
          >
            {isSubmitting ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              "Delete My Account"
            )}
          </button>

          <Link
            to="/settings/"
            className="btn btn-outline-dark btn-lg"
          >
            Cancel
          </Link>
        </form>
      </div>
    </div>
  );
}
