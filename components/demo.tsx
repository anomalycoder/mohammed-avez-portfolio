"use client";

import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";

const WORKS: WorksWheelItem[] = [
  {
    title: "Kinetix Studio",
    subtitle: "SaaS Startup MVP & Automated Stripe Billing",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    href: "project.html?id=kinetix",
  },
  {
    title: "Synapse Support",
    subtitle: "Custom OpenAI & RAG Document Assistant",
    image: "assets/project2_3d.jpg",
    href: "project.html?id=synapse",
  },
  {
    title: "Vela Hospitality",
    subtitle: "High-Converting Brand Website & Instant Booking",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80",
    href: "project.html?id=vela",
  },
  {
    title: "FlowSync Auto",
    subtitle: "Autonomous Lead Routing & Instant WhatsApp CRM",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    href: "project.html?id=flowsync",
  },
  {
    title: "LaunchPad CRM",
    subtitle: "Unified Client Booking Portal & Operations Ops",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    href: "project.html?id=launchpad",
  },
];

export default function WorksWheelDemo() {
  return (
    <div className="bg-background text-foreground w-full h-screen">
      <WorksWheel items={WORKS} label="Works '26" action="View Project" />
    </div>
  );
}
