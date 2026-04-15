import { useRef, useState } from "react";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export function ImageUpload({ value, onChange, label = "Photo" }: ImageUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<"url" | "upload">("url");
  const [dragOver, setDragOver] = useState(false);

  function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onChange(result);
    };
    reader.readAsDataURL(file);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleFile(file);
  }

  const isDataUrl = value?.startsWith("data:");
  const hasImage = !!value;

  return (
    <div>
      <label className="text-xs text-gray-400 font-mono uppercase tracking-widest block mb-2">
        {label}
      </label>

      <div className="flex gap-1 mb-3">
        {(["url", "upload"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
              tab === t
                ? "bg-[#0057FF] text-white"
                : "bg-white/5 text-gray-400 hover:text-white border border-white/10"
            }`}
          >
            {t === "url" ? "URL" : "Upload File"}
          </button>
        ))}
      </div>

      {tab === "url" ? (
        <input
          type="url"
          value={isDataUrl ? "" : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com/photo.jpg"
          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-[#0057FF] transition-colors font-mono text-sm"
        />
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-all ${
            dragOver ? "border-[#0057FF] bg-[#0057FF]/10" : "border-white/20 hover:border-white/40"
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileInput}
          />
          {isDataUrl ? (
            <p className="text-green-400 text-xs font-mono">✓ Image uploaded</p>
          ) : (
            <>
              <p className="text-gray-400 text-xs font-mono">Drop image here or click to browse</p>
              <p className="text-gray-600 text-xs mt-1">JPG, PNG, WebP, GIF</p>
            </>
          )}
        </div>
      )}

      {hasImage && (
        <div className="mt-3 flex items-center gap-3">
          <img
            src={value}
            alt="Preview"
            className="w-12 h-12 rounded-full object-cover border border-white/20"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-400 font-mono truncate">
              {isDataUrl ? "Uploaded image (stored locally)" : value}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs text-red-400 hover:text-red-300 font-mono px-2 py-1 rounded border border-red-400/20 hover:border-red-400/40"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
