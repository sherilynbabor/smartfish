import { FaCheckCircle, FaRedo } from "react-icons/fa";

function UploadSuccess({ success, onReset }) {
  if (!success) return null;

  return (
    <div className="bg-green-50 border border-green-200 rounded-2xl p-6 shadow">

      <div className="flex items-start gap-4">

        <FaCheckCircle className="text-5xl text-green-600 mt-1" />

        <div className="flex-1">

          <h2 className="text-2xl font-bold text-green-700">
            Upload Successful
          </h2>

          <p className="text-green-600 mt-2">
            Your survey video has been uploaded successfully and is ready for processing.
          </p>

          <button
            onClick={onReset}
            className="mt-6 flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition"
          >
            <FaRedo />
            Upload Another Video
          </button>

        </div>

      </div>

    </div>
  );
}

export default UploadSuccess;