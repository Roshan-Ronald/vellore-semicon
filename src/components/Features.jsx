import React from "react";

const features = [
  {
    title: "Live Monitoring & Alerts",
    desc: "Get real-time updates on ESD risks and device status.",
  },
  {
    title: "Body Voltage Detection",
    desc: "Prevent static transfer at entry points.",
  },
  {
    title: "Easy Compliance",
    desc: "Generate audit-ready reports effortlessly.",
  },
  {
    title: "Multi-Zone Support",
    desc: "Monitor multiple lines or facilities in one place.",
  },
];

const Features = () => {
  return (
    <section className="bg-gray-100 py-12 px-4 sm:py-16 sm:px-8" id="features">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-8 sm:mb-10 mt-2 text-center sm:text-left">
          We Offer
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-gray-600 px-6 py-6 sm:px-7 sm:py-8 flex flex-col items-start hover:shadow-lg transition-shadow"
            >
              <span className="font-bold text-base text-blue-700 mb-2">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-semibold text-lg text-gray-900 mb-2 sm:mb-3">
                {item.title}
              </span>
              <span className="text-gray-500 text-sm sm:text-base leading-relaxed">
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
