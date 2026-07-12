import {
  FaSearch,
  FaEye,
  FaTrash,
  FaDownload,
} from "react-icons/fa";

function History() {
  const surveys = [
    {
      id: 1,
      name: "Reef Survey 001",
      date: "July 10, 2026",
      fish: 2845,
      status: "Completed",
    },
    {
      id: 2,
      name: "Reef Survey 002",
      date: "July 09, 2026",
      fish: 1980,
      status: "Completed",
    },
    {
      id: 3,
      name: "Reef Survey 003",
      date: "July 08, 2026",
      fish: 3256,
      status: "Completed",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-700">
          Survey History
        </h1>

        <p className="text-gray-500 mt-2">
          View all uploaded and processed belt transect surveys.
        </p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-md p-5 mb-6">

        <div className="relative">

          <FaSearch className="absolute left-4 top-3.5 text-gray-400" />

          <input
            type="text"
            placeholder="Search survey..."
            className="w-full border rounded-lg py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="text-left p-4">Survey</th>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Fish Count</th>
              <th className="text-left p-4">Status</th>
              <th className="text-center p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {surveys.map((survey) => (

              <tr
                key={survey.id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4 font-medium">
                  {survey.name}
                </td>

                <td className="p-4">
                  {survey.date}
                </td>

                <td className="p-4">
                  {survey.fish}
                </td>

                <td className="p-4">

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {survey.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button className="text-blue-600 hover:text-blue-800">
                      <FaEye />
                    </button>

                    <button className="text-green-600 hover:text-green-800">
                      <FaDownload />
                    </button>

                    <button className="text-red-600 hover:text-red-800">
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

export default History;