export async function uploadImage(file: File) {
  const base = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
  const url = base.replace(/\/$/, "") + "/predict";
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(url, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    throw new Error("Erreur réseau: " + res.statusText);
  }
  return (await res.json()) as { class: string; confidence: number };
}
