import React from "react";

interface ImageUploadProps {
  images: { id: string; src: string }[]; // Current images to display
  onImageAdd: (image: string, file: File) => void; // Add image callback
  onImageRemove: (id: string) => void; // Remove image callback
}

const ImageUploader: React.FC<ImageUploadProps> = ({
  images,
  onImageAdd,
  onImageRemove,
}) => {
  // Handle file selection and reading
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      const file = e.target.files[0];

      if (!allowedTypes.includes(file.type)) {
        alert("Only JPG, JPEG, and PNG files are allowed.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageAdd(event.target.result as string, file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        id="imageContainer"
        className="grid grid-cols-3 gap-4 md:gap-6 p-4 md:p-10 border border-2 border-black rounded-lg w-64 md:w-96 aspect-square overflow-y-auto"
      >
        {images.map((image) => (
          <div key={image.id} className="relative group">
            <img
              src={image.src}
              alt="Uploaded preview"
              className="w-full h-full object-cover rounded-md"
            />
            <button
              onClick={() => onImageRemove(image.id)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <label
        htmlFor="imageUpload"
        className="mt-4 cursor-pointer border border-2 border-slate-500 bg-slate-300 hover:bg-slate-400 rounded-lg p-2 shadow-md text-center"
      >
        Upload Image
        <input
          id="imageUpload"
          type="file"
          accept="image/jpeg, image/png, image/jpg"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};

export default ImageUploader;
