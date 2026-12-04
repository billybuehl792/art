import ArtStationIcon from "@/components/icons/ArtStationIcon";
import {
  Article,
  GitHub as GitHubIcon,
  Instagram as InstagramIcon,
  LinkedIn as LinkedInIcon,
  Mail,
} from "@mui/icons-material";

export const APP_TITLE = "bbuehl.com" as const;

const SOCIAL = {
  items: [
    {
      label: "GitHub",
      href: "https://github.com/billybuehl792",
      Icon: GitHubIcon,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/kevinjosephcole_art/",
      Icon: InstagramIcon,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/billybuehl/",
      Icon: LinkedInIcon,
    },
    {
      label: "ArtStation",
      href: "https://www.artstation.com/bbuehl792",
      Icon: ArtStationIcon,
    },
  ],
} as const;

const RESUME = {
  label: "Resume",
  Icon: Article,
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
  Icon: Mail,
} as const;

export const AUTHOR_DETAILS = {
  name: "billy buehl",
  title: "illustrator/developer",
  email: EMAIL,
  social: SOCIAL,
  resume: RESUME,
} as const;
