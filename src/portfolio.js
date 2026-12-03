/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Navin",
  title: "Navin Chaudhary",
  role: "PHP Laravel Developer",
  subTitle:
    "I’m a backend developer based in Ahmedabad, Gujarat. I build REST APIs and Laravel applications, with hands-on experience in food delivery, digital publishing, and real estate CRM platforms.",
  resumeLink: `${process.env.PUBLIC_URL}/Resume.pdf`,
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Navin1012",
  linkedin: "https://www.linkedin.com/in/navin1012/",
  gmail: "nc13760@gmail.com",
  instagram:
    "https://www.instagram.com/navin_chaudhary___?igsh=OXZrbHpsc3IwdzBl",
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle:
    "I build and maintain backend features for web and mobile applications, from database design and API development to testing and deployment.",
  skills: [
    {
      title: "Laravel APIs",
      icon: "fas fa-server",
      description:
        "Build REST APIs and CRUD modules for restaurant menus, carts, orders, and other application workflows."
    },
    {
      title: "Database Design & Queries",
      icon: "fas fa-database",
      description:
        "Design schemas and handle application data in MySQL and MongoDB."
    },
    {
      title: "Admin Panels & Publishing",
      icon: "fas fa-code",
      description:
        "Build and maintain MVC admin modules for menus, orders, property listings, and editorial content."
    },
    {
      title: "Authentication & Access",
      icon: "fas fa-lock",
      description:
        "Implement registration, sign-in, OTP verification, and role-based access for web and mobile apps."
    },
    {
      title: "Service Integrations",
      icon: "fas fa-plug",
      description:
        "Integrate Razorpay payments, Shiprocket shipping, Firebase push notifications, and SMTP email."
    },
    {
      title: "API Testing & Deployment",
      icon: "fas fa-code-branch",
      description:
        "Test APIs with Postman, debug backend issues, deploy to servers, and handle Laravel jobs, queues, and cron tasks."
    }
  ],
  softwareSkills: [
    {skillName: "PHP", fontAwesomeClassname: "fab fa-php"},
    {skillName: "Laravel", fontAwesomeClassname: "fab fa-laravel"},
    {skillName: "CodeIgniter", fontAwesomeClassname: "fas fa-fire"},
    {skillName: "HTML5", fontAwesomeClassname: "fab fa-html5"},
    {skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt"},
    {skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "ReactJS", fontAwesomeClassname: "fab fa-react"},
    {skillName: "MySQL", fontAwesomeClassname: "fas fa-database"},
    {skillName: "MongoDB", fontAwesomeClassname: "fas fa-leaf"},
    {skillName: "Postman", fontAwesomeClassname: "fas fa-paper-plane"},
    {skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"},
    {skillName: "GitHub", fontAwesomeClassname: "fab fa-github"},
    {skillName: "Tailwind CSS", fontAwesomeClassname: "fas fa-paint-brush"},
    {skillName: "VS Code", fontAwesomeClassname: "fas fa-code"},
    {skillName: "AWS", fontAwesomeClassname: "fab fa-aws"}
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Gokul Global University",
      logo: require("./assets/images/ggu.png"),
      subHeader: "Master of Computer Applications (MCA)",
      duration: "2023 - 2025",
      desc: "CGPA: 8.88/10",
      descBullets: [
        "Web development, database management, MySQL, and PHP",
        "Software engineering, computer networking, and Android development"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {Stack: "Frontend/Design", progressPercentage: "70%"},
    {Stack: "Backend", progressPercentage: "90%"},
    {Stack: "Programming", progressPercentage: "80%"}
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Laravel Developer",
      company: "Global Garner / GG Consultancy Services",
      date: "February 2026–Present",
      desc: "Build Laravel and MySQL APIs for a restaurant and food delivery platform, covering menus, carts, orders, and users. Integrate payment, shipping, email, and OTP services, and handle API testing and server deployments."
    },
    {
      role: "Laravel Developer Intern",
      company: "Global Garner / GG Consultancy Services",
      date: "August 2025–January 2026",
      desc: "Developed Laravel REST APIs and CRUD modules, worked on authentication and third-party integrations, and tested endpoints with Postman."
    },
    {
      role: "PHP / Laravel Developer Intern",
      company: "Excelsior Technologies",
      date: "February–July 2025",
      desc: "Built Laravel APIs and MySQL-backed modules, implemented user registration and login, and resolved backend issues during frontend integration."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Selected Projects",
  subtitle: "Backend work across food delivery, digital publishing, and property management.",
  projects: [
    {
      projectName: "JAGODS",
      stack: "Laravel · MySQL · Razorpay · Shiprocket",
      projectDesc: "Built admin and restaurant-owner panels, plus customer APIs for menus, carts, and orders. Integrated Razorpay payments, Shiprocket shipping, and Firebase push notifications."
    },
    {
      projectName: "LocalPulse",
      stack: "CodeIgniter · MySQL · REST APIs",
      projectDesc: "Developed mobile APIs and maintained admin modules for publishing news, managing categories, and managing users on a content publishing platform."
    },
    {
      projectName: "Real Estate Management & CRM",
      stack: "Laravel · MongoDB · REST APIs",
      projectDesc: "Built a Laravel admin panel and listing APIs for property projects and units. Implemented enquiry, booking, and CRM workflows for leads, follow-ups, and booking status."
    }
  ],
  display: true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: ""},
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "Notes on Laravel APIs, query performance, and building interfaces with React.",
  displayMediumBlogs: "false",
  blogs: [
    {
      title: "Building RESTful APIs with Laravel 10",
      description:
        "A walkthrough of routes, request validation, and authentication in a Laravel 10 API."
    },
    {
      title: "Optimizing Laravel Performance for Production",
      description:
        "Practical ways to use caching and query optimization to reduce unnecessary work."
    },
    {
      title: "Integrating React with Laravel using Inertia.js",
      description:
        "How to serve React pages from Laravel routes using Inertia.js."
    }
  ],
  display: true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: "Contact Me",
  headline: "Let’s talk about backend development.",
  subtitle:
    "Have a PHP or Laravel role or a project that needs APIs, payments, or backend support? Email me with a short overview, or connect with me on LinkedIn.",
  number: "+91-9313404276",
  email_address: "nc13760@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
