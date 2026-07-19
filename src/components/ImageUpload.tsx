import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface ImageUploadProps {
  label: string;
  value: string;
  onChange: (base64: string) => void;
  maxWidth?: number;
  maxHeight?: number;
  aspectRatio?: number;
}

export default function ImageUpload({ label, value, onChange, maxWidth = 1000, maxHeight = 1000, aspectRatio }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Apply aspect ratio if provided (crop to center)
        let sx = 0, sy = 0, sWidth = width, sHeight = height;
        if (aspectRatio) {
          const imgRatio = width / height;
          if (imgRatio > aspectRatio) {
            sWidth = height * aspectRatio;
            sx = (width - sWidth) / 2;
          } else {
            sHeight = width / aspectRatio;
            sy = (height - sHeight) / 2;
          }
          width = sWidth;
          height = sHeight;
        }

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
          onChange(compressedBase64);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-white uppercase tracking-wider">{label}</label>
      <div className="relative group">
        {value ? (
          <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/50 aspect-video flex items-center justify-center">
            <img src={value} alt="Uploaded preview" className="max-w-full max-h-full object-cover" />
            <button
              onClick={() => onChange('')}
              className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-red-500 rounded-lg text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex flex-col items-center justify-center py-8 border-2 border-dashed border-white/20 rounded-xl hover:border-white/50 hover:bg-white/5 transition-all"
          >
            <Upload className="w-6 h-6 text-zinc-400 mb-2 group-hover:text-white transition-colors" />
            <span className="text-sm font-medium text-zinc-400 group-hover:text-white transition-colors">Click to upload</span>
          </button>
        )}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>
    </div>
  );
}
