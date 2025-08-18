import React, { useState } from "react";

const nameRegex = /^[A-Za-z]+$/;
const mobileRegex = /^[6-9]\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    mobileNumber: "",
    mailId: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    mobileNumber: "",
    mailId: "",
    message: "",
  });

  const validateField = (name, value) => {
    switch (name) {
      case "firstName":
        if (!value.trim()) return "First Name is required";
        if (!nameRegex.test(value.trim())) return "Only alphabets allowed";
        return "";
      case "lastName":
        if (!value.trim()) return "Last Name is required";
        if (!nameRegex.test(value.trim())) return "Only alphabets allowed";
        return "";
      case "companyName":
        if (!value.trim()) return "Company Name is required";
        return "";
      case "mobileNumber":
        if (!value) return "Mobile Number is required";
        if (!mobileRegex.test(value)) return "Enter valid 10 digit number starting with 6-9";
        return "";
      case "mailId":
        if (!value) return "Email is required";
        if (!emailRegex.test(value)) return "Enter a valid email address";
        return "";
      case "message":
        if (!value.trim()) return "Message cannot be empty";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;
    if (name === "mobileNumber") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }
    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, updatedValue),
    }));
  };

  const isFormValid =
    Object.values(errors).every((err) => err === "") &&
    Object.values(formData).every((value) => value !== "");

  const inputClass = (error) =>
    `border px-3 py-2 rounded-md focus:ring-2 focus:outline-none text-sm border-black ${
      error ? "border-red-500 focus:ring-red-300" : "focus:ring-[#CB6B2C]/30"
    }`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    alert(`Submitted Details:
First Name: ${formData.firstName}
Last Name: ${formData.lastName}
Company Name: ${formData.companyName}
Mobile Number: ${formData.mobileNumber}
Mail Id: ${formData.mailId}
Message: ${formData.message}`);
  };

  return (
    <section className="bg-[#fafafa] py-10 px-4 sm:py-16 sm:px-8 lg:py-20" id="contact">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#18184D] mb-2 sm:mb-4">
            Contact Us
          </h2>
          <p className="text-gray-700 mb-4 sm:mb-6 text-base sm:text-lg">
            Whether you run a small facility or manage a multi-site operation,
            we’re here to help you choose the right ESD monitoring solution for your needs.
          </p>
          <ul className="space-y-2 sm:space-y-3 text-gray-800 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 text-xs">✔</span>
              <span>Learn how Vellore Semicon can secure your facility</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 text-xs">✔</span>
              <span>Find the right setup for your industry or zone</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 text-xs">✔</span>
              <span>Schedule a personalized product demo</span>
            </li>
          </ul>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-white px-3 py-6 sm:px-6 sm:py-6 rounded-xl flex flex-col gap-4 w-full shadow-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="Your First Name"
                value={formData.firstName}
                onChange={handleChange}
                className={inputClass(errors.firstName)}
                autoComplete="off"
              />
              {errors.firstName && <span className="text-red-500 text-xs mt-1">{errors.firstName}</span>}
            </div>
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Your Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className={inputClass(errors.lastName)}
                autoComplete="off"
              />
              {errors.lastName && <span className="text-red-500 text-xs mt-1">{errors.lastName}</span>}
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-xs sm:text-sm text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              name="companyName"
              placeholder="Your Company Name"
              value={formData.companyName}
              onChange={handleChange}
              className={inputClass(errors.companyName)}
            />
            {errors.companyName && <span className="text-red-500 text-xs mt-1">{errors.companyName}</span>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">Mobile Number</label>
              <input
                type="text"
                name="mobileNumber"
                placeholder="+91"
                value={formData.mobileNumber}
                onChange={handleChange}
                className={inputClass(errors.mobileNumber)}
                autoComplete="off"
              />
              {errors.mobileNumber && <span className="text-red-500 text-xs mt-1">{errors.mobileNumber}</span>}
            </div>
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">Mail Id</label>
              <input
                type="email"
                name="mailId"
                placeholder="Your Mail Id"
                value={formData.mailId}
                onChange={handleChange}
                className={inputClass(errors.mailId)}
                autoComplete="off"
              />
              {errors.mailId && <span className="text-red-500 text-xs mt-1">{errors.mailId}</span>}
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-xs sm:text-sm text-gray-700 mb-1">What can we help you with?</label>
            <textarea
              rows={4}
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className={inputClass(errors.message) + " resize-none"}
            />
            {errors.message && <span className="text-red-500 text-xs mt-1">{errors.message}</span>}
          </div>
          <button
            type="submit"
            disabled={!isFormValid}
            className={`mt-1 w-full sm:w-36 text-white py-2 rounded text-base font-medium transition ${
              isFormValid
                ? "bg-[#CB6B2C] hover:bg-[#a55923] cursor-pointer"
                : "bg-[#CB6B2C] cursor-not-allowed"
            }`}
          >
            Enquire
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
