//@/app/ux-design/ux-designData.ts
export interface AppPage {
  id: string;
  slug: string;
  title: string;
  description: string;
  category:
    | "mobile"
    | "web"
    | "dashboard"
    | "branding"
    | "saas"
    | "ecommerce"
    | "other";
  status: "completed" | "in-progress" | "concept";
  image: string; // main hero/cover image
  role: string;
  sections?: {
    title: string;
    content: string;
    image?: string;
  }[];
}
export const appPage: AppPage[] = [
  {
    id: "1",
    slug: "finance-mobile-app",
    title: "Nova Finance",
    description:
      "A sleek and intuitive mobile banking app focused on Gen Z users, featuring smart budgeting, investment tracking, and seamless money transfers.",
    category: "mobile",
    status: "completed",
    image: "/images/ux/nova-finance-hero.jpg",
    role: "Lead UX/UI Designer",
    sections: [
      {
        title: "Research & Insights",
        content:
          "Conducted user interviews and competitive analysis with 40+ participants.",
        image: "/images/ux/nova-research.jpg",
      },
      {
        title: "User Flows",
        content:
          "Streamlined onboarding and transfer flows, reducing steps by 45%.",
      },
    ],
  },

  {
    id: "2",
    slug: "ai-dashboard",
    title: "Pulse AI Dashboard",
    description:
      "Enterprise SaaS dashboard with AI-powered insights, real-time monitoring, and collaborative features.",
    category: "dashboard",
    status: "in-progress",
    image: "/images/ux/pulse-dashboard-hero.jpg",
    role: "Product Designer",
  },

  // Add more projects here...
];
