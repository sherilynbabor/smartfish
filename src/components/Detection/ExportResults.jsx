import {
  FaFileCsv,
  FaFilePdf,
  FaDownload,
} from "react-icons/fa";

function ExportResults() {

  const exportCSV = () => {
    alert("CSV export will be available after backend integration.");
  };

  const exportPDF = () => {
    alert("PDF export will be available after backend integration.");
  };

  const downloadReport = () => {
    alert("Detection report will be available after backend integration.");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-xl font-semibold text-slate-700 mb-6">
        Export Detection Results
      </h2>

      <p className="text-gray-500 mb-8">
        Download or export the detection results for documentation,
        reporting, or further analysis.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* CSV */}
        <button
          onClick={exportCSV}
          className="flex flex-col items-center justify-center gap-3 border rounded-xl p-8 hover:bg-green-50 transition"
        >
          <FaFileCsv className="text-5xl text-green-600" />

          <h3 className="font-semibold">
            Export CSV
          </h3>

          <p className="text-sm text-gray-500 text-center">
            Export fish detection records as a CSV file.
          </p>
        </button>

        {/* PDF */}
        <button
          onClick={exportPDF}
          className="flex flex-col items-center justify-center gap-3 border rounded-xl p-8 hover:bg-red-50 transition"
        >
          <FaFilePdf className="text-5xl text-red-600" />

          <h3 className="font-semibold">
            Export PDF
          </h3>

          <p className="text-sm text-gray-500 text-center">
            Generate a printable PDF report.
          </p>
        </button>

        {/* Report */}
        <button
          onClick={downloadReport}
          className="flex flex-col items-center justify-center gap-3 border rounded-xl p-8 hover:bg-blue-50 transition"
        >
          <FaDownload className="text-5xl text-blue-600" />

          <h3 className="font-semibold">
            Download Report
          </h3>

          <p className="text-sm text-gray-500 text-center">
            Download the complete SmartFishTrack report.
          </p>
        </button>

      </div>

    </div>
  );
}

export default ExportResults;