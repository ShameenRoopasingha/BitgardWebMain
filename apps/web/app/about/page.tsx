import React from "react";
import { getActiveTeamMembers, getSiteSettings } from "@/lib/db";
import type { TeamMemberData } from "@/components/sections/TeamClient";
import { AboutClient } from "./AboutClient";

export const revalidate = 60;

export default async function AboutPage() {
  const [dbTeam, settings] = await Promise.all([
    getActiveTeamMembers(),
    getSiteSettings(),
  ]);

  const teamMembers: TeamMemberData[] = dbTeam.map((m) => ({
    id: m.id,
    name: m.name,
    position: m.position,
    bio: m.bio,
    image: m.image,
    linkedin: m.linkedin,
    twitter: m.twitter,
    github: m.github,
  }));

  return (
    <AboutClient
      siteName={settings?.siteName || "Bitgard Technologies"}
      tagline={settings?.tagline || "Dreams forged in code"}
      teamMembers={teamMembers}
    />
  );
}
