type NavigationLocation = "desktop" | "mobile" | "footer";

export interface NavigationLink {
  label: string;
  href: string;
  external?: boolean;
  locations: NavigationLocation[];
}

export const navigation: NavigationLink[] = [
  { label: "Top", href: "/", locations: ["mobile"] },
  { label: "About us", href: "/#about", locations: ["footer"] },
  { label: "News", href: "/blog/", locations: ["desktop", "mobile", "footer"] },
  {
    label: "Members",
    href: "/member/",
    locations: ["desktop", "mobile", "footer"],
  },
  {
    label: "Activity",
    href: "/invitation/#activity",
    locations: ["mobile", "footer"],
  },
  {
    label: "Recruit",
    href: "/recruit/",
    locations: ["mobile", "footer"],
  },
  {
    label: "GitHub",
    href: "https://github.com/ISC-MakeIT",
    external: true,
    locations: ["desktop", "mobile"],
  },
];

export const joinLink = {
  label: "Join/Job",
  href: "/invitation/#activity",
};
