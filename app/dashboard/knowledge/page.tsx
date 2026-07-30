"use client";

import { useRef, useState } from "react";

type KnowledgeFile = {
  id: string;
  name: string;
  size: number;
};

export default function KnowledgePage() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<KnowledgeFile[]>([]);
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const uploaded = e.target.files;

    if (!uploaded) return;

    setUploading(true);

    try {
      for (const file of Array.from(uploaded)) {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.error || "Upload failed");
          continue;
        }

        setFiles((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            name: file.name,
            size: file.size,
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed.");
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  function removeFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-4xl font-bold">
        Knowledge Base
      </h1>

      <p className="mt-2 text-zinc-400">
        Upload your business documents so your AI can learn them.
      </p>

      <div
        onClick={() => !uploading && inputRef.current?.click()}
        className="mt-8 cursor-pointer rounded-2xl border-2 border-dashed border-zinc-700 bg-zinc-900 p-16 text-center hover:border-blue-500"
      >
        <h2 className="text-2xl font-semibold">
          {uploading ? "Uploading..." : "📄 Upload Documents"}
        </h2>

        <p className="mt-3 text-zinc-400">
          PDF • DOCX • TXT
        </p>

        <input
          ref={inputRef}
          hidden
          multiple
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleUpload}
        />
      </div>

      <div className="mt-10 space-y-4">
        {files.map((file) => (
          <div
            key={file.id}
            className="flex items-center justify-between rounded-xl bg-zinc-900 p-5"
          >
            <div>
              <h3 className="font-semibold">
                {file.name}
              </h3>

              <p className="text-sm text-zinc-400">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>

            <button
              onClick={() => removeFile(file.id)}
              className="rounded-lg bg-red-600 px-4 py-2"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}