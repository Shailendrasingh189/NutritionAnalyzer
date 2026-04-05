
const StatCard = ({title, value, sub}) => {
  return (
    <div>
       <div className="bg-white rounded-lg shadow-card px-4 py-3 border border-gray-100">
      <div className="text-xs text-gray-500">{title}</div>
      <div className="text-xl font-semibold text-gray-900 mt-1">{value}</div>
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
    </div>
    </div>
  )
}

export default StatCard
