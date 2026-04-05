import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b"];

const MacroPie = ({data}) => {
  return (
    <div className="bg-white rounded-lg shadow-card border border-gray-100 p-4">
      <div className="text-sm font-semibold text-gray-900 mb-2">Macronutrient Breakdown</div>
      <div className={`h-[260px]`}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} label>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default MacroPie
