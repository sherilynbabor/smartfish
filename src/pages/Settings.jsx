import { useState } from "react";
import {
  FaSave,
  FaMoon,
  FaBell,
  FaServer,
  FaVideo,
} from "react-icons/fa";

function Settings() {
  const [settings, setSettings] = useState({
    backendUrl: "http://127.0.0.1:8000",
    confidence: 0.5,
    notifications: true,
    darkMode: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const saveSettings = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-700">
          Settings
        </h1>

        <p className="text-gray-500">
          Configure SmartFishTrack preferences.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">

        {/* Backend URL */}
        <div>
          <label className="flex items-center gap-2 font-semibold mb-2">
            <FaServer />
            Backend URL
          </label>

          <input
            type="text"
            name="backendUrl"
            value={settings.backendUrl}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Confidence */}
        <div>
          <label className="flex items-center gap-2 font-semibold mb-2">
            <FaVideo />
            Detection Confidence
          </label>

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            name="confidence"
            value={settings.confidence}
            onChange={handleChange}
            className="w-full"
          />

          <p className="mt-2 text-blue-600 font-semibold">
            {settings.confidence}
          </p>
        </div>

        {/* Notifications */}
        <div className="flex justify-between items-center">

          <label className="flex items-center gap-2 font-semibold">
            <FaBell />
            Enable Notifications
          </label>

          <input
            type="checkbox"
            name="notifications"
            checked={settings.notifications}
            onChange={handleChange}
          />

        </div>

        {/* Dark Mode */}
        <div className="flex justify-between items-center">

          <label className="flex items-center gap-2 font-semibold">
            <FaMoon />
            Dark Mode
          </label>

          <input
            type="checkbox"
            name="darkMode"
            checked={settings.darkMode}
            onChange={handleChange}
          />

        </div>

        <button
          onClick={saveSettings}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
        >
          <FaSave />
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default Settings;