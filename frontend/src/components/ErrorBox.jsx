const ErrorBox = ({ title = "Something went wrong", errors = [] }) => {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
      <div className="text-sm font-semibold text-red-800">{title}</div>

      {errors.length > 0 && (
        <ul className="mt-2 text-sm text-red-700 space-y-1 list-disc pl-5">
          {errors.map((err, idx) => (
            <li key={`${err}-${idx}`}>{err}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ErrorBox;
