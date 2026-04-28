import React from "react";
import { Calendar, GraduationCap, CheckCircle2 } from "lucide-react";

const SemesterCard = ({ semester, gpa, publishedDate, timeAgo }) => {
  return (
    <div className="max-w-2xl mx-auto mb-6 bg-white border border-gray-200 rounded-xl shadow-sm p-5 font-sans">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 text-[#1a73e8]">
          <GraduationCap size={20} />
          <h2 className="text-lg font-semibold text-gray-800">{semester}</h2>
        </div>
        <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
          <CheckCircle2 size={16} />
          <span>Passed</span>
        </div>
      </div>

      {/* Date & Time Ago Section */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-1.5 text-gray-500 text-sm">
          <Calendar size={14} />
          <span>
            Published: <span className="text-[#1a73e8]">{publishedDate}</span>
          </span>
        </div>
        <span className="bg-gray-100 text-gray-500 text-[10px] sm:text-xs px-2 py-0.5 rounded-full border border-gray-200">
          {timeAgo}
        </span>
      </div>

      {/* GPA Content Area */}
      <div className="bg-[#f0fff4] border border-[#c6f6d5] rounded-lg p-6 flex justify-center items-center">
        <div className="flex items-baseline gap-2">
          <span className="text-gray-500 font-bold text-sm sm:text-base uppercase tracking-widest">
            GPA
          </span>
          <span className="text-[#22c55e] text-3xl sm:text-4xl font-extrabold">
            {gpa}
          </span>
        </div>
      </div>
    </div>
  );
};

const AcademicResults = ({ rollNumber, setIsModalOpen }) => {
  // Tomar dewa details data
  const resultsData = [
    {
      semester: "1st Semester",
      gpa: "3.00",
      publishedDate: "11 March, 2025",
      timeAgo: "1 year ago",
    },
    {
      semester: "2nd Semester",
      gpa: "3.08",
      publishedDate: "11 March, 2025",
      timeAgo: "1 year ago",
    },
    {
      semester: "3rd Semester",
      gpa: "3.11",
      publishedDate: "26 October, 2025",
      timeAgo: "6 months ago",
    },
    {
      semester: "4th Semester",
      gpa: "3.03",
      publishedDate: "28 April, 2026",
      timeAgo: "Recent",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-10 px-4 mt-[350px]">
      <button
        onClick={() => setIsModalOpen(false)}
        className="text-black hover:text-gray-800 text-5xl fixed top-5 right-5"
      >
        &times;
      </button>
      <div className="max-w-2xl mx-auto mb-8 text-center sm:text-left">
        <h1 className="text-2xl font-bold text-gray-800">{rollNumber}</h1>
        <p className="text-gray-500 text-sm">
          All semester results are listed below
        </p>
      </div>

      {resultsData.map((data, index) => (
        <SemesterCard
          key={index}
          semester={data.semester}
          gpa={data.gpa}
          publishedDate={data.publishedDate}
          timeAgo={data.timeAgo}
        />
      ))}
    </div>
  );
};

export default AcademicResults;
