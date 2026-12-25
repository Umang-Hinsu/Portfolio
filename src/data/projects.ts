import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "sweta-electric",
    slug: "sweta-electric",
    title: "Sweta Electric",
    category: "Business Website · Electrical Services",
    shortDescription:
      "A modern business website showcasing electrical products, motor rewinding, and repair services.",
    description:
      "Sweta Electric is a business website designed to establish an online presence for a local electrical shop. It allows customers to explore electrical products, discover repair and maintenance services, learn about the business, and connect directly with the shop.",
    technologies: ["React", "Tailwind CSS", "Netlify"],
    features: [
      "Electrical product catalogue with pricing",
      "Motor rewinding and fan repair service details",
      "Direct calling and service enquiry options",
      "Dedicated About and Contact pages",
      "Service highlights and business statistics",
    ],
    coverImage: "/projects/sweta-electric/sweta-cover.jpg",
    screenshots: [
      "/projects/sweta-electric/sweta-services.jpg",
      "/projects/sweta-electric/sweta-products.jpg",
      "/projects/sweta-electric/sweta-about.jpg",
    ],
    liveUrl: "https://sweta-electric.netlify.app/",
    status: "completed",
    featured: true,
  },
  {
    id: "maruti-medilife",
    slug: "maruti-medilife",
    title: "Maruti Medilife",
    category: "Client Project · Pharmaceutical Distribution",
    shortDescription:
      "A pharmaceutical inventory and order management PWA that streamlines stock updates, sales operations, and order tracking.",
    description:
      "Maruti Medilife is a custom-built Progressive Web Application developed for a pharmaceutical distribution business. It digitizes the daily workflow of importing inventory from existing accounting software, managing product and batch-level stock, collecting customer orders, and tracking billing status. The application provides responsive interfaces for office staff and field sales representatives, reducing manual work and centralizing inventory and order management.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "IndexedDB",
      "PWA",
      "Vercel",
    ],
    features: [
      "Excel-based inventory import and synchronization",
      "Searchable pharmaceutical product catalogue with images",
      "Batch-level inventory and stock management",
      "Customer and sales order management",
      "Real-time stock updates based on orders",
      "Order tracking with billing status",
      "Dashboard with billing and order summaries",
      "Secure authentication and controlled user access",
      "Responsive desktop and mobile interfaces",
      "Installable Progressive Web Application",
    ],
    coverImage: "/projects/maruti-medilife/maruti-medilife-cover.jpg",
    screenshots: [
      "/projects/maruti-medilife/maruti-medilife-dashboard.jpg",
      "/projects/maruti-medilife/maruti-medilife-products.jpg",
      "/projects/maruti-medilife/maruti-medilife-customer.jpg",
      "/projects/maruti-medilife/maruti-medilife-order.jpg",
      "/projects/maruti-medilife/maruti-medilife-stockimport.jpg",
    ],
    status: "completed",
    featured: true,
  },
];
