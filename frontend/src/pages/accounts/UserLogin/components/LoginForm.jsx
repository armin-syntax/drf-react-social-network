import { Link } from "react-router-dom";
import FormErrors from "@/components/FormErrors/FormErrors";

export default function LoginForm({ handleSubmit, handleChange, formData, isSubmitting, errors }) {
  return (
    <div
      className="d-flex justify-content-center align-items-start py-5"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="w-100" style={{ maxWidth: "350px" }}>
        <div className="mb-4">
          <h4 className="fw-bold mb-1">Welcome Back</h4>
          <p className="text-muted small mb-0">
            Login to your account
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
              className="form-control border-secondary-subtle"
              id="floatingUsername"
              placeholder="Username"
              required
            />
            <label htmlFor="floatingUsername" className="text-muted">Username</label>
          </div>

          <div className="form-floating">
            <input
              disabled={isSubmitting}
              type="password" 
              name="password" 
              value={formData.password}
              onChange={handleChange}
              className="form-control border-secondary-subtle"
              id="floatingPassword" 
              placeholder="Password"
              required
            />
            <label htmlFor="floatingPassword" className="text-muted">Password</label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-dark btn-lg mt-3 fw-semibold d-flex align-items-center justify-content-center gap-1"
          >
            Login
            {isSubmitting && (
              <span className="spinner-border spinner-border-sm"></span>
            )}
          </button>

          <div className="mt-3 d-flex justify-content-between">
            <Link to="" className="text-decoration-none small text-muted">Forgot password?</Link>
            <Link to="/accounts/register/" className="text-decoration-none small text-dark fw-medium">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
