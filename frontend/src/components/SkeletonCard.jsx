const SkeletonCard = ({ className = "" }) => {
  return (
    <div
      className={`animate-pulse rounded-lg border border-gray-100 bg-white p-4 shadow-card ${className}`}
    >
      <div className="h-4 w-32 bg-gray-200 rounded" />
      <div className="h-3 w-48 bg-gray-100 rounded mt-3" />
      <div className="h-3 w-24 bg-gray-100 rounded mt-2" />
    </div>
  );
};

export default SkeletonCard;
