import Link from "next/link";
import { modules } from "@/data/modules";
import { notFound } from "next/navigation";

export default function ModuleDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const module = modules.find((m) => m.id === parseInt(params.id));

  if (!module) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Link href="/modules" className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block">
            ← Back to Modules
          </Link>

          <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Module {module.id}: {module.title}
            </h1>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Learning Objectives</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {module.objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Key Content</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {module.keyContent.map((content, idx) => (
                  <li key={idx}>{content}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Practical Steps</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {module.practicalSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">References</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {module.references.map((ref, idx) => (
                  <li key={idx}>{ref}</li>
                ))}
              </ul>
            </div>

            <div className="bg-indigo-50 rounded-lg p-6 border-l-4 border-indigo-500">
              <h2 className="text-xl font-semibold text-indigo-900 mb-3">Discussion Question</h2>
              <p className="text-gray-700">{module.discussion}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

