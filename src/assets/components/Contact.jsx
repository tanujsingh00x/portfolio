import React from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="py-5 px-4 text-white mt-10" id="contact">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-10">
          Contact Me!
        </h2>

        <form className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="bg-white text-black p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="bg-white text-black p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="tel"
              placeholder="Mobile Number"
              className="bg-white text-black p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <input
              type="text"
              placeholder="Email Subject"
              className="bg-white text-black p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          {/* Message Box */}
          <textarea
            placeholder="Your Message"
            rows="5"
            className="bg-white text-black p-3 rounded-md w-full h-63 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          ></textarea>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-black text-white font-semibold px-6 py-3 rounded-full shadow-lg cursor-pointer hover:scale-105 transition-transform"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
      <div className="flex flex-col gap-5 justify-around mt-10 ml-7 lg:ml-0 lg:flex-row lg:gap-0">
        <div className="flex items-center justify-center gap-3 w-60 h-10 bg-white text-black rounded-3xl px-2 hover:bg-black hover:text-white">
          <FaPhoneAlt />
          <span>+91 9166654190</span>
        </div>

        <div className="flex items-center justify-center gap-3 w-80 lg:w-100 h-10 bg-white text-black rounded-3xl px-2 hover:bg-black hover:text-white">
          <FaEnvelope />
          <span>tanujsinghchoudhary00x@gmail.com</span>
        </div>
        <div className="flex items-center justify-center gap-3 w-60 h-10 bg-white text-black rounded-3xl px-2 hover:bg-black hover:text-white">
          <FaMapMarkerAlt />
          <span>Gurugram, Haryana</span>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
