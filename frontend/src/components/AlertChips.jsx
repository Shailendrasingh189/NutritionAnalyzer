const AlertChips = ({ items = [] }) => {
  return (
    <div className="flex gap-3 flex-wrap">
      {items.map((t) => (
        <div
          key={t}
          className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 rounded-md px-3 py-2 text-sm"
        >
          <span>⚠</span>
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
};

export default AlertChips;
