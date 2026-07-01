function DashboardCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition">
      <div>
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <p className="text-3xl font-bold mt-2">{value}</p>
      </div>

      <div className={`text-4xl ${color}`}>
        {icon}
      </div>
    </div>
  );
}

export default DashboardCard;