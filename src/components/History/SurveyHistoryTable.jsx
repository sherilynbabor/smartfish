import {
  FaEye,
  FaDownload,
  FaTrash,
} from "react-icons/fa";

function SurveyHistoryTable({ surveys }) {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";

      case "Processing":
        return "bg-yellow-100 text-yellow-700";

      case "Failed":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const viewSurvey = (survey) => {
    alert(`Viewing "${survey.name}" (Backend coming soon)`);
  };

  const downloadSurvey = (survey) => {
    alert(`Downloading "${survey.name}" report`);
  };

  const deleteSurvey = (survey) => {
    const confirmDelete = window.confirm(
      `Delete "${survey.name}"?`
    );

    if (confirmDelete) {
      alert("Delete functionality will be connected to the backend.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

      <div className="px-6 py-5 border-b">
        <h2 className="text-xl font-semibold text-slate-700">
          Survey Records
        </h2>

        <p className="text-gray-500 mt-1">
          List of uploaded survey videos.
        </p>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-6 py-4 text-left">
                Survey Name
              </th>

              <th className="px-6 py-4 text-left">
                Date
              </th>

              <th className="px-6 py-4 text-left">
                Location
              </th>

              <th className="px-6 py-4 text-left">
                Observer
              </th>

              <th className="px-6 py-4 text-center">
                Fish Count
              </th>

              <th className="px-6 py-4 text-center">
                Status
              </th>

              <th className="px-6 py-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {surveys.map((survey) => (

              <tr
                key={survey.id}
                className="border-b hover:bg-slate-50 transition"
              >

                <td className="px-6 py-4 font-medium">
                  {survey.name}
                </td>

                <td className="px-6 py-4">
                  {survey.date}
                </td>

                <td className="px-6 py-4">
                  {survey.location}
                </td>

                <td className="px-6 py-4">
                  {survey.observer}
                </td>

                <td className="px-6 py-4 text-center">
                  {survey.fishCount}
                </td>

                <td className="px-6 py-4 text-center">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                      survey.status
                    )}`}
                  >
                    {survey.status}
                  </span>

                </td>

                <td className="px-6 py-4">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() => viewSurvey(survey)}
                      className="text-blue-600 hover:text-blue-800"
                      title="View Survey"
                    >
                      <FaEye />
                    </button>

                    <button
                      onClick={() => downloadSurvey(survey)}
                      className="text-green-600 hover:text-green-800"
                      title="Download Report"
                    >
                      <FaDownload />
                    </button>

                    <button
                      onClick={() => deleteSurvey(survey)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete Survey"
                    >
                      <FaTrash />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default SurveyHistoryTable;