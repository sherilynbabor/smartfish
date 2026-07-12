import { FaSearch, FaCalendarAlt, FaFilter } from "react-icons/fa";

function HistoryFilter() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Survey
          </label>

          <div className="relative">

            <FaSearch className="absolute left-3 top-3.5 text-gray-400" />

            <input
              type="text"
              placeholder="Search survey..."
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

          </div>
        </div>

        {/* Date Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Survey Date
          </label>

          <div className="relative">

            <FaCalendarAlt className="absolute left-3 top-3.5 text-gray-400" />

            <input
              type="date"
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

          </div>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>

          <div className="relative">

            <FaFilter className="absolute left-3 top-3.5 text-gray-400" />

            <select
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option>All</option>
              <option>Completed</option>
              <option>Processing</option>
              <option>Failed</option>
            </select>

          </div>
        </div>

      </div>

    </div>
  );
}

export default HistoryFilter;