import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

export default function ReportsChart({ reports = [] }) {
  // Monthly detection summary
  const monthlyData = reports.reduce((acc, report) => {
    const month = new Date(report.created_at).toLocaleString(
      "default",
      { month: "short" }
    );

    const existing = acc.find(
      (item) => item.month === month
    );

    if (existing) {
      existing.count += report.fish_count || 0;
    } else {
      acc.push({
        month,
        count: report.fish_count || 0,
      });
    }

    return acc;
  }, []);

  // Species distribution
  const speciesData = reports.reduce((acc, report) => {
    const species = report.species || "Unknown";

    const existing = acc.find(
      (item) => item.name === species
    );

    if (existing) {
      existing.value++;
    } else {
      acc.push({
        name: species,
        value: 1,
      });
    }

    return acc;
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

      {/* Monthly Detection Chart */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h2 className="text-lg font-semibold mb-4">
          Monthly Fish Detection
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />
            <YAxis />

            <Tooltip />
            <Legend />

            <Bar
              dataKey="count"
              name="Fish Count"
              fill="#2563eb"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>


      {/* Species Distribution */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h2 className="text-lg font-semibold mb-4">
          Species Distribution
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>

            <Pie
              data={speciesData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {speciesData.map((entry, index) => (
                <Cell key={index} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />

          </PieChart>
        </ResponsiveContainer>
      </div>


      {/* Confidence Trend */}
      <div className="bg-white rounded-xl shadow-md p-5 lg:col-span-2">

        <h2 className="text-lg font-semibold mb-4">
          Detection Confidence Trend
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={reports}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="created_at"
              tickFormatter={(value) =>
                new Date(value).toLocaleDateString()
              }
            />

            <YAxis
              domain={[0, 1]}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="confidence"
              name="Confidence"
              stroke="#16a34a"
              strokeWidth={3}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}