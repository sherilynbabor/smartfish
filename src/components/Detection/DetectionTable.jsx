function DetectionTable({ detections }) {
  const getBadge = (confidence) => {
    if (confidence >= 95) {
      return "bg-green-100 text-green-700";
    }

    if (confidence >= 80) {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  };

  const getStatus = (confidence) => {
    if (confidence >= 95) {
      return "High";
    }

    if (confidence >= 80) {
      return "Medium";
    }

    return "Low";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

      <div className="px-6 py-5 border-b">
        <h2 className="text-xl font-semibold text-slate-700">
          Detection Results
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          List of fish detected from the uploaded survey video.
        </p>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-6 py-4 text-left">
                #
              </th>

              <th className="px-6 py-4 text-left">
                Species
              </th>

              <th className="px-6 py-4 text-left">
                Confidence
              </th>

              <th className="px-6 py-4 text-left">
                Timestamp
              </th>

              <th className="px-6 py-4 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {detections.map((fish) => (

              <tr
                key={fish.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="px-6 py-4">
                  {fish.id}
                </td>

                <td className="px-6 py-4 font-medium">
                  {fish.species}
                </td>

                <td className="px-6 py-4">
                  {fish.confidence}%
                </td>

                <td className="px-6 py-4">
                  {fish.timestamp}
                </td>

                <td className="px-6 py-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getBadge(
                      fish.confidence
                    )}`}
                  >
                    {getStatus(fish.confidence)}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default DetectionTable;