import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function SpeciesChart({ detections }) {
  // Count each species
  const speciesCounts = detections.reduce((acc, fish) => {
    acc[fish.species] = (acc[fish.species] || 0) + 1;
    return acc;
  }, {});

  // Convert object to chart data
  const data = Object.keys(speciesCounts).map((species) => ({
    species,
    count: speciesCounts[species],
  }));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-xl font-semibold text-slate-700 mb-6">
        Fish Species Distribution
      </h2>

      <div className="h-96">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="species" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar
              dataKey="count"
              radius={[8, 8, 0, 0]}
              fill="#2563eb"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default SpeciesChart;