import { useState } from "react";

export default function ReportsFilter({ onFilter }) {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    species: "",
    status: "all",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      startDate: "",
      endDate: "",
      species: "",
      status: "all",
    };

    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5 mb-6">
      <h2 className="text-lg font-semibold mb-4">
        Report Filters
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            End Date
          </label>
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Fish Species
          </label>
          <input
            type="text"
            name="species"
            placeholder="e.g. Tilapia"
            value={filters.species}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Detection Status
          </label>

          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="all">All</option>
            <option value="detected">Detected</option>
            <option value="processed">Processed</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="md:col-span-4 flex gap-3 mt-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Apply Filters
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}