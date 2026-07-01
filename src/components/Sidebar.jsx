import { NavLink } from "react-router-dom";
import {
  FaChartPie,
  FaUpload,
  FaFish,
  FaHistory,
  FaChartBar,
  FaFileAlt,
  FaCog,
  FaInfoCircle,
} from "react-icons/fa";

const menuItems = [
  { name: "Dashboard", path: "/", icon: <FaChartPie /> },
  { name: "Upload Survey", path: "/upload", icon: <FaUpload /> },
  { name: "Detection Results", path: "/detection", icon: <FaFish /> },
  { name: "Survey History", path: "/history", icon: <FaHistory /> },
  { name: "Statistics", path: "/statistics", icon: <FaChartBar /> },
  { name: "Reports", path: "/reports", icon: <FaFileAlt /> },
  { name: "Settings", path: "/settings", icon: <FaCog /> },
  { name: "About", path: "/about", icon: <FaInfoCircle /> },
];

function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-[#062A4D] text-white flex flex-col shadow-lg">

      {/* Logo */}
      <div className="flex flex-col items-center py-8 border-b border-blue-900">
        <img
          src="/logo.png"
          alt="SmartFishTrack"
          className="w-20 h-20 object-contain"
        />

        <h1 className="mt-3 text-xl font-bold">
          SmartFishTrack
        </h1>

        <p className="text-sm text-blue-200">
          Prototype 2
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-4 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-blue-700 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-blue-900 p-4 text-xs text-blue-300 text-center">
        Version 1.0.0
      </div>

    </aside>
  );
}

export default Sidebar;