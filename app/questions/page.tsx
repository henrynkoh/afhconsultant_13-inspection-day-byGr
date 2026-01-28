"use client";

import { useState } from "react";
import Link from "next/link";
import { allQuestions } from "@/data/questions";

export default function QuestionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showAnswer, setShowAnswer] = useState<{ [key: number]: boolean }>({});

  const categories = ["All", ...Array.from(new Set(allQuestions.map((q) => q.category)))];

  const filteredQuestions = selectedCategory === "All"
    ? allQuestions
    : allQuestions.filter((q) => q.category === selectedCategory);

  const toggleAnswer = (id: number) => {
    setShowAnswer((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <Link href="/" className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Top 150 Questions for AFH Admin Training
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              Comprehensive Q&A with WAC references and logical reasoning
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-gray-700 hover:bg-indigo-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Showing {filteredQuestions.length} question{filteredQuestions.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="space-y-6">
            {filteredQuestions.map((question) => (
              <div
                key={question.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded">
                        Q{question.id}
                      </span>
                      <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">
                        {question.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                      {question.question}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => toggleAnswer(question.id)}
                  className="text-indigo-600 hover:text-indigo-800 font-medium mb-3"
                >
                  {showAnswer[question.id] ? "Hide Answer" : "Show Answer"}
                </button>

                {showAnswer[question.id] && (
                  <div className="mt-4 space-y-3 border-t pt-4">
                    <div>
                      <p className="font-semibold text-gray-800 mb-1">Answer:</p>
                      <p className="text-gray-700">{question.answer}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 mb-1">Reference:</p>
                      <p className="text-gray-600 text-sm">{question.reference}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 mb-1">Reasoning:</p>
                      <p className="text-gray-700">{question.reasoning}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

