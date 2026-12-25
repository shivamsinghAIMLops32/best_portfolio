import type { Metadata } from "next";
import { profile, siteMeta } from "@/data/portfolio";
import { EditorialShell, type NavItem } from "@/components/EditorialShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { LedgerSection } from "@/components/sections/LedgerSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { WorkshopSection } from "@/components/sections/WorkshopSection";
import { ContactFooter } from "@/components/sections/ContactFooter";

export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
};

const navItems: NavItem[] = [
  { id: "ledger", label: "Ledger", index: "01" },
  { id: "projects", label: "Systems", index: "02" },
  { id: "workshop", label: "Workshop", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
];

export default function HomePage() {
  return (
    <EditorialShell
      wordmark={profile.name}
      monogram={profile.monogram}
      eyebrow={siteMeta.edition}
      navItems={navItems}
      email={profile.email}
    >
      <HeroSection />
      <LedgerSection />
      <FeaturedProjectsSection />
      <WorkshopSection />
      <ContactFooter />
    </EditorialShell>
  );
}
