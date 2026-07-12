import { useState } from "react";

import DetectionSummary from "../components/Detection/DetectionSummary";
import DetectionTable from "../components/Detection/DetectionTable";
import SpeciesChart from "../components/Detection/SpeciesChart";
import ExportResults from "../components/Detection/ExportResults";

function Detection() {
  const [detections] = useState([
    {
      id: 1,
      species: "Parrotfish",
      confidence: 98,
      timestamp: "00:00:12",
    },
    {
      id: 2,
      species: "Butterflyfish",
      confidence: 95,
      timestamp: "00:00:28",
    },
    {
      id: 3,
      species: "Surgeonfish",
      confidence: 94,
      timestamp: "00:00:42",
    },
    {
      id: 4,
      species: "Clownfish",
      confidence: 97,
      timestamp: "00:01:18",
    },
  ]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-slate-700">
          Detection Results
        </h1>

        <p className="text-gray-500 mt-2">
          Fish species detected from the uploaded survey video.
        </p>
      </div>

      <DetectionSummary detections={detections} />

      <SpeciesChart detections={detections} />

      <DetectionTable detections={detections} />

      <ExportResults />

    </div>
  );
}

export default Detection;