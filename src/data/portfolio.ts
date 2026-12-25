import type { Social } from "../types/profile";
export const profile = {
  name: "Umang Hinsu",
  role: "Full-Stack Web Developer",
  education: "Currently pursuing B.Tech in Computer Science & Engineering.",
  bio: "I'm a passionate web developer who enjoys building practical, scalable, and user-friendly applications. I turn real-world problems into digital solutions through clean code, thoughtful design, and efficient architecture.",
  photo: "/assets/images/umang.png",
  logo: "/assets/logo/uh.png",
  links: {
    GitHub: "https://github.com/Umang-Hinsu",
    LinkedIn: "https://www.linkedin.com/in/hinsu-umang-2984ab336?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  } satisfies Record<Social, string>,
};
