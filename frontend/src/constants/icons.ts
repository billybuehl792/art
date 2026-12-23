import {
  ArrowBack,
  Article,
  Brush,
  Close,
  Code,
  ContactPage,
  Download,
  Error,
  ExpandMore,
  GitHub,
  Home,
  InboxOutlined,
  Info,
  Instagram,
  LinkedIn,
  Mail,
  Menu,
  MenuOpen,
  MoreVert,
  OpenInNew,
  Search,
  Settings,
  Share,
} from "@mui/icons-material";
import ArtStationIcon from "@/components/icons/ArtStationIcon";

export const AppIcons = {
  Home,
  Art: Brush,
  Dev: Code,
  Contact: ContactPage,
  Settings: Settings,
} as const;

export const StateIcons = {
  Empty: InboxOutlined,
  Error,
} as const;

export const ControlIcons = {
  Close,
  Back: ArrowBack,
  Expand: ExpandMore,
  Menu,
  MenuOpen,
  Link: OpenInNew,
  Search,
} as const;

export const OptionsIcons = {
  Main: MoreVert,
  View: Info,
  Download,
  Link: OpenInNew,
} as const;

export const SocialIcons = {
  Main: Share,
  Instagram,
  GitHub,
  LinkedIn,
  Email: Mail,
  Document: Article,
  ArtStation: ArtStationIcon,
} as const;
