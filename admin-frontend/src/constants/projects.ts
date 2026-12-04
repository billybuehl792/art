import {
  Add,
  Article,
  Brush,
  Code,
  Delete,
  Edit,
  Info,
} from "@mui/icons-material";

/** Queries */

export const PROJECTS_KEY = ["projects"] as const;

/** Icons */

export const ProjectIcons = {
  Project: Article,
  ArtProject: Brush,
  DevProject: Code,
  View: Info,
  Create: Add,
  Edit,
  Delete,
};
