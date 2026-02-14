import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 bg-white border-t border-gray-300">
      <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left Section */}
        <div className="text-center md:text-left">
          <p className="text-gray-700 text-sm">
            © 2025 TeleMed. All rights reserved.
          </p>
          <p className="italic text-gray-600 mt-1 text-sm">
            Connect with us:
          </p>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start mt-3">
            <img
              className="h-8 w-8 mx-2 hover:scale-110 transition duration-200 cursor-pointer"
              src="assets/facebook.jpeg"
              alt="facebook"
            />
            <img
              className="h-8 w-8 mx-2 hover:scale-110 transition duration-200 cursor-pointer"
              src="assets/insta.jpeg"
              alt="instagram"
            />
            <img
              className="h-8 w-8 mx-2 hover:scale-110 transition duration-200 cursor-pointer"
              src="assets/twitter.jpeg"
              alt="twitter"
            />
          </div>
        </div>

        {/* Right Section (Logo) */}
        <div className="mt-6 md:mt-0">
          <img
            className="h-14 w-auto"
            src="assets/logo_final.png"
            alt="LinkedMed Logo"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
