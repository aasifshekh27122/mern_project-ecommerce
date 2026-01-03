import React from "react";
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

// MyOwn.jsx
// Updated to use React Icons for WhatsApp and Instagram

export default function MyOwn() {
  const whatsappNumber = "+918058223688";
  const whatsappLink = `https://wa.me/91${whatsappNumber.replace(/[^0-9]/g, "").slice(-10)}`;
  const instaHandle = "asif_x27";
  const instaLink = `https://instagram.com/${instaHandle}`;

  return (
    <section className="max-w-xl mx-auto my-8 p-6 bg-white shadow-lg rounded-2xl border border-gray-100">
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-400 
            flex items-center justify-center text-white text-2xl font-extrabold 
            aspect-square w-16 sm:w-20 md:w-24 lg:w-28">
          AS
        </div>
        <div>
          <h3 className="text-xl font-bold">Aasif — Web Developer</h3>
          <p className="text-sm text-gray-600">I am an engineer. If anyone wants to get a website made — contact me.</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-lg border hover:shadow-md transition"
        >
          <FaWhatsapp className="text-green-500 text-2xl" />
          <div>
            <div className="text-sm font-medium">WhatsApp</div>
            <div className="text-xs text-gray-600">{whatsappNumber}</div>
          </div>
        </a>

        <a
          href={instaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-lg border hover:shadow-md transition"
        >
          <FaInstagram className="text-pink-500 text-2xl" />
          <div>
            <div className="text-sm font-medium">Instagram</div>
            <div className="text-xs text-gray-600">@{instaHandle}</div>
          </div>
        </a>
      </div>

      <div className="mt-5 text-sm text-gray-600">
        <p>Services: Responsive websites, e-commerce stores, landing pages, web apps — sabhi tarah ki sites banata hu.</p>
        
      </div>

      <div className="mt-6 flex justify-end">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-2 rounded-full border font-semibold hover:shadow-md transition"
        >
          Contact Now
        </a>
      </div>
    </section>
  );
}