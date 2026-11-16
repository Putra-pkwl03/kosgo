'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';

const MAX_IMAGES = 6;

export default function ImageUploader({
  images,
  onImagesChange,
  onUploadingChange,
  disabled = false,
}) {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  const uploadFiles = async (files) => {
    setError('');
    if (images.length + files.length > MAX_IMAGES) {
      setError(`Maksimal ${MAX_IMAGES} foto untuk satu kos.`);
      return;
    }

    setIsUploading(true);
    onUploadingChange(true);

    try {
      for (const file of files) {
        const body = new FormData();
        body.set('file', file);

        const response = await fetch('/api/uploads/cloudinary', {
          method: 'POST',
          body,
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Foto gagal diunggah.');
        }

        onImagesChange((current) => [...current, result.image]);
      }
    } catch (uploadError) {
      setError(uploadError.message || 'Foto gagal diunggah. Silakan coba lagi.');
    } finally {
      setIsUploading(false);
      onUploadingChange(false);
    }
  };

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    await uploadFiles(files);
  };

  const handleDrop = async (event) => {
    event.preventDefault();
    setIsDragging(false);
    await uploadFiles(Array.from(event.dataTransfer.files || []));
  };

  const removeImage = (publicId) => {
    onImagesChange((current) => current.filter((image) => image.publicId !== publicId));
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={`rounded-2xl border-2 border-dashed px-4 py-8 text-center transition ${
          isDragging
            ? 'border-[#00a79d] bg-emerald-50'
            : 'border-slate-300 bg-slate-50 hover:border-[#00a79d]'
        }`}
      >
        <ImagePlus className="mx-auto mb-2 h-8 w-8 text-[#00a79d]" />
        <p className="text-sm font-semibold text-slate-800">
          {isUploading ? 'Mengunggah foto...' : 'Tarik foto ke sini'}
        </p>
        <p className="mt-1 text-xs text-slate-500">JPG, PNG, atau WebP, maksimal 5 MB per foto.</p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || isUploading || images.length >= MAX_IMAGES}
          className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Pilih file
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          disabled={disabled || isUploading || images.length >= MAX_IMAGES}
          onChange={handleFileChange}
          className="sr-only"
        />
      </div>

      {isUploading && (
        <p role="status" className="text-sm text-slate-600">
          Foto sedang dikirim ke Cloudinary...
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {images.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((image) => (
            <li
              key={image.publicId}
              className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"
            >
              <Image
                src={image.url}
                alt="Foto kos"
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(image.publicId)}
                disabled={disabled || isUploading}
                aria-label="Hapus foto"
                className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-slate-700 shadow transition hover:bg-white disabled:opacity-50"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}