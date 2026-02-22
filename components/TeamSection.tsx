'use client'

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProfileCard from "./ui/ProfileCard";
import { CardHoverEffect } from "./ui/CardHoverEffect";

const teamMembers = [
  { id: 1, name: "Member 1", title: "Frontend Developer", avatarUrl: "/avatars/member1.jpg", description: "Loves React and clean UI design.", handle: "member1" },
  { id: 2, name: "Member 2", title: "Backend Developer", avatarUrl: "/avatars/member2.jpg", description: "Handles APIs and database management.", handle: "member2" },
  { id: 3, name: "Member 3", title: "UI/UX Designer", avatarUrl: "/avatars/member3.jpg", description: "Crafts intuitive and beautiful interfaces.", handle: "member3" },
  { id: 4, name: "Member 4", title: "Fullstack Developer", avatarUrl: "/avatars/member4.jpg", description: "Enjoys building end-to-end solutions.", handle: "member4" },
  { id: 5, name: "Member 5", title: "QA Engineer", avatarUrl: "/avatars/member5.jpg", description: "Ensures smooth and bug-free releases.", handle: "member5" },
  { id: 6, name: "Member 6", title: "DevOps Engineer", avatarUrl: "/avatars/member6.jpg", description: "Automates infrastructure and deployments.", handle: "member6" },
  { id: 7, name: "Member 7", title: "Data Scientist", avatarUrl: "/avatars/member7.jpg", description: "Analyzes data to extract insights.", handle: "member7" },
  { id: 8, name: "Member 8", title: "Mobile Developer", avatarUrl: "/avatars/member8.jpg", description: "Builds cross-platform mobile apps.", handle: "member8" },
  { id: 9, name: "Member 9", title: "Cloud Engineer", avatarUrl: "/avatars/member9.jpg", description: "Manages cloud infrastructure efficiently.", handle: "member9" },
  { id: 10, name: "Member 10", title: "Security Engineer", avatarUrl: "/avatars/member10.jpg", description: "Ensures systems are secure and compliant.", handle: "member10" },
  { id: 11, name: "Member 11", title: "AI Researcher", avatarUrl: "/avatars/member11.jpg", description: "Explores AI models and algorithms.", handle: "member11" },
  { id: 12, name: "Member 12", title: "Project Manager", avatarUrl: "/avatars/member12.jpg", description: "Coordinates projects and ensures timely delivery.", handle: "member12" },
];

const mentors = [
  { id: 1, name: "Mentor", title: "Professor of Computer Science", avatarUrl: "/avatars/mentor.jpg", description: "Specializes in AI and machine learning.", handle: "mentor" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const TeamSection: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const isSingleMember = teamMembers.length === 1;
  const single = teamMembers[0];

  return (
    <section
      id="team"
      data-nav="Team"
      className="w-full mx-auto overflow-x-hidden overflow-y-visible"
    >
      <div className="px-4 md:px-8 pt-12 md:pt-16 pb-6 md:pb-8">
        <h2
          data-nav-marker="Team"
          className="text-2xl md:text-3xl font-bold mb-4 md:mb-5 text-center text-white drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]"
        >
          <span className="heading-chip">Our Mentor</span>
        </h2>

        <div className="flex justify-center items-center mb-4 md:mb-6 w-full">
          {mentors.map((mentor) => (
            <motion.div
              key={mentor.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-xs md:max-w-sm lg:max-w-xs overflow-hidden"
            >
              <CardHoverEffect className="w-full h-full" variant="mentor">
                <ProfileCard
                  name={mentor.name}
                  title={mentor.title}
                  handle={mentor.handle}
                  avatarUrl={mentor.avatarUrl}
                  showUserInfo={true}
                  enableTilt={!isMobile}
                  behindGlowEnabled={false}
                  className="w-full"
                  large={true}
                />
              </CardHoverEffect>
            </motion.div>
          ))}
        </div>

        <div className="w-full mb-4 md:mb-6 border-b border-white/10" />

        <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-center text-white drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]">
          <span className="heading-chip">Our Team</span>
        </h2>
      </div>

      {isSingleMember ? (
        <div className="single-team-hero mt-4">
          <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center px-4 md:px-8">
            <div className="space-y-4 md:space-y-6 text-center lg:text-left">
              <h3 className="text-3xl md:text-4xl font-semibold">
                {single.name}
              </h3>
              <p className="text-lg md:text-xl text-gray-300">
                {single.title}
              </p>
              <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto lg:mx-0">
                {single.description ||
                  "Part of our core team ensuring everything runs smoothly and effectively."}
              </p>
            </div>

            <motion.div
              key={single.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="w-full flex justify-center"
            >
              <div className="w-full max-w-xl overflow-hidden">
                <CardHoverEffect className="w-full h-full" variant="mentor">
                  <ProfileCard
                    name={single.name}
                    title={single.title}
                    handle={single.handle}
                    avatarUrl={single.avatarUrl}
                    showUserInfo={true}
                    enableTilt={!isMobile}
                    large={true}
                    className="w-full"
                  />
                </CardHoverEffect>
              </div>
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="px-2 md:px-8 pb-8 md:pb-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-[1200px] w-full mx-auto overflow-visible justify-items-stretch mt-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  ease: "easeOut",
                  delay: (index % 4) * 0.06,
                }}
                className="w-full flex justify-center"
              >
                <div className="w-full lg:max-w-xs overflow-hidden">
                  <CardHoverEffect className="w-full h-full">
                    <ProfileCard
                      name={member.name}
                      title={member.title}
                      handle={member.handle}
                      avatarUrl={member.avatarUrl}
                      showUserInfo={true}
                      enableTilt={!isMobile}
                      className="w-full"
                    />
                  </CardHoverEffect>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default TeamSection;
