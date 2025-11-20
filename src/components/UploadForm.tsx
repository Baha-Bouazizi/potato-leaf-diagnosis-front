import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { uploadImage } from "../services/api";

interface Props {
  onResult: (data: { disease: string; confidence: number }) => void;
}

export default function UploadForm({ onResult }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fileList = inputRef.current?.files;
    if (!fileList?.length) return;
    const file = fileList[0];
    setLoading(true);
    setError(null);
    try {
      const res = await uploadImage(file);
      console.log("API response", res);
      onResult({ disease: (res as any).class, confidence: Number(res.confidence) });
    } catch (err: any) {
      setError(err.message || "Erreur lors de la prédiction");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = () => {
    const fileList = inputRef.current?.files;
    if (fileList?.length) {
      const url = URL.createObjectURL(fileList[0]);
      setPreview(url);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md">
      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleChange}
      />

      {/* Drag-and-drop zone */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer backdrop-blur-sm bg-white/10 transition-colors
              ${preview ? 'border-accent-lime' : 'border-white/50 hover:border-accent-cyan'}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const file = e.dataTransfer.files?.[0];
          if (file) {
            // create a new DataTransfer to assign files programmatically
            const dt = new DataTransfer();
            dt.items.add(file);
            inputRef.current!.files = dt.files;
            handleChange();
          }
        }}
      >
        {preview ? (
          <img src={preview} alt="preview" className="max-h-64 mx-auto rounded" />
        ) : (
          <p className="text-white/80 font-orbitron select-none">
            Glisser-déposer une image ou cliquer pour choisir
          </p>
        )}
      </div>

      {/* Submit button */}
      <motion.button
        animate={{ boxShadow: ["0 0 8px #aaff00", "0 0 16px #aaff00", "0 0 8px #aaff00"] }}
        transition={{ repeat: Infinity, duration: 2 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        disabled={loading}
        className="bg-accent-lime text-black px-6 py-2 rounded font-semibold disabled:opacity-50"
      >
        {loading ? "Prédiction…" : "Prédire"}
      </motion.button>

      {error && <p className="text-red-400 text-center">{error}</p>}
    </form>
  );
}
