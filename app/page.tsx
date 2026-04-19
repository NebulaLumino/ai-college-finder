"use client";
import { useState } from "react";

export default function Home() {
  const [gpa, setGpa] = useState("");
  const [sat, setSat] = useState("");
  const [major, setMajor] = useState("");
  const [budget, setBudget] = useState("");
  const [ecs, setEcs] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `College finder request:\nGPA (out of 4.0): ${gpa}\nSAT/ACT Score: ${sat}\nIntended Major: ${major}\nAnnual Budget: ${budget}\nExtracurriculars & Awards: ${ecs}`,
        }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setOutput(d.text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
            AI College Finder
          </h1>
          <p className="text-gray-400 text-lg">Find your perfect college match with AI</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">GPA (out of 4.0)</label>
                <input
                  type="number"
                  step="0.01"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  placeholder="3.5"
                  className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">SAT or ACT Score</label>
                <input
                  value={sat}
                  onChange={(e) => setSat(e.target.value)}
                  placeholder="1350 SAT or 29 ACT"
                  className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Intended Major</label>
              <input
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                placeholder="e.g. Computer Science, Pre-Med, Business"
                className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Annual Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="">Select budget range</option>
                <option value="under $20k/year">Under $20,000/year</option>
                <option value="$20k-$40k/year">$20,000 – $40,000/year</option>
                <option value="$40k-$70k/year">$40,000 – $70,000/year</option>
                <option value="$70k+/year">$70,000+/year</option>
                <option value="no limit">No budget limit</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Extracurriculars & Awards</label>
              <textarea
                value={ecs}
                onChange={(e) => setEcs(e.target.value)}
                rows={3}
                placeholder="e.g. Varsity Soccer Captain, 100 hours volunteer at hospital, AP Scholar, Student Council President"
                className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Finding colleges...
              </>
            ) : (
              "Find My College Matches"
            )}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm">{error}</div>
        )}

        {output && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-200 mb-3">Your College & Scholarship Report</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
          </div>
        )}
      </div>
    </main>
  );
}
