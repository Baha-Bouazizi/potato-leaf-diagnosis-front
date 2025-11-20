import { motion } from "framer-motion";

interface Props {
  disease: string;
  confidence: number;
}

export default function ResultCard({ disease, confidence }: Props) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="mt-8 p-6 rounded-xl bg-white/15 backdrop-blur-sm shadow-[0_0_20px_#aaff00] max-w-md w-full text-center"
    >
      <h2 className="text-xl font-semibold mb-2">Résultat</h2>
      <p className="mb-1">Maladie prédite : <strong>{disease}</strong></p>
      <p>Confiance : {(confidence * 100).toFixed(2)}%</p>
    </motion.div>
  );
}
