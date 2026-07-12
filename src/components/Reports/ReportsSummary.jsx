import {
  FaFilePdf,
  FaCheckCircle,
  FaSpinner,
  FaDownload,
} from "react-icons/fa";

function ReportsSummary({ reports }) {

  const ready = reports.filter(
    report => report.status === "Ready"
  ).length;

  const generating = reports.filter(
    report => report.status === "Generating"
  ).length;

  const cards = [
    {
      title: "Total Reports",
      value: reports.length,
      icon: <FaFilePdf />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Ready",
      value: ready,
      icon: <FaCheckCircle />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Generating",
      value: generating,
      icon: <FaSpinner />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Downloads",
      value: 48,
      icon: <FaDownload />,
      color: "bg-cyan-100 text-cyan-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {cards.map((card) => (

        <div
          key={card.title}
          className="bg-white rounded-2xl shadow-lg p-6"
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500 text-sm">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold text-slate-700 mt-2">
                {card.value}
              </h2>

            </div>

            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${card.color}`}
            >
              {card.icon}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default ReportsSummary;