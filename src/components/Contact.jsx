import React, { useState } from "react";

const nameRegex = /^[A-Za-z]+$/;
const mobileRegex = /^[6-9]\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [firstName, setFirstName] = useState("");
  const [firstNameTouched, setFirstNameTouched] = useState(false);

  const [lastName, setLastName] = useState("");
  const [lastNameTouched, setLastNameTouched] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [companyNameTouched, setCompanyNameTouched] = useState(false);

  const [mobileNumber, setMobileNumber] = useState("");
  const [mobileTouched, setMobileTouched] = useState(false);

  const [mailId, setMailId] = useState("");
  const [mailTouched, setMailTouched] = useState(false);

  const [message, setMessage] = useState("");
  const [messageTouched, setMessageTouched] = useState(false);

  const isFirstNameValid = nameRegex.test(firstName.trim());
  const firstNameError = firstNameTouched && !isFirstNameValid
    ? (firstName.trim() === "" ? "First Name is required" : "Only alphabets allowed")
    : "";

  const isLastNameValid = nameRegex.test(lastName.trim());
  const lastNameError = lastNameTouched && !isLastNameValid
    ? (lastName.trim() === "" ? "Last Name is required" : "Only alphabets allowed")
    : "";

  const isCompanyNameValid = companyName.trim() !== "";
  const companyNameError = companyNameTouched && !isCompanyNameValid
    ? "Company Name is required"
    : "";

  const isMobileValid = mobileRegex.test(mobileNumber);
  const mobileError =
    mobileTouched && !isMobileValid
      ? (mobileNumber === ""
          ? "Mobile Number is required"
          : "Enter valid 10 digit number starting with 6-9")
      : "";

  const isMailIdValid = emailRegex.test(mailId);
  const mailError =
    mailTouched && !isMailIdValid
      ? (mailId === ""
          ? "Email is required"
          : "Enter a valid email address")
      : "";

  const isMessageValid = message.trim() !== "";
  const messageError =
    messageTouched && !isMessageValid ? "Message cannot be empty" : "";

  const isFormValid =
    isFirstNameValid &&
    isLastNameValid &&
    isCompanyNameValid &&
    isMobileValid &&
    isMailIdValid &&
    isMessageValid;

  const inputClass = (isValid, touched) =>
    `border px-3 py-2 rounded-md focus:ring-2 focus:outline-none text-sm border-black focus:ring-[#CB6B2C]/30 ${
      touched && !isValid ? "border-red-500 focus:ring-red-300" : ""
    }`;

  const handleNameInput = (setter) => (e) => {
    const value = e.target.value;
    if (value === "" || nameRegex.test(value)) {
      setter(value);
    }
  };

  const handleMobileInput = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 10) value = value.slice(0, 10);
    setMobileNumber(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFirstNameTouched(true);
    setLastNameTouched(true);
    setCompanyNameTouched(true);
    setMobileTouched(true);
    setMailTouched(true);
    setMessageTouched(true);
    if (!isFormValid) return;
    alert(`Submitted Details:

First Name: ${firstName}
Last Name: ${lastName}
Company Name: ${companyName}
Mobile Number: ${mobileNumber}
Mail Id: ${mailId}
Message: ${message}
`);
  };

  return (
    <section className="bg-[#fafafa] py-10 px-4 sm:py-16 sm:px-8 lg:py-20" id="contact">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#18184D] mb-2 sm:mb-4">Contact Us</h2>
          <p className="text-gray-700 mb-4 sm:mb-6 text-base sm:text-lg">
            Whether you run a small facility or manage a multi-site operation, we’re here to help you choose the right ESD monitoring solution for your needs.
          </p>
          <ul className="space-y-2 sm:space-y-3 text-gray-800 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 bg-[#ffff] text-white text-xs sm:text-sm">
                ✔
              </span>
              <span>Learn how Vellore Semicon can secure your facility</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 bg-[#ffff] text-white text-xs sm:text-sm">
                ✔
              </span>
              <span>Find the right setup for your industry or zone</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 bg-[#ffff] text-white text-xs sm:text-sm">
                ✔
              </span>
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
                placeholder="Your First Name"
                value={firstName}
                onChange={handleNameInput(setFirstName)}
                onBlur={() => setFirstNameTouched(true)}
                className={inputClass(isFirstNameValid, firstNameTouched)}
                autoComplete="off"
              />
              {firstNameError && (
                <span className="text-red-500 text-xs mt-1">{firstNameError}</span>
              )}
            </div>
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                placeholder="Your Last Name"
                value={lastName}
                onChange={handleNameInput(setLastName)}
                onBlur={() => setLastNameTouched(true)}
                className={inputClass(isLastNameValid, lastNameTouched)}
                autoComplete="off"
              />
              {lastNameError && (
                <span className="text-red-500 text-xs mt-1">{lastNameError}</span>
              )}
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-xs sm:text-sm text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              placeholder="Your Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              onBlur={() => setCompanyNameTouched(true)}
              className={inputClass(isCompanyNameValid, companyNameTouched)}
            />
            {companyNameError && (
              <span className="text-red-500 text-xs mt-1">{companyNameError}</span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">Mobile Number</label>
              <input
                type="text"
                maxLength={10}
                placeholder="+91"
                value={mobileNumber}
                onChange={handleMobileInput}
                onBlur={() => setMobileTouched(true)}
                className={inputClass(isMobileValid, mobileTouched)}
                autoComplete="off"
              />
              {mobileError && (
                <span className="text-red-500 text-xs mt-1">{mobileError}</span>
              )}
            </div>
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">Mail Id</label>
              <input
                type="email"
                placeholder="Your Mail Id"
                value={mailId}
                onChange={(e) => setMailId(e.target.value)}
                onBlur={() => setMailTouched(true)}
                className={inputClass(isMailIdValid, mailTouched)}
                autoComplete="off"
              />
              {mailError && (
                <span className="text-red-500 text-xs mt-1">{mailError}</span>
              )}
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-xs sm:text-sm text-gray-700 mb-1">What can we help you with?</label>
            <textarea
              rows={4}
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onBlur={() => setMessageTouched(true)}
              className={inputClass(isMessageValid, messageTouched) + " resize-none"}
            />
            {messageError && (
              <span className="text-red-500 text-xs mt-1">{messageError}</span>
            )}
          </div>
          <button
            type="submit"
            disabled={!isFormValid}
            className={`mt-1 w-full sm:w-36 text-white py-2 rounded text-base font-medium transition
              ${
                isFormValid
                  ? "bg-[#CB6B2C] hover:bg-[#a55923] cursor-pointer"
                  : "bg-[#CB6B2C] cursor-not-allowed"
              }
            `}
          >
            Enquire
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
