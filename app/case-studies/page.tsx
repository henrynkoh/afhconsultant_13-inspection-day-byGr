import Link from "next/link";
import { caseStudies } from "@/data/caseStudies";

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <Link href="/" className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Adult Family Home Case Studies
            </h1>
            <p className="text-lg text-gray-700">
              Realistic examples based on DSHS RCS citation trends and enforcement patterns
            </p>
          </div>

          <div className="space-y-6">
            {caseStudies.map((study) => (
              <div
                key={study.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-2xl font-semibold text-indigo-600">
                    Case Study {study.id}: {study.title}
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Scenario:</h3>
                    <p className="text-gray-700">{study.scenario}</p>
                  </div>

                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                    <h3 className="font-semibold text-red-800 mb-2">Violation:</h3>
                    <p className="text-red-700 mb-2">{study.violation}</p>
                    <p className="text-sm text-red-600">Reference: {study.reference}</p>
                  </div>

                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                    <h3 className="font-semibold text-yellow-800 mb-2">Outcome:</h3>
                    <p className="text-yellow-700">{study.outcome}</p>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                    <h3 className="font-semibold text-green-800 mb-2">Prevention:</h3>
                    <p className="text-green-700">{study.prevention}</p>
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

