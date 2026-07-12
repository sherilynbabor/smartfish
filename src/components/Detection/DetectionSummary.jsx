import {
  FaFish,
  FaListAlt,
  FaBullseye,
  FaClock,
} from "react-icons/fa";

function DetectionSummary({ detections }) {
  const totalFish = detections.length;

  const uniqueSpecies = new Set(
    detections.map((item) => item.species)
  ).size;

  const averageConfidence =
    detections.length > 0
      ? (
          detections.reduce(
            (sum, item) => sum + item.confidence,
            0
          ) / detections.length
        ).toFixed(1)
      : 0;

  const duration =
    detections.length > 0
      ? detections[detections.length - 1].timestamp
      : "--:--:--";

  const cards = [
    {
      title: "Total Detections",
      value: totalFish,
      icon: <FaFish />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Species Found",
      value: uniqueSpecies,
      icon: <FaListAlt />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Avg. Confidence",
      value: `${averageConfidence}%`,
      icon: <FaBullseye />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Last Detection",
      value: duration,
      icon: <FaClock />,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-2xl shadow-md p-6"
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

export default DetectionSummary;