
const Select = ({label,children,...props}) => {
  return (
    <label className="block">
      {label && <div className="text-xs text-gray-600 mb-1">{label}</div>}
      <select
        className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500/30"
        {...props}
      >
        {children}
      </select>
    </label>
  )
}

export default Select
