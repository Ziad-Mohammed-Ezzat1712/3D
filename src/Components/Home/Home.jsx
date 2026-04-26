import React from 'react'
import logo from "/public/logo.png";

import { FaFacebookF, FaInstagram, FaTiktok,FaWhatsapp,FaPhoneAlt  } from "react-icons/fa";



export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-r from-[#b89f4f] via-neutral-800 to-black text-white">
      
      <img
        src={logo}
        alt="logo"
        className=" h-full mg:pr-18 pr-10 py-0 -mb-6.25"
      />

      <h1 className="text-2xl font-bold mb-6">Our Social Media</h1>

      <div className="flex flex-col gap-4 w-64">

        <a 
          href="https://www.tiktok.com/@elsakadentalclinic" 
          target="_blank" 
          className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-black py-3 rounded-lg hover:scale-105 transition"
        >
          <FaTiktok size={20} />
          TikTok
        </a>

        <a 
          href="https://www.facebook.com/share/1BCvt2nuyx/" 
          target="_blank" 
          className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-blue-600 py-3 rounded-lg hover:scale-105 transition"
        >
          <FaFacebookF size={20} />
          Facebook
        </a>

        <a 
          href="https://www.instagram.com/elsakaclinic?igsh=MXY2MGp2bDRwY2lxZw==" 
          target="_blank" 
          className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-linear-to-r from-pink-600 to-yellow-500 py-3 rounded-lg hover:scale-105 transition"
        >
          <FaInstagram size={20} />
          Instagram
        </a>
           <a 
          href="https://wa.me/201110667299" 
          target="_blank" 
          className="flex items-center font-semibold hover:font-bold justify-center gap-5 bg-[#0e8e37] py-3 rounded-lg hover:scale-105 transition"
        >
          <FaWhatsapp size={22} />
          Whatsapp
        </a>
               <a 
          href="tel:+201110667299" 
          target="_blank" 
          className="flex items-center font-semibold hover:font-bold justify-center gap-5 bg-[#063f78] py-3 rounded-lg hover:scale-105 transition"
        >
          <FaPhoneAlt size={22} />
          Call Us
        </a>
        


      </div>
    </div>
  );
}
