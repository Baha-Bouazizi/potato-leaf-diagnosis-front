import { useState } from "react";
import { motion } from "framer-motion";
import UploadForm from "./components/UploadForm";
import ResultCard from "./components/ResultCard";

export default function App() {
  const [result, setResult] = useState<{
    disease: string;
    confidence: number;
  } | null>(null);

  return (
    <main className="container mx-auto p-4 max-w-xl text-center">
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="text-4xl font-orbitron text-accent-cyan mb-8"
      >
        Alien Potato Lab
      </motion.h1>
      <UploadForm onResult={setResult} />
      {result && <ResultCard disease={result.disease} confidence={result.confidence} />}
    </main>
  );
}
