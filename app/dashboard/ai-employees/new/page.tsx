"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewEmployee() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [prompt, setPrompt] = useState("");

  async function createEmployee() {
    const res = await fetch("/api/ai-employees/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        role,
        description,
        system_prompt: prompt,
      }),
    });

    if (res.ok) {
      router.push("/dashboard/ai-employees");
    }
  }

  return (
    <div className="max-w-3xl space-y-6">

      <h1 className="text-3xl font-bold">
        Create AI Employee
      </h1>

      <input
        className="w-full border rounded p-3"
        placeholder="Employee Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        className="w-full border rounded p-3"
        placeholder="Role"
        value={role}
        onChange={(e)=>setRole(e.target.value)}
      />

      <textarea
        className="w-full border rounded p-3"
        rows={3}
        placeholder="Description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <textarea
        className="w-full border rounded p-3"
        rows={10}
        placeholder="System Prompt"
        value={prompt}
        onChange={(e)=>setPrompt(e.target.value)}
      />

      <button
        onClick={createEmployee}
        className="bg-black text-white rounded px-6 py-3"
      >
        Create Employee
      </button>

    </div>
  );
}