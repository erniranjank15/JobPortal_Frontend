export const EmptyState = ({
  icon = "📭",
  title = "No data available",
  description = "",
  action,
  className = "",
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center flex flex-col items-center gap-3 ${className}`}
    >
      <span className="text-4xl">{icon}</span>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {description && (
        <p className="text-gray-500 text-sm max-w-xs">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
