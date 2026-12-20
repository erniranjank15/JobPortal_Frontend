export const Alert = ({
  children,
  className = "",
  variant = "info",
  dismissible,
  onDismiss,
}) => {
  const variants = {
    success: "bg-green-50 border-green-200 text-green-800",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
    danger: "bg-red-50 border-red-200 text-red-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };

  const icons = {
    success: "✓",
    warning: "⚠",
    danger: "✕",
    info: "ℹ",
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${variants[variant]} ${className}`}
    >
      <span className="shrink-0 mt-0.5 font-bold">{icons[variant]}</span>
      <p className="leading-relaxed">{children}</p>
      {dismissible && (
        <button
          onClick={onDismiss}
          className="ml-auto shrink-0 mt-0.5 text-current opacity-70 hover:opacity-100 focus:outline-none"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;
