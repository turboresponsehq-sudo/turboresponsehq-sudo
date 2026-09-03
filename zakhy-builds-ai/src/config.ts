export type NavigationItem = {
  label: string;
  href: string;
};

export type Service = {
  number: string;
  icon: "website" | "automation" | "booking" | "analytics" | "chatbot" | "merch";
  title: string;
  description: string;
};

/**
 * Demo-only tenant configuration.
 * Keep this boundary when Zakhy Builds AI is mounted alongside other Creator OS sites.
 * The future hostname resolver can choose a config by the request host, while the shared
 * Render application and backend remain unchanged.
 */
export const zakhyDemoSite = {
  tenantKey: "zakhy-builds-ai",
  futureDomain: "zakhybuilds.ai",
  brand: {
    name: "ZAKHY",
    descriptor: "BUILDS AI",
    legalName: "Zakhy Builds AI",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Automations", href: "#automations" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavigationItem[],
  services: [
    { number: "01", icon: "website", title: "AI Websites", description: "Custom branded creator websites and landing pages that turn attention into action." },
    { number: "02", icon: "automation", title: "Creator Business Automation", description: "Automate inquiries, DMs, email, follow-up, workflows, and repetitive operations." },
    { number: "03", icon: "booking", title: "Booking & Lead Capture", description: "Capture appearances, features, sponsorships, and leads with calendar-ready flows." },
    { number: "04", icon: "analytics", title: "Analytics Dashboards", description: "Centralize YouTube, social, web, booking, sales, and audience performance data." },
    { number: "05", icon: "chatbot", title: "AI Chatbots", description: "AI assistants that answer questions, qualify opportunities, and direct customers." },
    { number: "06", icon: "merch", title: "Merch & Monetization", description: "Bring merchandise, digital products, services, payments, and offers together." },
  ] satisfies Service[],
} as const;
