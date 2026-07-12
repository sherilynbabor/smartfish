import { useRef } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";

function UploadZone({ onFileSelect }) {
  const fileInputRef = useRef(null);

  const validateFile = (file) => {
    if (!file) return;

    // Check file type
    if (!file.type.startsWith("video/")) {
      alert("Please select a valid video file.");
      return;
    }

    // Maximum file size: 500 MB
    const maxSize = 500 * 1024 * 1024;

    if (file.size > maxSize) {
      alert("Maximum file size is 500 MB.");
      return;
    }

    onFileSelect(file);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    validateFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();

    const file = event.dataTransfer.files[0];
    validateFile(file);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={() => fileInputRef.current.click()}
      className="
        bg-white
        border-2
        border-dashed
        border-blue-400
        rounded-2xl
        p-12
        text-center
        cursor-pointer
        hover:bg-blue-50
        transition
      "
    >
      <FaCloudUploadAlt className="mx-auto text-7xl text-blue-500 mb-6" />

      <h2 className="text-2xl font-bold text-slate-700">
        Drag & Drop Survey Video
      </h2>

      <p className="text-gray-500 mt-3">
        or click anywhere to browse
      </p>

      <div className="mt-6 text-sm text-gray-400 space-y-1">
        <p>Supported formats: MP4, AVI, MOV, MKV</p>
        <p>Maximum file size: 500 MB</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

export default UploadZone;