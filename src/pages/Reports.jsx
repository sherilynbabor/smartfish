import { useState } from "react";

import ReportsSummary from "../components/Reports/ReportsSummary";
import ReportsFilter from "../components/Reports/ReportsFilter";
import ReportsTable from "../components/Reports/ReportsTable";

function Reports() {
  const [reports] = useState([
    {
      id: 1,
      survey: "Talisay Reef Survey",
      date: "2026-07-01",
      location: "Batangas",
      format: "PDF",
      status: "Ready",
    },
    {
      id: 2,
      survey: "Coral Garden Survey",
      date: "2026-07-03",
      location: "Anilao",
      format: "PDF",
      status: "Ready",
    },
    {
      id: 3,
      survey: "Marine Sanctuary",
      date: "2026-07-05",
      location: "Mindoro",
      format: "PDF",
      status: "Generating",
    },
  ]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-slate-700">
          Reports
        </h1>

        <p className="text-gray-500 mt-2">
          Generate, manage, and download survey reports.
        </p>
      </div>

      <ReportsSummary reports={reports} />

      <ReportsFilter />

      <ReportsTable reports={reports} />

    </div>
  );
}

export default Reports;import { useState } from "react";

import ReportsSummary from "../components/Reports/ReportsSummary";
import ReportsFilter from "../components/Reports/ReportsFilter";
import ReportsTable from "../components/Reports/ReportsTable";

function Reports() {
  const [allReports] = useState([
    {
      id: 1,
      survey: "Talisay Reef Survey",
      date: "2026-07-01",
      location: "Batangas",
      format: "PDF",
      status: "Ready",
    },
    {
      id: 2,
      survey: "Coral Garden Survey",
      date: "2026-07-03",
      location: "Anilao",
      format: "PDF",
      status: "Ready",
    },
    {
      id: 3,
      survey: "Marine Sanctuary",
      date: "2026-07-05",
      location: "Mindoro",
      format: "PDF",
      status: "Generating",
    },
  ]);

  const [reports, setReports] = useState(allReports);


  const handleFilter = (filters) => {
    let filtered = [...allReports];

    if (filters.startDate) {
      filtered = filtered.filter(
        (report) =>
          report.date >= filters.startDate
      );
    }

    if (filters.endDate) {
      filtered = filtered.filter(
        (report) =>
          report.date <= filters.endDate
      );
    }

    if (filters.status !== "all") {
      filtered = filtered.filter(
        (report) =>
          report.status.toLowerCase() ===
          filters.status.toLowerCase()
      );
    }

    if (filters.species) {
      filtered = filtered.filter(
        (report) =>
          report.survey
            .toLowerCase()
            .includes(filters.species.toLowerCase())
      );
    }

    setReports(filtered);
  };


  return (
    <div className="max-w-7xl mx-auto space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-slate-700">
          Reports
        </h1>

        <p className="text-gray-500 mt-2">
          Generate, manage, and download survey reports.
        </p>
      </div>


      <ReportsSummary reports={reports} />


      <ReportsFilter
        onFilter={handleFilter}
      />


      <ReportsTable
        reports={reports}
      />

    </div>
  );
}

export default Reports;