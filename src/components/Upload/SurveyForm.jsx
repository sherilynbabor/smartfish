import { FaMapMarkerAlt, FaCalendarAlt, FaUser } from "react-icons/fa";

function SurveyForm({ surveyData, setSurveyData }) {
  const handleChange = (e) => {
    setSurveyData({
      ...surveyData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-semibold text-slate-700 mb-6">
        Survey Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Survey Name */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Survey Name
          </label>

          <input
            type="text"
            name="surveyName"
            value={surveyData.surveyName}
            onChange={handleChange}
            placeholder="e.g. Talisay Reef Survey"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Survey Date */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            <FaCalendarAlt className="inline mr-2" />
            Survey Date
          </label>

          <input
            type="date"
            name="surveyDate"
            value={surveyData.surveyDate}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            <FaMapMarkerAlt className="inline mr-2" />
            Location
          </label>

          <input
            type="text"
            name="location"
            value={surveyData.location}
            onChange={handleChange}
            placeholder="Survey Location"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Observer */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            <FaUser className="inline mr-2" />
            Observer
          </label>

          <input
            type="text"
            name="observer"
            value={surveyData.observer}
            onChange={handleChange}
            placeholder="Observer Name"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

      </div>
    </div>
  );
}

export default SurveyForm;