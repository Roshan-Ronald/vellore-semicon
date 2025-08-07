import React from "react";

const About = () => {
  return (
    <section className="py-20 px-6 bg-[#f7f7fa]" id="about">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#141942]">
            About Vellore Semicon
          </h2>
        </div>
        <div>
          <p className="text-base md:text-lg text-[#272939] mb-5">
            Vellore Semicon is a technology-driven company focused on delivering intelligent ESD (Electrostatic Discharge) monitoring solutions for industrial environments. We help electronics, pharmaceutical, aerospace, and cleanroom facilities maintain a static-safe workspace through real-time monitoring, data logging, and compliance automation.
          </p>
          <p className="text-base md:text-lg text-[#272939]">
            Our mission is to simplify ESD control by combining advanced hardware with smart, user-friendly software — helping companies reduce risk, improve product reliability, and meet global safety standards. With a commitment to precision, safety, and innovation, Vellore Semicon empowers teams to detect, prevent, and control static discharge events before they cause costly damage.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
