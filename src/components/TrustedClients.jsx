import React from "react";

const clientLogos = [
  { src: "logoipsum-285.png", alt: "Logoipsum" },
  { src: "logoipsum-286.png", alt: "LOGO" },
  { src: "logoipsum-297.png", alt: "IPSUM" },
  { src: "logoipsum-311.png", alt: "Logoipsum" },
  { src: "logoipsum-317.png", alt: "Logoipsum" },

  { src: "logoipsum-325.png", alt: "Logoipsum" },
  { src: "logoipsum-338.png", alt: "logo ipsum" },
  { src: "logoipsum-339.png", alt: "logo ipsum" },
  { src: "logoipsum-340.png", alt: "Logoipsum" },
  { src: "logoipsum-342.png", alt: "logoipsum" }
];

const TrustedClients = () => (
  <section className="bg-white py-12 px-4 sm:px-6 md:py-16 md:px-6">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#18184D] mb-10 md:mb-12">
        Our Trusted Clients
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-18 gap-y-15 items-center justify-center cursor-pointer">
        {clientLogos.map((logo, idx) => (
          <div key={idx} className="flex items-center justify-center px-2">
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-8 sm:h-10 md:h-12 object-contain transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustedClients;
