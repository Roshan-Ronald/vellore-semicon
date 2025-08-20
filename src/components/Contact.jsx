import React from "react";
import { useForm } from "react-hook-form";

const nameRegex = /^[A-Za-z]+$/;
const mobileRegex = /^[6-9]\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      mobileNumber: "",
      mailId: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    alert(`Submitted Details:
First Name: ${data.firstName}
Last Name: ${data.lastName}
Company Name: ${data.companyName}
Mobile Number: ${data.mobileNumber}
Mail Id: ${data.mailId}
Message: ${data.message}`);
    reset();
  };

  const inputClass = (error) =>
    `border px-3 py-2 rounded-md focus:ring-2 focus:outline-none text-sm border-black ${
      error ? "border-red-500 focus:ring-red-300" : "focus:ring-[#CB6B2C]/30"
    }`;

  const handleMobileInput = (e) => {
    const filtered = e.target.value.replace(/\D/g, "").slice(0, 10);
    e.target.value = filtered;
  };

  return (
    <section
      className="bg-[#fafafa] py-10 px-4 sm:py-16 sm:px-8 lg:py-20"
      id="contact"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#18184D] mb-2 sm:mb-4">
            Contact Us
          </h2>
          <p className="text-gray-700 mb-4 sm:mb-6 text-base sm:text-lg">
            Whether you run a small facility or manage a multi-site operation,
            we’re here to help you choose the right ESD monitoring solution for
            your needs.
          </p>
          <ul className="space-y-2 sm:space-y-3 text-gray-800 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 text-xs">
                ✔
              </span>
              <span>Learn how Vellore Semicon can secure your facility</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 text-xs">
                ✔
              </span>
              <span>Find the right setup for your industry or zone</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-700 text-xs">
                ✔
              </span>
              <span>Schedule a personalized product demo</span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white px-3 py-6 sm:px-6 sm:py-6 rounded-xl flex flex-col gap-4 w-full shadow-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">
                First Name
              </label>
              <input
                type="text"
                placeholder="Your First Name"
                maxLength={20}
                className={inputClass(errors.firstName)}
                autoComplete="off"
                {...register("firstName", {
                  required: "First Name is required",
                  minLength: {
                    value: 1,
                    message: "First name must be at least 1 character",
                  },
                  pattern: {
                    value: nameRegex,
                    message: "Only alphabets allowed",
                  },
                })}
              />
              {errors.firstName && (
                <span className="text-red-500 text-xs mt-1">
                  {errors.firstName.message}
                </span>
              )}
            </div>

            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Your Last Name"
                maxLength={20}
                className={inputClass(errors.lastName)}
                autoComplete="off"
                {...register("lastName", {
                  required: "Last Name is required",
                  minLength: {
                    value: 1,
                    message: "Last name must be at least 1 character",
                  },
                  pattern: {
                    value: nameRegex,
                    message: "Only alphabets allowed",
                  },
                })}
              />
              {errors.lastName && (
                <span className="text-red-500 text-xs mt-1">
                  {errors.lastName.message}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-xs sm:text-sm text-gray-700 mb-1">
              Company Name
            </label>
            <input
              type="text"
              placeholder="Your Company Name"
              maxLength={20}
              className={inputClass(errors.companyName)}
              {...register("companyName", {
                required: "Company Name is required",
              })}
            />
            {errors.companyName && (
              <span className="text-red-500 text-xs mt-1">
                {errors.companyName.message}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">
                Mobile Number
              </label>
              <input
                type="text"
                placeholder="+91"
                className={inputClass(errors.mobileNumber)}
                autoComplete="off"
                onInput={handleMobileInput}
                {...register("mobileNumber", {
                  required: "Mobile Number is required",
                  pattern: {
                    value: mobileRegex,
                    message: "Enter valid 10 digit number starting with 6-9",
                  },
                })}
              />
              {errors.mobileNumber && (
                <span className="text-red-500 text-xs mt-1">
                  {errors.mobileNumber.message}
                </span>
              )}
            </div>

            <div className="flex flex-col">
              <label className="text-xs sm:text-sm text-gray-700 mb-1">
                Mail Id
              </label>
              <input
                type="email"
                placeholder="Your Mail Id"
                className={inputClass(errors.mailId)}
                autoComplete="off"
                {...register("mailId", {
                  required: "Email is required",
                  pattern: {
                    value: emailRegex,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.mailId && (
                <span className="text-red-500 text-xs mt-1">
                  {errors.mailId.message}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-xs sm:text-sm text-gray-700 mb-1">
              What can we help you with?
            </label>
            <textarea
              rows={4}
              placeholder="Your Message"
              maxLength={200}
              className={inputClass(errors.message) + " resize-none"}
              {...register("message", {
                required: "Message cannot be empty",
              })}
            />
            {errors.message && (
              <span className="text-red-500 text-xs mt-1">
                {errors.message.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className={`mt-1 w-full sm:w-36 text-white py-2 rounded text-base font-medium transition ${
              isValid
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
