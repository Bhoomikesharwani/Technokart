// import React from "react";
// import Link from "next/link";
// import {
//   FaTwitter,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaYoutube,
//   FaGithub,
// } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="bg-[#0A0F1C] text-gray-400 pt-24 pb-10 px-6 border-t border-white/10">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-14">

//         {/* Platform */}
//         <div>
//           <h3 className="text-white font-semibold text-2xl mb-5">Features</h3>
//           <ul className="space-y-4 text-base">
//             {[
//               "AI Internship Matching",
//               "Skill Gap Analysis",
//               "Resume Analyzer",
//               "Personalized Roadmap",
//               "Match Percentage Engine",
//             ].map((item, i) => (
//               <li key={i}>
//                 <Link
//                   href="/"
//                   className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
//                 >
//                   {item}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <h3 className="text-white font-semibold text-2xl mb-5">Platform</h3>
//           <ul className="space-y-4 text-base">
//             {[
//               "AI Matching Engine",
//               "Skill Graph Analyzer",
//               "Resume NLP Processor",
//               "Career Decision AI",
//               "Smart Internship Scoring System"
//             ].map((item, i) => (
//               <li key={i}>
//                 <Link
//                   href="/"
//                   className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
//                 >
//                   {item}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <h3 className="text-white font-semibold text-2xl mb-5">Use Cases</h3>
//           <ul className="space-y-4 text-base">
//             {["Students", "Freshers", "Career Switchers", "Engineering Students", "Self Learners"].map(
//               (item, i) => (
//                 <li key={i}>
//                   <Link
//                     href="/"
//                     className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
//                   >
//                     {item}
//                   </Link>
//                 </li>
//               ),
//             )}
//           </ul>
//         </div>

//         <div>
//           <h3 className="text-white font-semibold text-2xl mb-5">Resources</h3>
//           <ul className="space-y-4 text-base">
//             {[
//               "Resume Tips",
//               "Skill Roadmaps",
//               "Interview Preparation",
//               "Learning Guides",
//             ].map((item, i) => (
//               <li key={i}>
//                 <Link
//                   href="/"
//                   className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
//                 >
//                   {item}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Subscribe */}
//         <div>
//           <h3 className="text-white font-semibold text-2xl mb-5">Subscribe</h3>
//           <p className="text-gray-400 text-lg mb-4">
//             Get internship alerts & AI career tips straight to your inbox.
//           </p>

//           <div className="flex">
//             <input
//               type="email"
//               placeholder="Enter email"
//               className="px-4 py-3 w-full rounded-l-md bg-[#111827] text-white outline-none focus:ring-2 focus:ring-cyan-400 border border-white/10"
//             />
//             <button className="bg-[#3B82F6] hover:bg-[#2563EB] px-5 py-3 rounded-r-md text-white transition-all duration-300 shadow-lg shadow-blue-500/20">
//               Join
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Bottom */}
//       <div className="border-t border-white/10 mt-16 pt-6 px-6 md:px-22 flex flex-col md:flex-row justify-between items-center text-gray-500">

//         {/* LEFT LOGO */}
//         <Link href="/" className="text-5xl font-bold tracking-wide mb-6 md:mb-0">
//           <span className="text-white text-5xl">Internova</span>
//           <span className="text-cyan-400 text-4xl">AI</span>
//         </Link>

//         {/* RIGHT */}
//         <div className="flex flex-col items-center md:items-end space-y-3 text-center md:text-right">

//           <div className="flex gap-8 mb-4 text-lg text-gray-400">
//             <a href="#" className="hover:text-white transition">
//               <FaTwitter />
//             </a>
//             <a href="#" className="hover:text-white transition">
//               <FaFacebookF />
//             </a>
//             <a href="#" className="hover:text-white transition">
//               <FaInstagram />
//             </a>
//             <a href="#" className="hover:text-white transition">
//               <FaLinkedinIn />
//             </a>
//             <a href="#" className="hover:text-white transition">
//               <FaGithub />
//             </a>
//           </div>

//           <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm text-gray-500">
//             <p>© 2026 Internova AI, Inc.</p>
//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import Link from "next/link";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0A0F1C] text-gray-400 pt-24 pb-10 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-14">

        {/* Features */}
        <div>
          <h3 className="text-white font-semibold text-2xl mb-5">
            Features
          </h3>

          <ul className="space-y-4 text-base">
            {[
              "Smart Marketplace",
              "Student Rentals",
              "AI Recommendations",
              "Real-time Chat",
              "Secure Listings",
            ].map((item, i) => (
              <li key={i}>
                <Link
                  href="/"
                  className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Platform */}
        <div>
          <h3 className="text-white font-semibold text-2xl mb-5">
            Platform
          </h3>

          <ul className="space-y-4 text-base">
            {[
              "Campus Marketplace",
              "Rental Management",
              "AI Product Engine",
              "Messaging System",
              "Student Community",
            ].map((item, i) => (
              <li key={i}>
                <Link
                  href="/"
                  className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Use Cases */}
        <div>
          <h3 className="text-white font-semibold text-2xl mb-5">
            Use Cases
          </h3>

          <ul className="space-y-4 text-base">
            {[
              "College Students",
              "Hostel Residents",
              "Book Sellers",
              "Bike Rentals",
              "Freshers",
            ].map((item, i) => (
              <li key={i}>
                <Link
                  href="/"
                  className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold text-2xl mb-5">
            Resources
          </h3>

          <ul className="space-y-4 text-base">
            {[
              "Buying Guide",
              "Selling Tips",
              "Rental Support",
              "Campus Deals",
              "Help Center",
            ].map((item, i) => (
              <li key={i}>
                <Link
                  href="/"
                  className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-white font-semibold text-2xl mb-5">
            Subscribe
          </h3>

          <p className="text-gray-400 text-lg mb-4">
            Get latest listings, rental updates & student deals directly in
            your inbox.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter email"
              className="px-4 py-3 w-full rounded-l-md bg-[#111827] text-white outline-none focus:ring-2 focus:ring-orange-400 border border-white/10"
            />

            <button className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-r-md text-white transition-all duration-300 shadow-lg shadow-orange-500/20">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 mt-16 pt-6 px-6 md:px-22 flex flex-col md:flex-row justify-between items-center text-gray-500">

        {/* LEFT LOGO */}
        <Link
          href="/"
          className="text-5xl font-bold tracking-wide mb-6 md:mb-0"
        >
          <span className="text-white text-5xl">Techno</span>
          <span className="text-orange-500 text-4xl">Kart</span>
        </Link>

        {/* RIGHT */}
        <div className="flex flex-col items-center md:items-end space-y-3 text-center md:text-right">

          {/* Social Icons */}
          <div className="flex gap-8 mb-4 text-lg text-gray-400">
            <a href="#" className="hover:text-white transition">
              <FaTwitter />
            </a>

            <a href="#" className="hover:text-white transition">
              <FaFacebookF />
            </a>

            <a href="#" className="hover:text-white transition">
              <FaInstagram />
            </a>

            <a href="#" className="hover:text-white transition">
              <FaLinkedinIn />
            </a>

            <a href="#" className="hover:text-white transition">
              <FaGithub />
            </a>
          </div>

          {/* Copyright */}
          <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm text-gray-500">
            <p>© 2026 TechnoKart. All rights reserved.</p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;