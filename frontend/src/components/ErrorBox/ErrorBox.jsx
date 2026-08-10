export default function ErrorBox({ errors }) {
  return (
    <div className="d-flex flex-column align-items-center my-5">
      {errors.map((error, index) => (
        <div key={index} className="alert p-2 m-0 fw-bold">
          {error}
        </div>
      ))}
    </div>
  );
}
