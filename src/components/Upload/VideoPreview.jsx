function VideoPreview({ previewURL }) {
  if (!previewURL) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-slate-700 mb-4">
        Video Preview
      </h2>

      <video
        src={previewURL}
        controls
        className="w-full rounded-xl border border-gray-300"
      />

      <p className="mt-3 text-sm text-gray-500">
        Review the selected survey video before uploading.
      </p>
    </div>
  );
}

export default VideoPreview;