import React, { useState } from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: "Platform",
      links: ["Features", "Solutions", "Integrations", "Enterprise"]
    },
    {
      title: "Resources",
      links: ["Documentation", "API Reference", "Community", "Changelog"]
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Privacy Policy", "Terms of Service"]
    },
    {
      title: "Social",
      links: ["Twitter (X)", "LinkedIn", "Instagram", "GitHub"]
    }
  ];

  return (
    <footer className="bg-black text-[#86868b] pt-16 pb-8 px-6 font-sans border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        
        {/* Main Directory */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          {sections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-white text-[13px] font-semibold tracking-tight">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-[12px] hover:text-[#0071e3] transition-colors duration-300 ease-in-out"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Area */}
        <div className="pt-8 border-t border-white/10 flex flex-col gap-4">
          <p className="text-[11px] leading-relaxed">
            More ways to build: <span className="text-[#0071e3] cursor-pointer hover:underline">Find an Expert</span> or <span className="text-[#0071e3] cursor-pointer hover:underline">View Case Studies</span> near you. Or call 1-800-CREAGEN.
          </p>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-2">
            <div className="text-[11px] order-2 md:order-1">
              Copyright © {currentYear} CREAGEN Inc. All rights reserved.
            </div>
            
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] order-1 md:order-2">
              <a href="#" className="hover:text-white border-r border-white/10 pr-4">Privacy Policy</a>
              <a href="#" className="hover:text-white border-r border-white/10 pr-4">Terms of Use</a>
              <a href="#" className="hover:text-white border-r border-white/10 pr-4">Sales Policy</a>
              <a href="#" className="hover:text-white">Legal</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;