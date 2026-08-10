export default function FormErrors({ errors }) {
  if (!errors || errors.length === 0) return null;

  return (
    <div className="d-flex flex-column">
      {errors.map((err, index) => (
        <small key={index} className="alert alert-danger p-2 my-1 rounded-0">{err}</small>
      ))}
    </div>
  );
}
