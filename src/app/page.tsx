"use client";

import { useState } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  const bg = darkMode ? "bg-slate-950" : "bg-[#f5f7fb]";
  const textMain = darkMode ? "text-white" : "text-[#1f2a44]";
  const textSoft = darkMode ? "text-slate-300" : "text-[#5f6b7a]";
  const heading = darkMode ? "text-white" : "text-[#3f4d67]";
  const line = darkMode ? "bg-slate-600" : "bg-[#4d586f]";
  const secondaryBtn = darkMode
    ? "border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
    : "border-slate-300 bg-white text-[#1f2a44] hover:bg-slate-50";

  return (
    <main
      className={`${bg} min-h-screen px-6 py-12 transition-all duration-300`}
    >
      <section className="mx-auto max-w-3xl px-2">
        {/* Toggle */}
        <div className="mb-10 flex justify-end">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`flex h-7 w-12 items-center rounded-full border px-1 transition-all duration-300 ${
              darkMode
                ? "justify-start border-slate-700 bg-slate-900"
                : "justify-end border-slate-200 bg-slate-100"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] shadow transition-all duration-300 ${
                darkMode
                  ? "bg-slate-800 text-yellow-300"
                  : "bg-white text-slate-500"
              }`}
            >
              {darkMode ? "🌙" : "☀️"}
            </span>
          </button>
        </div>

        {/* HERO */}
        <div className="flex flex-col gap-8 md:flex-row md:items-start">
          <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-[#d9e0ea] shadow-sm">
            <img
              src="/profile.jpg"
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex-1">
            <div className="mb-2 flex items-center gap-2">
              <h1 className={`text-2xl font-bold md:text-4xl ${textMain}`}>
                Catherine T. Bantilan
              </h1>
              <span className="rounded-full bg-blue-500 px-2 text-sm text-white">
                ✓
              </span>
            </div>

            <p className={`text-sm ${textSoft}`}>📍 Butuan City, Philippines</p>

            <p className={`mt-2 text-base md:text-lg ${textMain}`}>
              Aspiring Data Analyst | UX/UI Designer
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://calendar.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-[#07122f] px-4 py-2 text-sm text-white hover:opacity-90"
              >
                📅 Schedule a Call →
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=cathbantilan@gmail.com"
                target="_blank"
                className={`rounded-md border px-4 py-2 text-sm ${secondaryBtn}`}
              >
                ✉ Send Email
              </a>

              <a
                href="#"
                className={`rounded-md border px-4 py-2 text-sm ${secondaryBtn}`}
              >
                📖 Read my blog →
              </a>
            </div>
          </div>
        </div>

        {/* ABOUT */}
        <div className="mt-16">
          <h2 className={`text-lg font-bold ${textMain}`}>About</h2>
          <p className={`mt-2 text-sm leading-6 ${textSoft}`}>
            I am a 4th-year Information Technology student at Caraga State
            University with a dual specialization in Data Analytics and UI/UX
            Design. On the analytical side, I leverage SQL and Power BI to
            transform complex datasets into actionable business insights. On the
            design side, I apply a user-centered approach in Figma to build
            intuitive, high-fidelity interfaces. My goal is to deliver
            high-quality work that combines technical precision with seamless
            user experiences.
          </p>
        </div>

        {/* TIMELINE SECTION */}
        <div className="mt-16 grid gap-8 md:grid-cols-[1fr_60px_1fr]">
          {/* LEFT */}
          <div>
            <div className="mb-10">
              <h2 className={`text-xl font-bold uppercase ${heading}`}>
                Education
              </h2>
              <p className={`mt-2 text-sm leading-6 ${textSoft}`}>
                Bachelor of Science in Information Technology
                <br />
                Caraga State University Main
                <br />
                Ampayon, Butuan City 8600
                <br />
                4th year College Level
                <br />
                2025–2026
              </p>
            </div>

            <div className="mb-10">
              <h2 className={`text-xl font-bold uppercase ${heading}`}>
                Skills
              </h2>
              <ul className={`mt-2 list-disc pl-5 text-sm ${textSoft}`}>
                <li>SQL (PostgreSQL/MySQL)</li>
                <li>Microsoft Excel</li>
                <li>Power BI</li>
                <li>Figma</li>
                <li>UI Prototyping & Wireframing</li>
                <li>Frontend Tools: HTML, CSS, & Bootstrap</li>
              </ul>
            </div>
          </div>

          {/* LINE */}
          <div className="relative hidden md:block">
            <div
              className={`absolute left-1/2 h-full w-[2px] -translate-x-1/2 ${line}`}
            />
            <div
              className={`absolute left-1/2 top-8 h-3 w-3 -translate-x-1/2 rounded-full ${line}`}
            />
            <div
              className={`absolute left-1/2 top-52 h-3 w-3 -translate-x-1/2 rounded-full ${line}`}
            />
            <div
              className={`absolute bottom-0 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full ${line}`}
            />
          </div>

          {/* RIGHT */}
          <div>
            <div className="mb-10">
              <h2 className={`text-xl font-bold uppercase ${heading}`}>
                Certifications
              </h2>

              <p className={`mt-2 font-semibold ${textMain}`}>
                Data & Analytics
              </p>
              <ul className={`list-disc pl-5 text-sm ${textSoft}`}>
                <li>
                  Microsoft Power BI Data Analyst Professional Certificate (In
                  Progress)
                </li>
                <li>Google Data Analytics Professional Certificate (2026)</li>
                <li>Data Analysis Using Excel - Rice University (2025)</li>
                <li>
                  Intro. to Data Analysis Using Excel- Rice University (2025)
                </li>
                <li>Microsoft Excel - Coursera (2025)</li>
                <li>SQL (2024)</li>
              </ul>

              <p className={`mt-4 font-semibold ${textMain}`}>
                UX/UI & Design Thinking
              </p>
              <ul className={`list-disc pl-5 text-sm ${textSoft}`}>
                <li>Design Thinking Process - DICT (2025)</li>
                <li>
                  Foundations of User Experience (UX) Design (In Progress)
                </li>
              </ul>
            </div>

            <div>
              <h2 className={`text-xl font-bold uppercase ${heading}`}>
                Projects
              </h2>
              <ul className={`mt-2 list-disc pl-5 text-sm ${textSoft}`}>
                <li>
                  Interactive Supermarket Sales Analysis Case Study & Dashboard
                </li>
                <li>Interactive Sales Performance Dashboard</li>
                <li>CareLink: Patient Management UI/UX</li>
                <li>Farm2Home: Agri-Tech E-Commerce Landing Page</li>
              </ul>
            </div>
          </div>
        </div>

        {/* PROJECTS */}
        <div className="mt-20">
          <h2 className="mb-6 text-xl font-bold text-[#1f2a44]">Projects</h2>

          <div className="flex items-center gap-4">
            {/* LEFT BUTTON */}
            <button
              onClick={() => {
                document
                  .getElementById("gallery")
                  ?.scrollBy({ left: -300, behavior: "smooth" });
              }}
              className="h-10 w-10 rounded-md border bg-white shadow-sm hover:bg-gray-100"
            >
              ‹
            </button>

            {/* SCROLL AREA */}
            <div
              id="gallery"
              className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar"
            >
              {/* PROJECT 1 */}
              <div className="flip-card h-40 w-40 min-w-[160px]">
                <div className="flip-card-inner">
                  <div className="flip-card-front overflow-hidden rounded-xl bg-gray-200 shadow-sm">
                    <img
                      src="/proj1.png"
                      alt="CareLink System"
                      className="h-full w-full object-contain bg-white p-2"
                    />
                  </div>

                  <div className="flip-card-back relative rounded-xl bg-[#07122f] p-3 text-white shadow-sm">
                    <h3 className="mb-2 text-sm font-bold">CareLink System</h3>
                    <p className="mb-3 text-xs leading-5">
                      University Appointment System (Prototype)
                    </p>
                    <a
                      href="https://www.figma.com/proto/zEvBjdqlY16Oq9qozITwIm/CareLink-System?node-id=1-3&starting-point-node-id=1%3A3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#07122f] transition hover:scale-110"
                    >
                      ↗
                    </a>
                  </div>
                </div>
              </div>

              {/* PROJECT 2 */}
              <div className="flip-card h-40 w-40 min-w-[168px]">
                <div className="flip-card-inner">
                  <div className="flip-card-front overflow-hidden rounded-xl bg-gray-200 shadow-sm">
                    <img
                      src="/proj2.png"
                      alt="Project 2"
                      className="h-full w-full object-contain bg-white p-2"
                    />
                  </div>

                  <div className="flip-card-back relative rounded-xl bg-[#07122f] p-3 text-white shadow-sm">
                    <h3 className="mb-2 text-sm font-bold">Farm2Home</h3>
                    <p className="mb-3 text-xs leading-5">
                      Delivery App (Landing Page)
                    </p>
                    <a
                      href="https://www.figma.com/proto/CCCAJCSS03EX43gGwZv5AJ/Farm2Home--Copy-?node-id=2076-163&t=qWnwyPcqe3L7k6O5-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=23%3A48&show-proto-sidebar=1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#07122f] transition hover:scale-110"
                    >
                      ↗
                    </a>
                  </div>
                </div>
              </div>

              {/* PROJECT 3 */}
              <div className="flip-card h-40 w-40 min-w-[142px]">
                <div className="flip-card-inner">
                  <div className="flip-card-front overflow-hidden rounded-xl bg-gray-200 shadow-sm">
                    <img
                      src="/proj3.png"
                      alt="Project 3"
                      className="h-full w-full object-contain bg-white p-2"
                    />
                  </div>

                  <div className="flip-card-back relative rounded-xl bg-[#07122f] p-3 text-white shadow-sm">
                    <h3 className="mb-2 text-sm font-bold">
                      Supermarket Sales Analysis Dashboard
                    </h3>
                    <p className="mb-3 text-xs leading-5">
                      Visualization Using Power BI
                    </p>
                    <a
                      href="https://github.com/cathbantilan/Supermarket-Sales-Analysis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#07122f] transition hover:scale-110"
                    >
                      ↗
                    </a>
                  </div>
                </div>
              </div>

              {/* PROJECT 4 */}
              <div className="flip-card h-40 w-40 min-w-[160px]">
                <div className="flip-card-inner">
                  <div className="flip-card-front overflow-hidden rounded-xl bg-gray-200 shadow-sm">
                    <img
                      src="/proj4.png"
                      alt="Project 4"
                      className="h-full w-full object-contain bg-white p-2"
                    />
                  </div>

                  <div className="flip-card-back relative rounded-xl bg-[#07122f] p-3 text-white shadow-sm">
                    <h3 className="mb-2 text-sm font-bold">
                      Sales Performance Dashboard
                    </h3>
                    <p className="mb-3 text-xs leading-5">
                      Visualization Using Power BI
                    </p>
                    <a
                      href="https://drive.google.com/file/d/1sB9PBtwx3qe10WGFOJd4_x7nob3pCxP7/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#07122f] transition hover:scale-110"
                    >
                      ↗
                    </a>
                  </div>
                </div>
              </div>

              {/* PROJECT 5 */}
              <div className="flip-card h-40 w-40 min-w-[160px]">
                <div className="flip-card-inner">
                  <div className="flip-card-front overflow-hidden rounded-xl bg-gray-200 shadow-sm">
                    <img
                      src="/proj5.png"
                      alt="Project 5"
                      className="h-full w-full object-contain bg-white p-2"
                    />
                  </div>

                  <div className="flip-card-back relative rounded-xl bg-[#07122f] p-3 text-white shadow-sm">
                    <h3 className="mb-2 text-sm font-bold">In Progress</h3>
                    <p className="mb-3 text-xs leading-5">
                      Your project description here.
                    </p>
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#07122f] transition hover:scale-110"
                    >
                      ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT BUTTON */}
            <button
              onClick={() => {
                document
                  .getElementById("gallery")
                  ?.scrollBy({ left: 300, behavior: "smooth" });
              }}
              className="h-10 w-10 rounded-md border bg-white shadow-sm hover:bg-gray-100"
            >
              ›
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-20 border-t pt-6 text-center text-sm text-gray-500">
          © 2026 Catherine Bantilan. All rights reserved.
        </div>
      </section>
    </main>
  );
}
