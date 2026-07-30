"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Employee = {
  id: string;
  name: string;
  role: string;
  description: string;
};

export default function AIEmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    fetch("/api/ai-employees")
      .then((res) => res.json())
      .then(setEmployees);
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            AI Employees
          </h1>
          <p className="mt-2 text-zinc-400">
            Build and manage your AI workforce.
          </p>
        </div>

        <Link
          href="/dashboard/ai-employees/new"
          className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          + New Employee
        </Link>
      </div>

      {/* Employee Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-blue-500"
          >
            {/* Top */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  {employee.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    {employee.name}
                  </h2>

                  <p className="text-sm uppercase tracking-wide text-zinc-400">
                    {employee.role}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">
                Active
              </span>
            </div>

            {/* Description */}
            <p className="mt-6 min-h-[60px] text-sm leading-6 text-zinc-300">
              {employee.description}
            </p>

            {/* Divider */}
            <div className="my-6 border-t border-zinc-800" />

            {/* Buttons */}
           {/* Buttons */}
<div className="flex flex-wrap gap-2">

  <Link
    href={`/dashboard/ai-employees/${employee.id}/chat`}
    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
  >
    💬 Chat
  </Link>

  <Link
    href={`/dashboard/ai-employees/${employee.id}/knowledge`}
    className="rounded-lg border border-zinc-700 px-4 py-2 text-sm transition hover:border-blue-500 hover:text-blue-400"
  >
    📚 Knowledge
  </Link>

  <button className="rounded-lg border border-zinc-700 px-4 py-2 text-sm transition hover:border-blue-500 hover:text-blue-400">
    ✏️ Edit
  </button>

  <button className="rounded-lg border border-red-600 px-4 py-2 text-sm text-red-400 transition hover:bg-red-600 hover:text-white">
    🗑 Delete
  </button>

</div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {employees.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-700 p-12 text-center">
          <h2 className="text-xl font-semibold">
            No AI Employees Yet
          </h2>

          <p className="mt-2 text-zinc-400">
            Create your first AI employee to start building your AI workforce.
          </p>

          <Link
            href="/dashboard/ai-employees/new"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Create First Employee
          </Link>
        </div>
      )}
    </div>
  );
}