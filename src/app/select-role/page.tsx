"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

const ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Analyst",
  "Data Scientist",
  "DevOps Engineer",
  "Product Manager",
  "UI/UX Designer",
]

export default function SelectRolePage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const [customRole, setCustomRole] = useState("")

  function handleContinue() {
    const role = selectedRole === "custom" ? customRole : selectedRole
    if (!role) return

    router.push(`/interview?role=${encodeURIComponent(role)}`)
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">
          What role are you preparing for?
        </h1>
        <p className="text-slate-400 mb-8">
          We&apos;ll generate interview questions tailored to this role.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {ROLES.map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`text-left px-4 py-3 rounded-xl border transition ${
                selectedRole === role
                  ? "bg-indigo-600 border-indigo-500 text-white"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {role}
            </button>
          ))}

          <button
            onClick={() => setSelectedRole("custom")}
            className={`text-left px-4 py-3 rounded-xl border transition ${
              selectedRole === "custom"
                ? "bg-indigo-600 border-indigo-500 text-white"
                : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
            }`}
          >
            Other (type your own)
          </button>
        </div>

        {selectedRole === "custom" && (
          <input
            type="text"
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
            placeholder="e.g. Machine Learning Engineer"
            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-white mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        )}

        <button
          onClick={handleContinue}
          disabled={!selectedRole || (selectedRole === "custom" && !customRole)}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg py-3 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  )
}