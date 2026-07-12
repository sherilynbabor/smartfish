import { useState, useEffect } from "react";

import UploadZone from "../components/Upload/UploadZone";
import VideoPreview from "../components/Upload/VideoPreview";
import FileDetails from "../components/Upload/FileDetails";
import UploadProgress from "../components/Upload/UploadProgress";
import UploadSuccess from "../components/Upload/UploadSuccess";
import SurveyForm from "../components/Upload/SurveyForm";

import api from "../services/api";

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewURL, setPreviewURL] = useState("");

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Validation Errors
  const [errors, setErrors] = useState({});

  // Survey Information
  const [surveyData, setSurveyData] = useState({
    surveyName: "",
    surveyDate: "",
    location: "",
    observer: "",
  });

  useEffect(() => {
    if (!selectedFile) {
      setPreviewURL("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewURL(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setProgress(0);
    setUploadSuccess(false);

    // Clear file validation error
    setErrors((prev) => ({
      ...prev,
      file: "",
    }));
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewURL("");
    setProgress(0);
    setUploadSuccess(false);

    setSurveyData({
      surveyName: "",
      surveyDate: "",
      location: "",
      observer: "",
    });

    setErrors({});
  };

  // Validate Form
  const validateForm = () => {
    const newErrors = {};

    if (!surveyData.surveyName.trim()) {
      newErrors.surveyName = "Survey Name is required.";
    }

    if (!surveyData.surveyDate) {
      newErrors.surveyDate = "Survey Date is required.";
    }

    if (!surveyData.location.trim()) {
      newErrors.location = "Location is required.";
    }

    if (!surveyData.observer.trim()) {
      newErrors.observer = "Observer is required.";
    }

    if (!selectedFile) {
      newErrors.file = "Please select a survey video.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const uploadVideo = async () => {
    if (!validateForm()) return;

    const formData = new FormData();

    formData.append("file", selectedFile);
    formData.append("surveyName", surveyData.surveyName);
    formData.append("surveyDate", surveyData.surveyDate);
    formData.append("location", surveyData.location);
    formData.append("observer", surveyData.observer);

    try {
      setUploading(true);

      const response = await api.post("/upload/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (event) => {
          const percent = Math.round(
            (event.loaded * 100) / event.total
          );

          setProgress(percent);
        },
      });

      console.log(response.data);

      setUploadSuccess(true);

    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-700">
          Upload Survey
        </h1>

        <p className="text-gray-500 mt-2">
          Upload an underwater belt transect survey video for automated fish detection.
        </p>
      </div>

      {/* Survey Information */}
      <SurveyForm
        surveyData={surveyData}
        setSurveyData={setSurveyData}
        errors={errors}
      />

      {/* Upload Zone */}
      {!selectedFile && (
        <>
          <UploadZone onFileSelect={handleFileSelect} />

          {errors.file && (
            <p className="text-red-500 text-sm mt-2">
              {errors.file}
            </p>
          )}
        </>
      )}

      {/* Video Preview */}
      <VideoPreview previewURL={previewURL} />

      {/* File Details */}
      <FileDetails
        file={selectedFile}
        onRemove={removeFile}
        onUpload={uploadVideo}
        uploading={uploading}
      />

      {/* Upload Progress */}
      <UploadProgress progress={progress} />

      {/* Upload Success */}
      <UploadSuccess
        success={uploadSuccess}
        onReset={removeFile}
      />

    </div>
  );
}

export default Upload;