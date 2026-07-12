import {
  FaClipboardList,
  FaVideo,
  FaFish,
  FaBullseye,
} from "react-icons/fa";

function StatisticsCards({ statistics }) {
  const cards = [
    {
      title: "Total Surveys",
      value: statistics.totalSurveys,
      icon: <FaClipboardList />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Videos Processed",
      value: statistics.videosProcessed,
      icon: <FaVideo />,
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      title: "Fish Counted",
      value: statistics.fishCount.toLocaleString(),
      icon: <FaFish />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Accuracy",
      value: `${statistics.accuracy}%`,
      icon: <FaBullseye />,
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between">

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

export default StatisticsCards;