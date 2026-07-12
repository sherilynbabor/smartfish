import StatisticsCards from "../components/Statistics/StatisticsCards";
import SpeciesBarChart from "../components/Statistics/SpeciesBarChart";
import SpeciesPieChart from "../components/Statistics/SpeciesPieChart";
import SurveyTrendChart from "../components/Statistics/SurveyTrendChart";

function Statistics() {
  const statistics = {
    totalSurveys: 24,
    videosProcessed: 31,
    fishCount: 2845,
    accuracy: 96.8,
  };

  const monthlyData = [
    { month: "Jan", fish: 540 },
    { month: "Feb", fish: 720 },
    { month: "Mar", fish: 960 },
    { month: "Apr", fish: 810 },
    { month: "May", fish: 1250 },
    { month: "Jun", fish: 1420 },
  ];

  const speciesData = [
    { name: "Reef Fish", value: 65 },
    { name: "Butterfly Fish", value: 20 },
    { name: "Parrot Fish", value: 15 },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-700">
          Statistics
        </h1>

        <p className="text-gray-500 mt-2">
          Overview of SmartFishTrack survey analytics.
        </p>
      </div>

      {/* Summary Cards */}
      <StatisticsCards statistics={statistics} />

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8">

        <SpeciesBarChart data={monthlyData} />

        <SpeciesPieChart data={speciesData} />

      </div>

      {/* Survey Trend */}
      <SurveyTrendChart data={monthlyData} />

    </div>
  );
}

export default Statistics;