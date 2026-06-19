"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function StudyForm() {
  const [subject, setSubject] = useState("");
  const [topics, setTopics] = useState("");
  const [examDate, setExamDate] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          topics,
          examDate,
        }),
      });

      const data = await res.json();

      setPlan(data.plan);

      await supabase.from("plans").insert([
        {
          subject,
          plan: data.plan,
        },
      ]);
    } catch (error) {
      console.error(error);
      alert("Failed to generate plan");
    }

    setLoading(false);
  };

  return (
    <div className="mt-6 space-y-4">
      <input
        type="text"
        placeholder="Enter Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="border p-2 w-full"
      />

      <textarea
        placeholder="Enter Topics"
        value={topics}
        onChange={(e) => setTopics(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        type="date"
        value={examDate}
        onChange={(e) => setExamDate(e.target.value)}
        className="border p-2 w-full"
      />

      <button
        onClick={generatePlan}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "Generating..." : "Generate Plan"}
      </button>

      {plan && (
        <div className="border p-4 mt-4 whitespace-pre-wrap">
          <h2 className="font-bold mb-2">Study Plan</h2>
          {plan}
        </div>
      )}
    </div>
  );
}