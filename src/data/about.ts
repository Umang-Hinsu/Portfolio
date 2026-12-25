import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiDotnet,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
} from "react-icons/si";
import { DiCss3, DiMsqlServer } from "react-icons/di";
import { TbBrandCSharp, TbDatabaseCog } from "react-icons/tb";

export const education = {
  university: "Darshan University",
  degree: "B.Tech",
  branch: "Computer Science & Engineering",
  start: 2024,
  end: 2028,
  status: "Currently pursuing",
} as const;

type Category = "Frontend" | "Backend" | "Database & ORM" | "Development Tools";
export type Technology = readonly [name: string, icon: IconType, color: string];
export const skills = {
  Frontend: [
    ["HTML5", SiHtml5, "#E34F26"],
    ["CSS3", DiCss3, "#1572B6"],
    ["JavaScript", SiJavascript, "#F7DF1E"],
    ["TypeScript", SiTypescript, "#3178C6"],
    ["React.js", SiReact, "#61DAFB"],
    ["Next.js", SiNextdotjs, "#FFFFFF"],
    ["Tailwind CSS", SiTailwindcss, "#06B6D4"],
  ],
  Backend: [
    ["Node.js", SiNodedotjs, "#5FA04E"],
    ["Express.js", SiExpress, "#FFFFFF"],
    ["ASP.NET Core", SiDotnet, "#815CF7"],
    ["C#", TbBrandCSharp, "#B575DB"],
  ],
  "Database & ORM": [
    ["PostgreSQL", SiPostgresql, "#5188B5"],
    ["MongoDB", SiMongodb, "#47A248"],
    ["SQL Server", DiMsqlServer, "#E34C4C"],
    ["Prisma ORM", SiPrisma, "#FFFFFF"],
    ["Entity Framework Core", TbDatabaseCog, "#815CF7"],
  ],
  "Development Tools": [
    ["Git", SiGit, "#F05032"],
    ["GitHub", SiGithub, "#FFFFFF"],
    ["Postman", SiPostman, "#FF6C37"],
    ["Vercel", SiVercel, "#FFFFFF"],
  ],
} as const satisfies Record<Category, readonly Technology[]>;
