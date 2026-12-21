import React from "react";
import {
  styled,
  Box,
  ButtonBase,
  ImageListItem,
  type ImageListItemProps,
  ImageListItemBar,
  buttonBaseClasses,
  imageListItemBarClasses,
} from "@mui/material";
import { ImageOutlined as ImageOutlinedIcon } from "@mui/icons-material";
import type { Project } from "@/types/projects";

export interface ProjectGridItemProps extends Omit<
  ImageListItemProps,
  "children" | "onClick"
> {
  project: Project;
  disabled?: boolean;
  onClick?: (project: Project) => void;
}

const StyledImageListItem = styled(ImageListItem)(({ theme }) => {
  const bar = `& .${imageListItemBarClasses.root}`;
  const button = `& .${buttonBaseClasses.root}`;
  const title = `& .${imageListItemBarClasses.title}`;
  const subtitle = `& .${imageListItemBarClasses.subtitle}`;
  const titleWrap = `& .${imageListItemBarClasses.titleWrap}`;

  const durationShort = `${theme.transitions.duration.shorter}ms`;
  const durationStandard = `${theme.transitions.duration.standard}ms`;
  const ease = theme.transitions.easing.easeOut;

  return {
    [button]: {
      position: "relative",
      width: "100%",
      height: "100%",
      overflow: "hidden",
    },
    [bar]: { display: "none" },
    img: { width: "100%", height: "100%", objectFit: "cover" },

    "@media (hover: hover)": {
      img: {
        transform: "none",
        transition: `transform ${durationShort} ${ease}`,
        zIndex: -1,
      },
      [bar]: {
        display: "block",
        top: 0,
        textAlign: "center",
        background: theme.alpha(theme.palette.background.paper, 0),
        transition: `background ${durationStandard} ${ease}`,
        [titleWrap]: {
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          opacity: 0,
          transition: `opacity ${durationStandard} ${ease}`,
          [title]: {
            fontWeight: theme.typography.fontWeightBold,
            width: "100%",
            transform: "translateY(20px) scale(0.9)",
            transition: `transform ${durationStandard} ${ease} ${durationShort}`,
          },
          [subtitle]: {
            width: "100%",
            transform: "translateY(20px) scale(0.9)",
            transition: `transform ${durationStandard} ${ease}`,
          },
        },
      },
      "&:hover": {
        img: { transform: "scale(1.15)" },
        [bar]: {
          background: theme.alpha(theme.palette.background.paper, 0.8),
          transition: `background ${durationStandard} ${ease}`,
          [titleWrap]: {
            opacity: 1,
            [title]: {
              transform: "none",
              transition: `transform ${durationStandard} ${ease}`,
            },
            [subtitle]: {
              transform: "none",
              transition: `transform ${durationStandard} ${ease} ${durationShort}`,
            },
          },
        },
      },
    },
  };
});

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
  /** Callbacks */

  const renderContent = () => (
    <>
      <ImageListItemBar title={project.title} subtitle={project.subtitle} />
      {project.thumbnailUrl ? (
        <img src={project.thumbnailUrl} alt={project.title} loading="lazy" />
      ) : (
        <Placeholder>
          <ImageOutlinedIcon fontSize="large" />
        </Placeholder>
      )}
    </>
  );

  return (
    <StyledImageListItem {...props}>
      {onClick ? (
        <ButtonBase disabled={disabled} onClick={() => onClick(project)}>
          {renderContent()}
        </ButtonBase>
      ) : (
        renderContent()
      )}
    </StyledImageListItem>
  );
};

export default ProjectGridItem;
