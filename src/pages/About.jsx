import {
  FaFish,
  FaBullseye,
  FaLaptopCode,
  FaDatabase,
  FaBrain,
  FaGithub,
} from "react-icons/fa";

function About() {
  return (
    <div className="max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-700">
          About SmartFishTrack
        </h1>

        <p className="text-gray-500 mt-2">
          Deep Learning-Based System for Automated Fish Counting in Open Sea Belt Transect Surveys
        </p>
      </div>

      {/* Project Overview */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">

        <div className="flex items-center gap-4 mb-6">

          <FaFish className="text-5xl text-blue-600" />

          <h2 className="text-2xl font-bold">
            SmartFishTrack
          </h2>

        </div>

        <p className="text-gray-600 leading-8">
          SmartFishTrack is a web-based application developed to automate
          fish counting from underwater belt transect survey videos using
          Artificial Intelligence and Deep Learning. The system minimizes
          manual counting, improves efficiency, and provides accurate
          statistics for marine biodiversity monitoring.
        </p>

      </div>

      {/* Objectives */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">

        <h2 className="flex items-center gap-3 text-2xl font-bold mb-6">
          <FaBullseye className="text-green-600" />
          Objectives
        </h2>

        <ul className="space-y-3 list-disc ml-6 text-gray-600">

          <li>Automate fish counting using Deep Learning.</li>

          <li>Reduce manual effort during marine surveys.</li>

          <li>Provide real-time fish count statistics.</li>

          <li>Generate downloadable survey reports.</li>

          <li>Support marine biodiversity conservation.</li>

        </ul>

      </div>

      {/* Technologies */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="flex items-center gap-2 text-xl font-bold mb-4">
            <FaLaptopCode className="text-blue-500" />
            Frontend
          </h2>

          <ul className="space-y-2 text-gray-600">
            <li>React.js</li>
            <li>Vite</li>
            <li>Tailwind CSS</li>
            <li>React Router</li>
            <li>Recharts</li>
          </ul>

        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="flex items-center gap-2 text-xl font-bold mb-4">
            <FaDatabase className="text-green-600" />
            Backend
          </h2>

          <ul className="space-y-2 text-gray-600">
            <li>FastAPI</li>
            <li>Python</li>
            <li>SQLAlchemy</li>
            <li>SQLite / PostgreSQL</li>
            <li>REST API</li>
          </ul>

        </div>

      </div>

      {/* AI */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">

        <h2 className="flex items-center gap-3 text-2xl font-bold mb-6">
          <FaBrain className="text-purple-600" />
          Artificial Intelligence
        </h2>

        <p className="text-gray-600 leading-8">
          SmartFishTrack uses YOLO (You Only Look Once) object detection
          models together with OpenCV to detect and count fish appearing
          in underwater belt transect survey videos.
        </p>

      </div>

      {/* Footer */}
      <div className="bg-blue-700 text-white rounded-xl p-8">

        <h2 className="text-2xl font-bold mb-3">
          Capstone Project
        </h2>

        <p>
          Bachelor of Science in Information Technology
        </p>

        <p className="mt-2">
          Version 1.0.0
        </p>

        <div className="mt-6 flex items-center gap-2">
          <FaGithub />
          SmartFishTrack
        </div>

      </div>

    </div>
  );
}

export default About;