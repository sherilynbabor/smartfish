import {
  FaBell,
  FaUserCircle,
  FaSearch
} from "react-icons/fa";

function Navbar() {
  return (
    <header className="bg-white shadow-sm h-16 px-6 flex items-center justify-between">

      {/* Left */}
      <h1 className="text-2xl font-bold text-slate-700">
        SmartFishTrack
      </h1>

      {/* Center */}
      <div className="relative w-96">

        <FaSearch className="absolute left-3 top-3 text-gray-400" />

        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        <button className="text-xl text-gray-600 hover:text-blue-600">
          <FaBell />
        </button>

        <button className="text-3xl text-gray-600 hover:text-blue-600">
          <FaUserCircle />
        </button>

      </div>

    </header>
  );
}

export default Navbar;