"use client";

import { useState } from "react";

const demos: Record<string, any> = {
    twoSum: {
  title: "Two Sum",
  language: "python",
  data: [2, 7, 11, 15],

  steps: [
    "Initialize hashmap seen = {}",

    "Loop Start → i = 0, num = 2",
    "Compute diff = 9 - 2 = 7",
    "7 not found in hashmap",
    "Store seen[2] = 0",

    "Loop Start → i = 1, num = 7",
    "Compute diff = 9 - 7 = 2",
    "2 found in hashmap",
    "Return [0,1]"
  ],

  lines: [
    2,
    4,
    5,
    7,
    9,

    4,
    5,
    7,
    8
  ]
},

  substring: {
    title: "Longest Substring Without Repeating Characters",
    language: "java",
    data: ["a", "b", "c", "a", "b", "c"],

    steps: [
      "left=0 right=0 add a",
      "Expand to ab",
      "Expand to abc",
      "Repeat a found",
      "Move left pointer",
      "Maximum length = 3"
    ],

    lines: [7, 7, 7, 9, 10, 14]
  }
};

export default function AnimateCodePage() {
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState("");
  const [runtimeInput, setRuntimeInput] = useState("");

  const [currentDemo, setCurrentDemo] = useState(demos.twoSum);
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);

  const detectDemo = () => {
    const lower = code.toLowerCase();

    if (
      lower.includes("substring") ||
      lower.includes("hashset") ||
      lower.includes("charat") ||
      lower.includes("string s")
    ) {
      return demos.substring;
    }

    return demos.twoSum;
  };

  const handleVisualize = () => {
    const chosen = detectDemo();
    setCurrentDemo(chosen);
    setStep(0);
    setStarted(true);
  };

  const nextStep = () => {
    if (step < currentDemo.steps.length - 1) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const reset = () => {
    setCode("");
    setRuntimeInput("");
    setStarted(false);
    setStep(0);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-5">
      <h1 className="text-5xl font-bold text-cyan-400 mb-8">
        Code Visualizer
      </h1>

      {/* Dropdown */}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="bg-[#0f172a] border border-cyan-500 px-4 py-2 rounded-lg mb-5"
      >
        <option value="python">python</option>
        <option value="java">java</option>
      </select>

      <div className="grid grid-cols-2 gap-5">
        {/* LEFT */}
        <div>
          {/* Code Box */}
          <div className="bg-[#0f172a] rounded-xl p-4 h-[430px]">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here..."
              className="w-full h-full bg-transparent outline-none resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleVisualize}
              className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold"
            >
              Visualize
            </button>

            <button
              onClick={reset}
              className="bg-purple-500 px-6 py-3 rounded-lg font-bold"
            >
              Reset
            </button>
          </div>

          {/* Trace Panel */}
          <div className="bg-[#0f172a] rounded-xl mt-4 p-4 h-[260px] overflow-auto">
            {code ? (
              code.split("\n").map((line: string, i: number) => (
                <div
                  key={i}
                  className={`py-1 px-2 rounded mb-1 ${
                    started &&
                    i + 1 === currentDemo.lines[step]
                      ? "bg-cyan-700 text-white"
                      : "text-gray-200"
                  }`}
                >
                  {i + 1}. {line}
                </div>
              ))
            ) : (
              <p className="text-gray-400">
                Code lines will appear here...
              </p>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div>
          {/* Input */}
          <div className="bg-[#082f49] rounded-xl p-4 h-[230px] mb-5">
            <h2 className="text-cyan-400 text-2xl mb-3">
              Runtime Input
            </h2>

            <textarea
              value={runtimeInput}
              onChange={(e) => setRuntimeInput(e.target.value)}
              placeholder="Paste runtime input here..."
              className="w-full h-[150px] bg-[#0f172a] rounded-lg p-3 resize-none"
            />
          </div>

          {/* Runtime */}
          <div className="bg-[#240046] rounded-xl p-4 h-[460px]">
            <h2 className="text-pink-400 text-2xl mb-4">
              Runtime State
            </h2>

            {!started ? (
              <p className="text-gray-300">
                Run the visualizer to see memory state
              </p>
            ) : (
              <>
                <p className="mb-6 text-xl">
                  {currentDemo.steps[step]}
                </p>

                <div className="flex gap-2 flex-wrap mb-6">
                  {currentDemo.data.map((item: any, i: number) => (
                    <div
                      key={i}
                      className={`w-14 h-14 rounded-lg border flex items-center justify-center text-xl ${
                        i === step % currentDemo.data.length
                          ? "bg-cyan-500 text-black"
                          : "bg-[#0f172a]"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={prevStep}
                    className="bg-gray-700 px-5 py-2 rounded"
                  >
                    Prev
                  </button>

                  <button
                    onClick={nextStep}
                    className="bg-cyan-500 text-black px-5 py-2 rounded"
                  >
                    Next
                  </button>

                  <div className="flex items-center ml-2 text-lg">
                    Step {step + 1} / {currentDemo.steps.length}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}