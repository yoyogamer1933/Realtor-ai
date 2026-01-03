"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  const handleGenerate = () => {
    if (!input.trim()) return;

    // MOCK GENERATOR (works without OpenAI)
    const luxury = `Luxury Listing\n\nThis beautifully presented property offers refined living with premium finishes throughout. Located in a highly desirable area, it combines comfort, elegance, and long-term value. Ideal for buyers seeking a sophisticated lifestyle.`;

    const professional = `Professional Realtor Description\n\nWell-maintained and thoughtfully designed, this property offers functional living space in a prime location. Close to amenities, transit, and schools, it represents an excellent opportunity for homeowners or investors.`;

    const short = `Quick Listing Summary\n\nA modern, well-located property offering comfort, convenience, and strong market appeal. An ideal option for buyers looking for value and location.`;

    setResults([luxury, professional, short]);
  };

  return (
    <main
      className={`min-h-screen flex items-center justify-center transition-colors ${
        darkMode ? "bg-zinc-900" : "bg-zinc-100"
      }`}
    >
      <div className="w-full max-w-5xl px-6">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-black dark:text-white">
            Realtor AI
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-md text-sm bg-black text-white dark:bg-white dark:text-black"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* INPUT CARD */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6 mb-10">
          <textarea
            className="w-full h-28 p-4 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-white"
            placeholder="Example: 2-bed, 2-bath condo, 950 sq ft, downtown Toronto..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            onClick={handleGenerate}
            className="mt-4 w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            Generate
          </button>
        </div>

        {/* RESULTS */}
        {results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {results.map((text, i) => (
              <div
                key={i}
                className={`relative bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-lg border`}
                style={{
                  boxShadow:
                    i === 0
                      ? "0 0 20px rgba(99,102,241,0.6)"
                      : i === 1
                      ? "0 0 20px rgba(16,185,129,0.6)"
                      : "0 0 20px rgba(236,72,153,0.6)",
                }}
              >
                <pre className="whitespace-pre-wrap text-sm text-black dark:text-white">
                  {text}
                </pre>

                <button
                  onClick={() => navigator.clipboard.writeText(text)}
                  className="mt-4 text-sm underline text-blue-600 dark:text-blue-400"
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
