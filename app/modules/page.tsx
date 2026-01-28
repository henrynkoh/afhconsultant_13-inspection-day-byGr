import Link from "next/link";
import { modules } from "@/data/modules";

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <Link href="/" className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              12 Training Modules
            </h1>
            <p className="text-lg text-gray-700">
              Complete curriculum covering all aspects of AFH operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {modules.map((module) => (
              <Link
                key={module.id}
                href={`/modules/${module.id}`}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-xl font-semibold text-indigo-600">
                    Module {module.id}: {module.title}
                  </h2>
                </div>
                <div className="space-y-2">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Objectives:</h3>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      {module.objectives.map((obj, idx) => (
                        <li key={idx}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

