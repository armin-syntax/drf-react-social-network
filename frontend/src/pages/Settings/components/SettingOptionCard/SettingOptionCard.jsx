import { Link } from "react-router-dom";

export default function SettingOptionCard({ item }) {
  return (
    <div className="col">
      <Link
        to={item.path}
        className="text-decoration-none text-dark d-block p-4 border rounded bg-light-hover transition-all"
        style={{ transition: '0.2s', border: '1px solid #dee2e6' }}
      >
        <div className="d-flex align-items-center mb-2 gap-2">
          {item.icon}
          <span className="fw-bold" style={{ fontSize: '1.1rem' }}>
            {item.title}
          </span>
        </div>
        <small className="text-muted">{item.desc}</small>
      </Link>
    </div>
  );
};
