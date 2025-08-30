
export interface DropdownItem {
  href: string;
  label: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export const links: NavLink[] = [
  { href: "/about-us", label: "Aboutus" },
  { href: "/our-team", label: "OurTeam" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact-us", label: "ContactUs" },
];