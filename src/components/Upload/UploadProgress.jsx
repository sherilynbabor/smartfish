function UploadProgress({ progress }) {
  if (progress <= 0 || progress >= 100) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="font-semibold text-slate-700 mb-3">
        Upload Progress
      </h2>

      <div className="w-full bg-gray-200 rounded-full h-4">

        <div
          className="bg-blue-600 h-4 rounded-full transition-all duration-300"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      <p className="text-center mt-3 text-blue-600 font-semibold">
        {progress}%
      </p>

    </div>
  );
}

export default UploadProgress;