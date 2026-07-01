import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { survey: "S1", fish: 245 },
  { survey: "S2", fish: 198 },
  { survey: "S3", fish: 312 },
  { survey: "S4", fish: 281 },
  { survey: "S5", fish: 340 },
];

function FishCountChart() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 h-[400px]">
      <h2 className="text-xl font-semibold text-slate-700 mb-4">
        Fish Count Analytics
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="survey" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="fish"
            fill="#0B5ED7"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default FishCountChart;