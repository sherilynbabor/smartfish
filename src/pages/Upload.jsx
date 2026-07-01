import { useState } from "react";
import { FaCloudUploadAlt, FaVideo } from "react-icons/fa";

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <div className="max-w-5xl mx-auto">

      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-700">
          Upload Survey
        </h1>

        <p className="text-gray-500">
          Upload an underwater belt transect survey video for fish detection.
        </p>
      </div>

      {/* Upload Card */}
      <div className="bg-white rounded-xl shadow-md p-8">

        <label
          htmlFor="videoUpload"
          className="border-2 border-dashed border-blue-400 rounded-xl h-72 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition"
        >

          <FaCloudUploadAlt className="text-6xl text-blue-600 mb-4" />

          <h2 className="text-xl font-semibold">
            Drag & Drop Video Here
          </h2>

          <p className="text-gray-500 mt-2">
            or click to browse
          </p>

          <input
            id="videoUpload"
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>

        {/* File Details */}
        {selectedFile && (
          <div className="mt-8 border rounded-lg p-4">

            <div className="flex items-center gap-3">

              <FaVideo className="text-blue-600 text-3xl" />

              <div>

                <h3 className="font-semibold">
                  {selectedFile.name}
                </h3>

                <p className="text-gray-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>

              </div>

            </div>

            <button
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              Upload Video
            </button>

          </div>
        )}

      </div>

    </div>
  );
}

export default Upload;