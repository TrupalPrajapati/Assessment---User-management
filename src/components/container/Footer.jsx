import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#333D4C] text-white">
      {/* Main Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand / About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">TRAWELL</h2>
          <p className="text-sm leading-relaxed">
            Explore the world with ease. Find destinations, plan trips, and
            make memories with TRAWELL.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-200 cursor-pointer">Home</li>
            <li className="hover:text-gray-200 cursor-pointer">About</li>
            <li className="hover:text-gray-200 cursor-pointer">Services</li>
            <li className="hover:text-gray-200 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-200 cursor-pointer">Trip Planning</li>
            <li className="hover:text-gray-200 cursor-pointer">Hotel Booking</li>
            <li className="hover:text-gray-200 cursor-pointer">Flight Deals</li>
            <li className="hover:text-gray-200 cursor-pointer">Guided Tours</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@trawell.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Ahmedabad, India</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/30 text-center py-4 text-sm">
        © {new Date().getFullYear()} <span className="font-semibold">TRAWELL</span>. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
