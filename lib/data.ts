import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";

import ReactFood from '@/public/ReactFood.jpg'
// import ReactOpinion from '@/public/ReactOpinion.jpg'
import ReactChat from '@/public/ReactChat.jpg'
import ReactAuth from '@/public/ReactAuth.jpg'
import FarmersMarket from "@/public/FarmersMarket.jpg"
import Inflow from "@/public/InFlow.jpg"
//1440 × 900
export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
    {
    title: "Completed Higher Secondary Certificate (HSC)",
    location: "St. Joseph Higher Secondary School, Dhaka",
    description:
      "Completed Higher Secondary Certificate (HSC) examination from Saint Joseph Higher Secondary School, located in Mohammadpur, Dhaka",
    icon: React.createElement(LuGraduationCap),
    date: "2021",
  },
  {
    title: "B.Sc. in Computer Science & Engineering (CSE)",
    location: "BRAC University, Dhaka",
    description:
      "Graduated with a Bachelor of Science in Computer Science & Engineering (CSE) from BRAC University. Gained strong knowledge in software engineering, data structures, algorithms, and full-stack development.",
    icon: React.createElement(LuGraduationCap),
    date: "2022 - 2026",
    address: "Kha 224, Pragati Sarani, Dhaka 1212",
  },
  // {
  //   title: "Graduated bootcamp",
  //   location: "Miami, FL",
  //   description:
  //     "I graduated after 6 months of studying. I immediately found a job as a front-end developer.",
  //   icon: React.createElement(LuGraduationCap),
  //   date: "2019",
  // },
  // {
  //   title: "Front-End Developer",
  //   location: "Orlando, FL",
  //   description:
  //     "I worked as a front-end developer for 2 years in 1 job and 1 year in another job. I also upskilled to the full stack.",
  //   icon: React.createElement(CgWorkAlt),
  //   date: "2019 - 2021",
  // },
  // {
  //   title: "Full-Stack Developer",
  //   location: "Houston, TX",
  //   description:
  //     "I'm now a full-stack developer working as a freelancer. My stack includes React, Next.js, TypeScript, Tailwind, Prisma and MongoDB. I'm open to full-time opportunities.",
  //   icon: React.createElement(FaReact),
  //   date: "2021 - present",
  // },
] as const;

export const projectsData = [
  {
  title: "Farmers Market",
  description:
    "Developed a fully functional agriculture e-commerce platform during university coursework where farmers can sell products directly and customers can purchase them online. Built features like product management, shopping cart, search & filtering, and database integration.",
  tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  imageUrl: FarmersMarket,
  githubUrl: "https://github.com/InteSir/Agriculture_Management",
  demoUrl: "https://inaragro.site.je"
  },
  {
  title: "InFlow – Personal Expense Tracker",
  description:
    "Built a full-stack AI-powered expense tracking platform with advanced analytics, recurring transactions, automated financial reports, and premium subscriptions. Implemented enterprise-level authentication including JWT, Google OAuth, email verification, 2FA, session management, and integrated Gemini AI for receipt scanning and personalized financial insights.",
  tags: [
    "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Redux Toolkit",
    "Tailwind CSS",
    "Cron-Job",
    "JWT",
    "Stripe",
    "Gemini AI"
  ],
  imageUrl: Inflow,
  githubUrl: "https://github.com/InteSir/InFlow",
  demoUrl: "https://in-flow-three.vercel.app"
},
  // {
  //   title: "Real-time Chat Application",
  //   description:
  //     "Created while learning real-time web communication using Socket.io. The app supports instant messaging between users, along with filtering and sorting of chat rooms.",
  //   tags: ["React", "SocketIo", "NodeJs", "Vanilla CSS", "Axios"],
  //   imageUrl: ReactChat,
  // },
  // {
  //   title: "React Food App",
  //   description:
  //     "This project features a modern food ordering interface built with React and Node.js, allowing users to browse menus and place orders.",
  //   tags: ["React", "ExpressJs", "MongoDB", "Vanilla CSS", "NodeJs"],
  //   imageUrl: ReactFood,
  // },
  
  // {
  //   title: "Authentication System",
  //   description:
  //     "Built this authentication project which includes user registration, login with JWT authentication, email verification, and password recovery using NodeMailer.",
  //   tags: ["React", "JWT", "NodeMailer", "Tailwind", "Toastify","Cookie-parser"],
  //   imageUrl: ReactAuth,
  // },

  //   {
  //   title: "User Feedback Platform",
  //   description:
  //     "Users can post public opinions or suggestions for companies, and all feedback data is managed with Express.js and MongoDB.",
  //   tags: ["React", "NodeJs", "ExpressJs", "Tailwind", "Redux"],
  //   imageUrl: ReactOpinion,
  // },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "PHP",
  "MySQL",
  "React",
  "Next.js",
  "Node.js",
  "Git",
  "Tailwind",
  "MongoDB",
  "Redux",
  "Socket.io",
  "Stripe",
  "Express",
  "PostgreSQL",
  "Python",
  "JWT",
  "Docker",
] as const;