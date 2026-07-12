import { FaFileVideo } from "react-icons/fa";

function FileDetails({ file }) {
  if (!file) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-xl font-semibold text-slate-700 mb-6">
        File Information
      </h2>

      <div className="flex items-center gap-5">

        <div className="bg-blue-100 p-4 rounded-full">
          <FaFileVideo className="text-3xl text-blue-600" />
        </div>

        <div>

          <p className="font-bold text-lg">
            {file.name}
          </p>

          <p className="text-gray-500">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>

          <p className="text-gray-500">
            {file.type}
          </p>

        </div>

      </div>

    </div>
  );
}

export default FileDetails;