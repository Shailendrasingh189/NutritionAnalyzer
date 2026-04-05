const Button = ({
  children,
  variant = "primary",
  className = "",
  disabled = false,
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition";
  const styles =
    variant === "primary"
      ? "bg-brand-600 text-white hover:bg-brand-500"
      : variant === "ghost"
        ? "bg-white text-gray-800 hover:bg-gray-50 border border-gray-200"
        : "bg-gray-900 text-white hover:bg-black";

  return (
    <button
      className={`${base} ${styles} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
