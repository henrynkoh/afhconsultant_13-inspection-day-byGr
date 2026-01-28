import Link from "next/link";
import { hcbsRequirements, hcbsOverview } from "@/data/hcbs";

export default function HCBSPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <Link href="/" className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              HCBS Compliance Details
            </h1>
            <p className="text-lg text-gray-700 mb-2">
              Effective January 1, 2026
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {hcbsOverview.title}
            </h2>
            <p className="text-gray-700 mb-6">{hcbsOverview.description}</p>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Key Points:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {hcbsOverview.keyPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="bg-indigo-50 rounded-lg p-6 border-l-4 border-indigo-500">
              <h3 className="text-lg font-semibold text-indigo-900 mb-3">
                Inspection Example
              </h3>
              <p className="font-semibold text-gray-800 mb-2">
                Question: {hcbsOverview.inspectionExample.question}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Answer:</strong> {hcbsOverview.inspectionExample.answer}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Reasoning:</strong> {hcbsOverview.inspectionExample.reasoning}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">HCBS Requirements by Category</h2>
            {hcbsRequirements.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-indigo-600">
                    {req.category}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Requirement:</h4>
                    <p className="text-gray-700">{req.requirement}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Description:</h4>
                    <p className="text-gray-700">{req.description}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-sm font-semibold text-gray-600">Reference: </span>
                      <span className="text-sm text-gray-700">{req.reference}</span>
                    </div>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded mt-3">
                    <h4 className="font-semibold text-green-800 mb-1">Best Practice:</h4>
                    <p className="text-green-700">{req.bestPractice}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

