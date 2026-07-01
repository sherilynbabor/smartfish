import DashboardCard from "../components/DashboardCard";
import RecentSurveys from "../components/RecentSurveys";
import FishCountChart from "../components/FishCountChart";

import {
  FaFish,
  FaVideo,
  FaChartLine,
  FaClipboardList,
} from "react-icons/fa";

function Dashboard() {
  return (
    <div>
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-700">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome to SmartFishTrack
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Surveys"
          value="24"
          icon={<FaClipboardList />}
          color="text-blue-500"
        />

        <DashboardCard
          title="Videos Processed"
          value="31"
          icon={<FaVideo />}
          color="text-green-500"
        />

        <DashboardCard
          title="Fish Counted"
          value="2,845"
          icon={<FaFish />}
          color="text-cyan-500"
        />

        <DashboardCard
          title="Accuracy"
          value="96.8%"
          icon={<FaChartLine />}
          color="text-yellow-500"
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <RecentSurveys />
        <FishCountChart />
      </div>
    </div>
  );
}

export default Dashboard;