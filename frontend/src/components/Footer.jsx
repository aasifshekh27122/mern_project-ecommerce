import React from "react";
import { assets } from "../assets/assets";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="w-full  md:w-2/3 text-gray-600">
            FAST MOVER – Men’s & Kids Wear At Fast Mover, we bring you the
            latest trends in men’s and kids’ fashion. Our men’s collection
            includes stylish shirts, t-shirts, jeans, and ethnic wear. For kids,
            we offer fun, comfortable, and trendy outfits for every occasion. We
            focus on quality fabrics and affordable prices without compromise.
            Fast Mover – where style meets comfort for every generation.
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">OUR SOCIAL MEDIA HANDLES</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>
              {" "}
              <a
                href="https://instagram.com/asif_x27" // apna Insta link daalo
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 text-3xl hover:scale-110 transition-transform"
              >
                <FaInstagram />
              </a>
              Asif Shekh
            </li>
            <li>
              {" "}
              <a
                href="https://instagram.com/asif_x27" // apna Insta link daalo
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 text-3xl hover:scale-110 transition-transform"
              >
                <FaInstagram />
              </a>
              Asif Shekh
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+91 8058223688</li>
            <li>aasifshekh.27.122@gmail.com</li>
            <li>
              {" "}
              <a
                href="https://wa.me/918058223688" // apna WhatsApp number daalo
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 text-3xl hover:scale-110 transition-transform"
              >
                <FaWhatsapp />
              </a>
              Contact
            </li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          @ All Rights of Fast Mover is Rserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
