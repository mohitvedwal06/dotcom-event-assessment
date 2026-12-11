export type NavLink = { label: string; href: string; external?: boolean };

export type FooterColumn = { title: string; links: NavLink[] };

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Endurance", href: "#" },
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
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "X", href: "#" },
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
