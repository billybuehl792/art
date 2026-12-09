import React from "react";
import { Chip, Tooltip, type ChipProps } from "@mui/material";
import { sxArray } from "@/utils/sx";
import type { Project } from "@/types/projects";

interface ProjectPriorityChipProps extends ChipProps {
  project: Project;
}

const ProjectPriorityChip: React.FC<ProjectPriorityChipProps> = ({
  project,
  ...props
}) => {
  /** Values */

  const priority = project.priority;
  const color: ChipProps["color"] =
    priority > 2 ? "error" : priority > 1 ? "warning" : "default";

  return (
    <Tooltip title={`Priority: ${priority}`}>
      <Chip
        size="small"
        variant="outlined"
        label={priority}
        color={color}
        {...props}
        sx={sxArray({ minWidth: 30 }, props?.sx)}
      />
    </Tooltip>
  );
};

export default ProjectPriorityChip;
