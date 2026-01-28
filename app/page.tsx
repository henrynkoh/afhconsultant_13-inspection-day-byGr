"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { modules } from "@/data/modules";
import { allQuestions } from "@/data/questions";
import { caseStudies } from "@/data/caseStudies";
import { hcbsRequirements } from "@/data/hcbs";

export default function Home() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "overview",
        "features",
        "modules",
        "questions",
        "case-studies",
        "hcbs",
        "structure",
        "getting-started",
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Sticky Left Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-white shadow-2xl z-40 overflow-y-auto border-r-2 border-indigo-200">
        <div className="p-6 sticky top-0 bg-white border-b border-indigo-100">
          <h2 className="text-xl font-bold text-indigo-600 mb-2">📚 Navigation</h2>
          <p className="text-xs text-gray-500">Scroll to navigate</p>
        </div>
        <nav className="p-4 space-y-2">
          {[
            { id: "overview", label: "🎯 Overview", icon: "🎯" },
            { id: "features", label: "✨ Features", icon: "✨" },
            { id: "modules", label: "📚 12 Modules", icon: "📚" },
            { id: "questions", label: "❓ 150 Questions", icon: "❓" },
            { id: "case-studies", label: "📋 Case Studies", icon: "📋" },
            { id: "hcbs", label: "🏠 HCBS Compliance", icon: "🏠" },
            { id: "structure", label: "📁 Structure", icon: "📁" },
            { id: "getting-started", label: "🚀 Quick Start", icon: "🚀" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                activeSection === item.id
                  ? "bg-indigo-600 text-white shadow-lg transform scale-105"
                  : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
              }`}
            >
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64">
        {/* Hero Section */}
        <section id="overview" className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-20 px-8">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-6 animate-pulse">
              🏠 AFH Consultant Curriculum
            </h1>
            <p className="text-2xl mb-4 font-light">
              Comprehensive Training for Adult Family Home Consultants
            </p>
            <p className="text-xl mb-8 opacity-90">
              Practical, cookbook-like guidance for Inspection Day compliance
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/modules"
                className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl hover:scale-105"
              >
                📚 Explore Modules
              </Link>
              <Link
                href="/questions"
                className="bg-indigo-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-indigo-900 transition-all shadow-xl hover:scale-105"
              >
                ❓ Practice Questions
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              ✨ Key Features
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "📚",
                  title: "12 Training Modules",
                  desc: "Complete curriculum from AFH basics to consulting skills",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  icon: "❓",
                  title: "150+ Questions",
                  desc: "WAC-referenced Q&A with logical reasoning",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: "📋",
                  title: "12 Case Studies",
                  desc: "Real-world scenarios with violations and prevention",
                  color: "from-green-500 to-emerald-500",
                },
                {
                  icon: "🏠",
                  title: "HCBS 2026 Guide",
                  desc: "Home and Community-Based Services compliance",
                  color: "from-orange-500 to-red-500",
                },
                {
                  icon: "🎨",
                  title: "Modern UI",
                  desc: "Responsive, interactive, colorful design",
                  color: "from-indigo-500 to-purple-500",
                },
                {
                  icon: "🔍",
                  title: "Category Filtering",
                  desc: "Filter questions by topic area",
                  color: "from-teal-500 to-blue-500",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className={`bg-gradient-to-br ${feature.color} p-6 rounded-xl text-white shadow-xl hover:scale-105 transition-transform duration-300`}
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-white/90">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modules Section */}
        <section id="modules" className="py-16 px-8 bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              📚 12 Training Modules
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {modules.map((module) => (
                <Link
                  key={module.id}
                  href={`/modules/${module.id}`}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105 border-l-4 border-indigo-500"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-bold">
                      Module {module.id}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {module.title}
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {module.objectives.slice(0, 2).map((obj, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-indigo-500 mr-2">✓</span>
                        {obj}
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/modules"
                className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl inline-block"
              >
                View All Modules →
              </Link>
            </div>
          </div>
        </section>

        {/* Questions Section */}
        <section id="questions" className="py-16 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              ❓ Top 150 Questions
            </h2>
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-8 mb-8">
              <p className="text-lg text-gray-700 mb-6 text-center">
                Comprehensive Q&A database with WAC references and logical reasoning
              </p>
              <div className="grid md:grid-cols-5 gap-4">
                {Array.from(new Set(allQuestions.map((q) => q.category))).map((category) => (
                  <div
                    key={category}
                    className="bg-white rounded-lg p-4 shadow-md text-center"
                  >
                    <p className="font-semibold text-gray-800">{category}</p>
                    <p className="text-sm text-gray-600 mt-2">
                      {allQuestions.filter((q) => q.category === category).length} questions
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <Link
                href="/questions"
                className="bg-purple-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-700 transition-all shadow-xl inline-block"
              >
                Practice Questions →
              </Link>
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section id="case-studies" className="py-16 px-8 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              📋 Case Studies
            </h2>
            <p className="text-center text-lg text-gray-700 mb-8">
              Real-world scenarios based on DSHS RCS citation trends
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {caseStudies.slice(0, 6).map((study) => (
                <div
                  key={study.id}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold mb-3 inline-block">
                    Case {study.id}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{study.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{study.scenario}</p>
                  <div className="border-t pt-3">
                    <p className="text-xs text-gray-500">
                      <strong>Violation:</strong> {study.violation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/case-studies"
                className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-all shadow-xl inline-block"
              >
                View All Case Studies →
              </Link>
            </div>
          </div>
        </section>

        {/* HCBS Section */}
        <section id="hcbs" className="py-16 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              🏠 HCBS Compliance
            </h2>
            <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-8 mb-8">
              <p className="text-lg text-gray-700 mb-4 text-center">
                Home and Community-Based Services Requirements (Effective January 1, 2026)
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {hcbsRequirements.slice(0, 4).map((req) => (
                  <div key={req.id} className="bg-white rounded-lg p-4 shadow-md">
                    <h3 className="font-semibold text-gray-800 mb-2">{req.category}</h3>
                    <p className="text-sm text-gray-600">{req.requirement}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <Link
                href="/hcbs"
                className="bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-700 transition-all shadow-xl inline-block"
              >
                Learn About HCBS →
              </Link>
            </div>
          </div>
        </section>

        {/* Project Structure Section */}
        <section id="structure" className="py-16 px-8 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              📁 Project Structure
            </h2>
            <div className="bg-white rounded-xl shadow-xl p-8">
              <pre className="bg-gray-900 text-green-400 p-6 rounded-lg overflow-x-auto text-sm">
{`afh-consultant-curriculum/
├── app/                    # Next.js app directory
│   ├── modules/           # Training modules pages
│   ├── questions/         # Questions drill page
│   ├── case-studies/      # Case studies page
│   ├── hcbs/              # HCBS compliance page
│   └── page.tsx           # Home page
├── data/                   # Data files
│   ├── modules.ts         # 12 modules
│   ├── questions.ts       # 150 questions
│   ├── caseStudies.ts     # 12 case studies
│   └── hcbs.ts            # HCBS requirements
└── docs/                   # Documentation
    ├── MANUAL.md          # Complete manual
    ├── TUTORIAL.md         # Step-by-step tutorial
    └── QUICKSTART.md       # Quick start guide`}
              </pre>
            </div>
          </div>
        </section>

        {/* Getting Started Section */}
        <section id="getting-started" className="py-16 px-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">🚀 Quick Start</h2>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 mb-8">
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div>
                  <h3 className="text-xl font-bold mb-4">1. Install</h3>
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm">
{`npm install`}
                  </pre>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">2. Run</h3>
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm">
{`npm run dev`}
                  </pre>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">3. Open</h3>
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm">
{`localhost:3000`}
                  </pre>
                </div>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <Link
                href="/modules"
                className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl"
              >
                Get Started →
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* GitHub Link - Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://github.com/yourusername/afh-consultant-curriculum"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-900 text-white px-6 py-4 rounded-full shadow-2xl hover:bg-gray-800 transition-all duration-300 hover:scale-110 flex items-center gap-3 font-bold"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          <span>View on GitHub</span>
        </a>
      </div>
    </div>
  );
}
