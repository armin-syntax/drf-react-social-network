import { Link } from "react-router-dom";
import FormErrors from "@/components/FormErrors/FormErrors";

export default function UserRegisterForm({ handleSubmit, handleChange, formData, isSubmitting, errors }) {
  return (
    <div
      className="d-flex justify-content-center align-items-start py-5"
      style={{ backgroundColor: '#fff' }}
    >
      <div className="w-100" style={{ maxWidth: '350px' }}>
        <div className="mb-4">
          <h4 className="fw-bold mb-1" style={{ letterSpacing: '-0.5px' }}>
            Create Account
          </h4>
          <p className="text-muted small mb-0">
            Sign up to get started
          </p>
        </div>

        <FormErrors errors={errors} />

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
          <div className="form-floating">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="form-control border-secondary-subtle"
              id="floatingUsername"
              placeholder="Username"
            />
            <label htmlFor="floatingUsername" className="text-muted">
              Username
            </label>
          </div>

          <div className="form-floating">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-control border-secondary-subtle"
              id="floatingEmail"
              placeholder="Email"
            />
            <label htmlFor="floatingEmail" className="text-muted">
              Email
            </label>
          </div>

          <div className="form-floating">
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
              id="floatingFullName"
              placeholder="Full Name"
            />
            <label htmlFor="floatingFullName" className="text-muted">
              Full Name
            </label>
          </div>

          <div className="form-floating">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
              id="floatingPassword"
              placeholder="Password"
            />
            <label htmlFor="floatingPassword" className="text-muted">
              Password
            </label>
          </div>

          <div className="form-floating">
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
              id="floatingConfirmPassword"
              placeholder="Confirm Password"
            />
            <label htmlFor="floatingConfirmPassword" className="text-muted">
              Confirm Password
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-dark btn-lg mt-3 fw-semibold d-flex align-items-center justify-content-center gap-1"
          >
            Create Account
            {isSubmitting && (
              <span className="spinner-border spinner-border-sm"></span>
            )}
          </button>

          <div className="mt-3 d-flex justify-content-between">
            <span className="small text-muted">Already have an account?</span>
            <Link
              to="/accounts/login/"
              className="text-decoration-none small text-dark fw-medium"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
