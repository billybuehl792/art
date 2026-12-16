import { SocialIcons } from "./icons";

export const APP_TITLE = "bbuehl.com" as const;

const SOCIAL = {
  items: [
    {
      label: "GitHub",
      href: "https://github.com/billybuehl792",
      Icon: SocialIcons.GitHub,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/kevinjosephcole_art/",
      Icon: SocialIcons.Instagram,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/billybuehl/",
      Icon: SocialIcons.LinkedIn,
    },
    {
      label: "ArtStation",
      href: "https://www.artstation.com/bbuehl792",
      Icon: SocialIcons.ArtStation,
    },
  ],
} as const;

const RESUME = {
  label: "Resume",
  Icon: SocialIcons.Document,
  items: [
    { label: "Dev Resume", href: "/resume/billy-buehl-dev-resume.pdf" },
    {
      label: "Design Resume",
      href: "/resume/billy-buehl-design-resume.pdf",
    },
  ],
} as const;

const EMAIL = {
  label: "Email",
  value: "billybuehl792@gmail.com",
  Icon: SocialIcons.Email,
} as const;

export const AUTHOR_DETAILS = {
  name: "billy buehl",
  title: "illustrator/developer",
  email: EMAIL,
  social: SOCIAL,
  resume: RESUME,
} as const;
