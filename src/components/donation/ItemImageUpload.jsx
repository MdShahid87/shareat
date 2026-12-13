/**
 * Collects and previews allowed item images before the donation form submits them to local demo storage.
 */
import { useEffect, useMemo, useState } from "react";
import { ImagePlus, X } from "lucide-react";

// Define the image formats accepted by the upload component.
const types = new Set(["image/jpeg", "image/png", "image/webp"]);
export default function ItemImageUpload({
  files = [],
  onChange,
  maxFiles = 5,
  maxBytes = 10 * 1024 * 1024,
  disabled = false,
}) {
  const [error, setError] = useState("");
  const previews = useMemo(
    () => files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [files],
  );
  useEffect(
    () => () => previews.forEach((item) => URL.revokeObjectURL(item.url)),
    [previews],
  );

  // Handle image selection and validate the selected files.
  function selectFiles(event) {
    setError("");
    const added = Array.from(event.target.files || []);

    // Check whether all selected files have an allowed image format.
    if (added.some((file) => !types.has(file.type))) {
      setError("Use JPG, PNG, or WebP images.");
      event.target.value = "";
      return;
    }
    // Check whether any selected image exceeds the maximum file size.
    if (added.some((file) => file.size > maxBytes)) {
      setError(
        `Each image must be ${Math.round(maxBytes / 1024 / 1024)} MB or smaller.`,
      );
      event.target.value = "";
      return;
    }
    // Prevent the donor from selecting more than the allowed number of images.
    if (files.length + added.length > maxFiles) {
      setError(`Choose no more than ${maxFiles} images.`);
      event.target.value = "";
      return;
    }
    onChange?.([...files, ...added]);
    event.target.value = "";
  }
  return (
    <div>
      <label
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-6 text-center hover:border-green-400 hover:bg-green-50 ${disabled ? "pointer-events-none opacity-60" : ""}`}
      >
        <ImagePlus className="text-green-800" size={22} />
        <span className="mt-2 text-sm font-semibold text-gray-800">
          Add item photos
        </span>
        <span className="mt-1 text-xs text-gray-500">
          JPG, PNG, or WebP · up to {maxFiles} files
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          disabled={disabled || files.length >= maxFiles}
          onChange={selectFiles}
        />
      </label>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {previews.length > 0 && (
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {previews.map(({ file, url }, index) => (
            <li
              key={`${file.name}-${file.lastModified}-${index}`}
              className="relative overflow-hidden rounded-lg border border-gray-200"
            >
              <img
                src={url}
                alt={`Selected item ${index + 1}: ${file.name}`}
                className="h-28 w-full object-cover"
              />
              <div className="flex items-center justify-between gap-2 p-2">
                <span className="truncate text-xs text-gray-600">
                  {file.name}
                </span>
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={`Remove ${file.name}`}
                  onClick={() =>
                    onChange?.(
                      files.filter((_, fileIndex) => fileIndex !== index),
                    )
                  }
                  className="rounded p-1 text-gray-500 hover:bg-red-50 hover:text-red-700"
                >
                  <X size={15} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
