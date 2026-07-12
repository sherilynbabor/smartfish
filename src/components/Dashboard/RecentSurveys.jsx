import { useEffect, useState } from "react";
import { getRecentSurveys } from "../../services/historyService";

function RecentSurveys() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSurveys();
  }, []);

  const loadSurveys = async () => {
    try {
      const data = await getRecentSurveys();
      setSurveys(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-semibold mb-6">
        Recent Surveys
      </h2>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : surveys.length === 0 ? (
        <p className="text-gray-500">
          No surveys available.
        </p>
      ) : (
        <table className="w-full">

          <thead className="border-b">

            <tr>
              <th className="text-left py-3">Survey</th>
              <th className="text-left py-3">Date</th>
              <th className="text-left py-3">Fish</th>
            </tr>

          </thead>

          <tbody>

            {surveys.map((survey) => (

              <tr
                key={survey.id}
                className="border-b"
              >
                <td className="py-3">
                  {survey.name}
                </td>

                <td>
                  {survey.date}
                </td>

                <td>
                  {survey.fish_count}
                </td>

              </tr>

            ))}

          </tbody>

        </table>
      )}

    </div>
  );
}

export default RecentSurveys;