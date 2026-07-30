"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Document = {
  id: string;
  name: string;
};

export default function EmployeeKnowledgePage() {
  const { id } = useParams();

  const [documents, setDocuments] = useState<Document[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadDocuments();
    loadAssignments();
  }, []);

  async function loadDocuments() {
    const res = await fetch("/api/documents");
    const data = await res.json();
    setDocuments(data);
  }

  async function loadAssignments() {
    const res = await fetch(`/api/ai-employees/${id}/knowledge`);
    const data = await res.json();

    setSelected(data.map((d: any) => d.document_id));
  }

  function toggleDocument(documentId: string) {
    if (selected.includes(documentId)) {
      setSelected(selected.filter((id) => id !== documentId));
    } else {
      setSelected([...selected, documentId]);
    }
  }

  async function saveAssignments() {
    setSaving(true);

    await fetch(`/api/ai-employees/${id}/knowledge`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        documents: selected,
      }),
    });

    setSaving(false);

    alert("Knowledge updated!");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Assign Knowledge
        </h1>

        <p className="mt-2 text-zinc-400">
          Choose which documents this AI employee can use.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900">

        {documents.map((doc) => (
          <label
            key={doc.id}
            className="flex cursor-pointer items-center justify-between border-b border-zinc-800 p-5 last:border-b-0"
          >
            <span>{doc.name}</span>

            <input
              type="checkbox"
              checked={selected.includes(doc.id)}
              onChange={() => toggleDocument(doc.id)}
              className="h-5 w-5"
            />
          </label>
        ))}

      </div>

      <button
        onClick={saveAssignments}
        disabled={saving}
        className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Knowledge"}
      </button>

    </div>
  );
}