export default function ReportsTable({ reports = [] }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">
          Survey Reports
        </h2>

        <span className="text-sm text-gray-500">
          {reports.length} reports
        </span>
      </div>


      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">

          <thead>
            <tr className="border-b bg-gray-50">

              <th className="px-4 py-3">
                Survey Name
              </th>

              <th className="px-4 py-3">
                Date
              </th>

              <th className="px-4 py-3">
                Location
              </th>

              <th className="px-4 py-3">
                Format
              </th>

              <th className="px-4 py-3">
                Status
              </th>

              <th className="px-4 py-3">
                Action
              </th>

            </tr>
          </thead>


          <tbody>

            {reports.length === 0 ? (

              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-500"
                >
                  No reports available
                </td>
              </tr>

            ) : (

              reports.map((report) => (

                <tr
                  key={report.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-4 py-3 font-medium">
                    {report.survey}
                  </td>


                  <td className="px-4 py-3">
                    {new Date(
                      report.date
                    ).toLocaleDateString()}
                  </td>


                  <td className="px-4 py-3">
                    {report.location}
                  </td>


                  <td className="px-4 py-3">
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs">
                      {report.format}
                    </span>
                  </td>


                  <td className="px-4 py-3">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        report.status === "Ready"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {report.status}
                    </span>

                  </td>


                  <td className="px-4 py-3">

                    {report.status === "Ready" ? (

                      <button
                        className="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-blue-700"
                      >
                        Download
                      </button>

                    ) : (

                      <button
                        disabled
                        className="bg-gray-200 text-gray-500 px-3 py-1 rounded-lg text-xs"
                      >
                        Processing
                      </button>

                    )}

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>
      </div>

    </div>
  );
}