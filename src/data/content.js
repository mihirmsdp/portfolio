export const siteContent = {
  hero: {
    name: "Hi, I'm Mihir Deshpande",
    title: "Software Engineer",
    specialty: "Currently specializing in Frontend",
    currentRole: "Associate Software Engineer at HMH",
    resumeUrl:
      "https://drive.google.com/file/d/1N4IJkB0OcgcGl2lVV2IEtRFeyfXGxyIy/view?usp=sharing",
    email: "mihirmsdp@gmail.com",
    socialLinks: [
      {
        type: "github",
        url: "https://github.com/mihirmsdp",
        title: "GitHub",
      },
      {
        type: "linkedin",
        url: "https://www.linkedin.com/in/mihir-s-deshpande/",
        title: "LinkedIn",
      },
    ],
  },

  about: {
    title: "About",
    description:
      "Passionate software engineer with expertise in building scalable web applications. I love creating intuitive user experiences and solving complex problems with clean, efficient code.",
  },

  experience: {
    title: "Experience",
    items: [
      {
        title: "Associate Software Engineer",
        company: "HMH",
        companyLogo:
          "https://media.licdn.com/dms/image/v2/D4E0BAQF-5qlxxfFauw/company-logo_200_200/company-logo_200_200/0/1721303674464/hmh_india_logo?e=2147483647&v=beta&t=1UrqDrZCy2G2lkWhpYoYqnIj9IscfZ0CJH3foDn18ZA",
        duration: "July 2024 - Present",
        responsibilities: [
          "Led frontend development for educational platform serving 10M+ users",
          "Improved application performance by 40% through optimization",
          "Maintained code reliability through comprehensive testing with Jest and React Testing Library.",
        ],
      },
      {
        title: "Software Intern",
        company: "HMH",
        companyLogo:
          "https://media.licdn.com/dms/image/v2/D4E0BAQF-5qlxxfFauw/company-logo_200_200/company-logo_200_200/0/1721303674464/hmh_india_logo?e=2147483647&v=beta&t=1UrqDrZCy2G2lkWhpYoYqnIj9IscfZ0CJH3foDn18ZA",
        duration: "Jan 2024 - July 2024",
        responsibilities: [
          "Assisted in building and testing scalable web applications using React, Redux, and Spring.",
          "Collaborated with cross-functional teams in Agile sprints to deliver features on time.",
        ],
      },
    ],
  },
  projects: {
    title: "Featured Projects",
    items: [
      {
        iconType: "code",
        title: "Job Post",
        description:
          "Developed a full-stack hiring (ATS) application using React and Material-UI for the frontend, with Supabase for the backend. Integrated the Google Gemini API to power the core AI feature for automated resume screening and candidate scoring. Implemented secure, protected routes with React Router to handle user sessions and public job pages.",
        tags: ["React", "Javascript", "AI", "Supabase"],
        link: "https://jobpost-app.vercel.app/",
      },
      {
        iconType: "smile",
        title: "Project Name Two",
        description:
          "Another cool project you've built. Highlight the key features and impact.",
        tags: ["Next.js", "MongoDB", "Tailwind"],
        link: "https://github.com/mihirmsdp/project-two",
      },
      {
        iconType: "layers",
        title: "Project Name Three",
        description:
          "Open source contribution or personal project that showcases your skills.",
        tags: ["JavaScript", "API", "CSS"],
        link: "https://github.com/mihirmsdp/project-three",
      },
    ],
  },
};
