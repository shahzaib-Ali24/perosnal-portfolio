import { link } from "fs";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
     { name: "Contact", link: "#Contact" },
  
];

export const gridItems = [
  {
    id: 1,
    title: "I value open communication to ensure strong collaboration and successful outcomes. ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-ful",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Available for collaboration across multiple time zones.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Continuously evolving my skills to build modern, efficient, and scalable web solutions.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center ",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Creating thoughtful and performant user interfaces..",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently building a portfolio website to showcase my projects and skills.",
    description: " What You Need to Know",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
  id: 1,
  title: "Personal Portfolio Website",
  des: "Designed and developed my personal portfolio to showcase my skills, learning journey, and front-end development experience using modern web technologies.",
  img: "/p1.svg",
  iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
  link: "https://github.com/shahzaib-Ali24",
},
{
  id: 2,
  title: "Application / Careers Page",
  des: "Built an application page with a structured layout and form design, focusing on usability, responsiveness, and clean UI as part of my learning and practice.",
  img: "/p2.svg",
  iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
  link: "https://github.com/shahzaib-Ali24",
},
{
  id: 3,
  title: "E-commerce UI Enhancements",
  des: "Contributed to the design and front-end improvements of my company’s e-commerce website, focusing on layout refinement, responsiveness, and user experience.",
  img: "/p3.svg",
  iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
  link: "https://github.com/shahzaib-Ali24",
},
{
  id: 4,
  title: "Front-End Practice Projects",
  des: "Worked on small front-end components and layouts to strengthen my understanding of modern UI development, responsiveness, and clean code practices.",
  img: "/p4.svg",
  iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
  link: "https://github.com/shahzaib-Ali24",
},
];

export const testimonials = [
  {
  quote:
    "I transitioned into front-end development with a strong technical foundation. My background in IT and networking helps to understand systems deeply while building clean and reliable user interfaces.",
  name: "Career Transition",
  title: "From IT to Front-End Development",
},
{
  quote:
    "With hands-on experience in developing an e-commerce platform, I focuses on writing clean code, improving UI performance, and learning modern front-end practices using Next.js.",
  name: "Professional Experience",
  title: "Front-End Web Developer",
},
{
  quote:
    "I values growth, adaptability, and continuous learning. MY journey from Network Technician to Front-End Developer reflects  dedication to building real-world solutions.",
  name: "Development Mindset",
  title: "Continuous Learning & Growth",
},
{
  quote:
    "By working closely with development teams, I emphasizes collaboration, clear communication, and delivering practical front-end solutions aligned with business goals.",
  name: "Work Ethic",
  title: "Collaboration & Communication",
},

];

// export const companies = [
//   {
//     id: 1,
//     name: "cloudinary",
//     img: "/cloud.svg",
//     nameImg: "/cloudName.svg",
//   },
//   {
//     id: 2,
//     name: "appwrite",
//     img: "/app.svg",
//     nameImg: "/appName.svg",
//   },
//   {
//     id: 3,
//     name: "HOSTINGER",
//     img: "/host.svg",
//     nameImg: "/hostName.svg",
//   },
//   {
//     id: 4,
//     name: "stream",
//     img: "/s.svg",
//     nameImg: "/streamName.svg",
//   },
//   {
//     id: 5,
//     name: "docker.",
//     img: "/dock.svg",
//     nameImg: "/dockerName.svg",
//   },
// ];

export const workExperience = [
  {
    id: 1,
     title: "Front-End Developer Intern",
  desc: "Completed a front-end development internship at Codek Technologies, focusing on building user-friendly interfaces and improving UI/UX using modern web development practices.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
   title: "Network Technician",
  desc: "Worked as a Network Technician for four months, gaining hands-on experience in IT infrastructure, troubleshooting, and system maintenance, which strengthened my technical foundation.",
    className: "md:col-span-2", 
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
   title: "Front-End Web Developer",
  desc: "Transitioned into the development team within the same organization, contributing to the company’s e-commerce platform by building responsive and performance-focused user interfaces.",
    className: "md:col-span-2", 
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Next.js Front-End Developer",
  desc: "Currently working with Next.js to develop modern, scalable, and high-performance web applications, focusing on clean code, usability, and continuous improvement.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/shahzaib-Ali24",
  },
  {
    id: 2,
    img: "/whatsapp.svg",
    link: "https://wa.me/923042333728",
  },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/shahzaib-ali007/",
  },
];