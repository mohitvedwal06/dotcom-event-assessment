export type NavLink = { label: string; href: string; external?: boolean };

export type FooterColumn = { title: string; links: NavLink[] };

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Endurance", href: "/endurance" },
  { label: "Jumping", href: "#" },
  { label: "Flat Racing", href: "#" },
  { label: "Camel Racing", href: "#" },
  { label: "EQUINFC", href: "#" },
  { label: "EQUIN.C", href: "#" },
  { label: "EIEV TV", href: "#", external: true },
  { label: "News", href: "#" },
  { label: "Contact", href: "#" },
];

export const socialLinks: NavLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/eiev_endurance", external: true },
  { label: "YouTube", href: "https://www.youtube.com/@eievtv", external: true },
  { label: "Facebook", href: "https://www.facebook.com/p/Emirates-International-Endurance-Village-EIEV-61592553172221/", external: true },
  { label: "TikTok", href: "https://www.tiktok.com/@eiev_endurance", external: true },
  { label: "X", href: "https://x.com/EievEndurance", external: true },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Sport",
    links: [
      { label: "Endurance", href: "#" },
      { label: "Jumping", href: "#" },
      { label: "Flat Racing", href: "#" },
      { label: "Camel Racing", href: "#" },
      { label: "EQUINFC", href: "#" },
    ],
  },
  {
    title: "Watch",
    links: [
      { label: "EIEV TV", href: "#", external: true },
      { label: "Riders Clips", href: "#" },
      { label: "EQUIN.C", href: "#" },
      { label: "News", href: "#" },
    ],
  },
  {
    title: "EIEV",
    links: [
      { label: "Contact", href: "#" },
      { label: "About EIEV", href: "#" },
      { label: "Media Accreditation", href: "#" },
    ],
  },
];
