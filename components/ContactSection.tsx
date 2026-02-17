"use client";

import { CometCard } from "./ui/comet-card";
import { Mail, Instagram, Linkedin, Twitter } from "lucide-react";

export default function ContactSection() {
  const contactMethods = [
    {
      title: "Email",
      description: "Drop us a line anytime.",
      icon: <Mail className="w-8 h-8 md:w-12 md:h-12 text-[#EDCBA8] group-hover:text-white transition-colors" />,
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=djsconsultancygroup@gmail.com",
      linkText: "djsconsultancygroup@gmail.com",
      code: "MAIL",
    },
    {
      title: "Instagram",
      description: "Follow our latest updates.",
      icon: <Instagram className="w-8 h-8 md:w-12 md:h-12 text-[#EDCBA8] group-hover:text-white transition-colors" />,
      link: "https://www.instagram.com/dcg.djsce?igsh=MWNudDRnNm1oZXh2ZA==",
      linkText: "@dcg.djsce",
      code: "INSTA",
    },
    {
      title: "LinkedIn",
      description: "Connect for opportunities.",
      icon: <Linkedin className="w-8 h-8 md:w-12 md:h-12 text-[#EDCBA8] group-hover:text-white transition-colors" />,
      link: "https://www.linkedin.com/company/djs-dcg/",
      linkText: "DJS Consulting Group",
      code: "LINK",
    },
    {
      title: "Twitter",
      description: "Follow us on Twitter.",
      icon: <Twitter className="w-8 h-8 md:w-12 md:h-12 text-[#EDCBA8] group-hover:text-white transition-colors" />,
      link: "https://x.com/DjsGroup53299",
      linkText: "@DjsGroup53299",
      code: "TWTR",
    },
  ];

  return (
    <section
      id="contact"
      data-nav="Contact"
      className="scroll-mt-24 pt-12 pb-6 md:pt-24 md:pb-12 bg-black text-white px-6 md:px-12 flex justify-center"
    >
      <div className="max-w-4xl w-full">
        <h2
          data-nav-marker="Contact"
          className="text-4xl font-bold text-center mb-6 md:mb-12"
        >
          Contact Us
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-6">
          {contactMethods.map((method, index) => (
            <CometCard key={index}>
              <a
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (method.title === "Email" && window.innerWidth < 768) {
                    e.preventDefault();
                    window.location.href = "mailto:djsconsultancygroup@gmail.com";
                  }
                }}
                className="group relative flex w-full cursor-pointer flex-col items-stretch rounded-[16px] border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-950 p-2.5 md:p-2 saturate-0 hover:saturate-100 transition-all duration-300 overflow-hidden"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "none",
                  opacity: 1,
                }}
              >
                <div className="absolute inset-0 opacity-80 mix-blend-screen pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-white-500/10 via-transparent to-transparent rounded-[16px]" />
                <div className="relative mx-1 md:mx-2 flex-1 z-10">
                  <div
                    className="relative mt-1 flex flex-shrink-0 items-center justify-center rounded-[16px] bg-zinc-900/50 overflow-hidden border border-white/5 aspect-square w-full"
                    style={{
                      boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10 transform transition-transform duration-500 hover:scale-110">
                      {method.icon}
                    </div>
                  </div>
                </div>
                <div className="relative z-10 mt-1 flex flex-shrink-0 items-center justify-center p-1 md:p-2 font-mono text-white">
                  <div className="text-xs md:text-sm font-semibold tracking-wide">{method.title}</div>
                </div>
              </a>
            </CometCard>
          ))}
        </div>
      </div>
    </section>
  );
}
