const surveys = [
  {
    id: "SFT-001",
    date: "2026-06-20",
    video: "reef_survey_01.mp4",
    fish: 245,
    status: "Completed",
  },
  {
    id: "SFT-002",
    date: "2026-06-22",
    video: "reef_survey_02.mp4",
    fish: 198,
    status: "Completed",
  },
  {
    id: "SFT-003",
    date: "2026-06-24",
    video: "reef_survey_03.mp4",
    fish: 312,
    status: "Processing",
  },
];

function RecentSurveys() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-semibold text-slate-700 mb-4">
        Recent Surveys
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left text-gray-600">
            <th className="py-3">Survey ID</th>
            <th>Video</th>
            <th>Date</th>
            <th>Fish Count</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {surveys.map((survey) => (
            <tr
              key={survey.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="py-3 font-medium">{survey.id}</td>
              <td>{survey.video}</td>
              <td>{survey.date}</td>
              <td>{survey.fish}</td>
              <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    survey.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {survey.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentSurveys;