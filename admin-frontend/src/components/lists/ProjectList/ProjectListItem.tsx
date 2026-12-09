import React, { type ReactNode } from "react";
import { useSortable } from "@dnd-kit/react/sortable";
import {
  IconButton,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Stack,
  type ListItemProps,
} from "@mui/material";
import { DragIndicator as DragIndicatorIcon } from "@mui/icons-material";
import ProjectAvatar from "@/components/icons/ProjectAvatar";
import MenuOptionsIconButton from "@/components/buttons/MenuOptionsIconButton";
import { sxArray, truncateText } from "@/utils/sx";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";
import ProjectPriorityChip from "@/components/chips/ProjectPriorityChip";

interface ProjectListItemBaseProps extends Omit<
  ListItemProps,
  "id" | "onClick"
> {
  project: Project;
  disabled?: boolean;
  options?: MenuOption[];
  startContent?: ReactNode;
  onClick?: (project: Project) => void;
}

export interface ProjectListItemProps extends ProjectListItemBaseProps {
  sortIndex?: number;
}

const ProjectListItemBase: React.FC<ProjectListItemBaseProps> = ({
  project,
  disabled,
  options,
  startContent,
  onClick,
  ...props
}) => {
  /** Callbacks */

  const renderBody = () => (
    <>
      {startContent}
      <ListItemAvatar children={<ProjectAvatar project={project} />} />
      <ListItemText
        primary={
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Stack component="span">{project.title}</Stack>
            <ProjectPriorityChip project={project} />
          </Stack>
        }
        secondary={project.subtitle}
        sx={truncateText}
      />
    </>
  );

  return (
    <ListItem
      disablePadding
      {...props}
      sx={sxArray(
        {
          position: "relative",
          border: `1px solid`,
          borderColor: "divider",
          borderRadius: 1,
        },
        props?.sx,
      )}
    >
      {onClick ? (
        <ListItemButton
          disabled={disabled}
          onClick={() => onClick(project)}
          sx={{ borderRadius: "inherit" }}
        >
          {renderBody()}
        </ListItemButton>
      ) : (
        renderBody()
      )}
      {!!options?.length && (
        <Stack
          sx={{
            position: "absolute",
            right: 8,
            top: 0,
            bottom: 0,
            justifyContent: "center",
          }}
        >
          <MenuOptionsIconButton
            options={options}
            size="small"
            disabled={disabled}
          />
        </Stack>
      )}
    </ListItem>
  );
};

const SortableProjectListItem: React.FC<ProjectListItemProps> = ({
  project,
  sortIndex = 0,
  startContent,
  ...props
}) => {
  /** Values */

  const { ref, handleRef, isDragging } = useSortable({
    id: project.id,
    index: sortIndex,
  });

  return (
    <ProjectListItemBase
      ref={ref}
      project={project}
      startContent={
        <>
          <IconButton ref={handleRef} size="small" sx={{ mr: 1 }}>
            <DragIndicatorIcon />
          </IconButton>
          {startContent}
        </>
      }
      {...props}
      sx={sxArray(
        isDragging && {
          opacity: 0.5,
          bgcolor: ({ palette }) => palette.action.selected,
          boxShadow: ({ shadows }) => shadows[6],
        },
        props?.sx,
      )}
    />
  );
};

const ProjectListItem: React.FC<ProjectListItemProps> = ({
  sortIndex,
  ...props
}) => {
  return sortIndex !== undefined ? (
    <SortableProjectListItem sortIndex={sortIndex} {...props} />
  ) : (
    <ProjectListItemBase {...props} />
  );
};

export default ProjectListItem;
