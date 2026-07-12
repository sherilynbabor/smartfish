import { useEffect, useState } from "react";

import DashboardCard from "../components/Dashboard/DashboardCard";
import RecentSurveys from "../components/Dashboard/RecentSurveys";
import FishCountChart from "../components/Dashboard/FishCountChart";

import { getDashboardStatistics } from "../services/dashboardService";

import {
  FaFish,
  FaVideo,
  FaChartLine,
  FaClipboardList,
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    total_surveys: 0,
    total_videos: 0,
    total_fish: 0,
    accuracy: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboardStatistics();
      setStats(data);
    } catch (error) {
      console.error("Failed to load dashboard statistics:", error);
    } finally {
      setLoading(false);
    }
  };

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
          value={loading ? "..." : stats.total_surveys}
          icon={<FaClipboardList />}
          color="text-blue-500"
        />

        <DashboardCard
          title="Videos Processed"
          value={loading ? "..." : stats.total_videos}
          icon={<FaVideo />}
          color="text-green-500"
        />

        <DashboardCard
          title="Fish Counted"
          value={loading ? "..." : stats.total_fish}
          icon={<FaFish />}
          color="text-cyan-500"
        />

        <DashboardCard
          title="Accuracy"
          value={loading ? "..." : `${stats.accuracy}%`}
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