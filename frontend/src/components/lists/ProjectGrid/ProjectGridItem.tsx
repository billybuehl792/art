import React, { useMemo } from "react";
import {
  styled,
  buttonBaseClasses,
  Box,
  ButtonBase,
  ImageListItem,
  Typography,
  type ImageListItemProps,
} from "@mui/material";
import { ImageOutlined as ImageOutlinedIcon } from "@mui/icons-material";
import { truncateText } from "@/utils/sx";
import type { Project } from "@/types/projects";

export interface ProjectGridItemProps extends Omit<
  ImageListItemProps,
  "children" | "onClick"
> {
  project: Project;
  disabled?: boolean;
  onClick?: (project: Project) => void;
}

const classes = {
  content: "project-grid-item-content",
  backdrop: "project-grid-item-backdrop",
  textContent: "project-grid-item-text-content",
  title: "project-grid-item-title",
  subtitle: "project-grid-item-subtitle",
};

const StyledImageListItem = styled(ImageListItem)(({ theme }) => ({
  [`& .${buttonBaseClasses.root}`]: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
  },
  [`& .${classes.content}`]: {
    position: "relative",
    width: "100%",
    height: "100%",
    [`> .${classes.backdrop}`]: {
      position: "absolute",
      inset: 0,
      backgroundColor: theme.palette.background.paper,
      opacity: 0,
      transition: theme.transitions.create("opacity", {
        duration: theme.transitions.duration.standard,
        easing: theme.transitions.easing.easeOut,
      }),
    },
    img: {
      position: "relative",
      width: "100%",
      height: "100%",
      objectFit: "cover",
      filter: "none",
      transform: "none",
      transition: theme.transitions.create(["transform", "filter"], {
        duration: theme.transitions.duration.standard,
        easing: theme.transitions.easing.easeOut,
      }),
    },
    [`> .${classes.textContent}`]: {
      position: "absolute",
      display: "flex",
      top: 0,
      inset: 0,
      justifyContent: "center",
      flexDirection: "column",
      padding: theme.spacing(2),
      opacity: 0,
      transition: theme.transitions.create("opacity", {
        duration: theme.transitions.duration.short,
        easing: theme.transitions.easing.easeOut,
      }),
      [`> .${classes.title}`]: {
        ...truncateText(),
        transform: "translateY(20px) scale(0.9)",
        transition: theme.transitions.create("transform", {
          duration: theme.transitions.duration.standard,
          easing: theme.transitions.easing.easeOut,
          delay: theme.transitions.duration.shortest,
        }),
      },
      [`> .${classes.subtitle}`]: {
        ...truncateText(),
        transform: "translateY(20px) scale(0.9)",
        transition: theme.transitions.create("transform", {
          duration: theme.transitions.duration.standard,
          easing: theme.transitions.easing.easeOut,
          delay: 0,
        }),
      },
    },
  },

  "@media (hover: hover)": {
    "&:hover": {
      [`& .${classes.content}`]: {
        img: { filter: "blur(1px)", transform: "scale(1.15)" },
        [`> .${classes.backdrop}`]: { opacity: 0.8 },
        [`> .${classes.textContent}`]: {
          opacity: 1,
          [`> .${classes.title}`]: {
            transform: "none",
            transitionDelay: "0ms",
          },
          [`> .${classes.subtitle}`]: {
            transform: "none",
            transitionDelay: `${theme.transitions.duration.short}ms`,
          },
        },
      },
    },
  },

  "@media (hover: none)": {
    [`& .${classes.content}`]: {
      [`> .${classes.backdrop}`]: { display: "none" },
      [`> .${classes.textContent}`]: { display: "none" },
    },
  },
}));

const Placeholder = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.action.hover,
  color: theme.palette.text.disabled,
}));

const ProjectGridItem: React.FC<ProjectGridItemProps> = ({
  project,
  disabled,
  onClick,
  ...props
}) => {
  /** Values */

  const Content = useMemo(
    () => (
      <Box className={classes.content}>
        {project.thumbnailUrl ? (
          <Box
            component="img"
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
          />
        ) : (
          <Placeholder>
            <ImageOutlinedIcon fontSize="large" />
          </Placeholder>
        )}
        <Box className={classes.backdrop} />
        <Box className={classes.textContent}>
          <Typography
            className={classes.title}
            variant="subtitle1"
            children={project.title}
          />
          <Typography
            className={classes.subtitle}
            variant="subtitle2"
            children={project.subtitle}
          />
        </Box>
      </Box>
    ),
    [project],
  );

  return (
    <StyledImageListItem {...props}>
      {onClick ? (
        <ButtonBase disabled={disabled} onClick={() => onClick(project)}>
          {Content}
        </ButtonBase>
      ) : (
        Content
      )}
    </StyledImageListItem>
  );
};

export default ProjectGridItem;
