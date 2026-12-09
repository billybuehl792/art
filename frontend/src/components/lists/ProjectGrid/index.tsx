import React from "react";
import {
  Button,
  ImageList,
  ImageListItem,
  Skeleton,
  Stack,
  useMediaQuery,
  type StackProps,
} from "@mui/material";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import ProjectGridItem, { type ProjectGridItemProps } from "./ProjectGridItem";
import StatusCard from "@/components/cards/StatusCard";
import type { Project } from "@/types/projects";

export interface ProjectGridProps extends Omit<StackProps, "children"> {
  projects: Project[];
  disabled?: boolean;
  loading?: boolean;
  error?: Error | null;
  hasMore: boolean;
  onLoadMore: VoidFunction;
  onRefetch?: VoidFunction;
  slotProps?: {
    card?: (project: Project) => Partial<Omit<ProjectGridItemProps, "project">>;
  };
}

const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  disabled,
  loading,
  error,
  hasMore,
  onLoadMore,
  onRefetch,
  slotProps,
  ...props
}) => {
  /** Values */

  const scrollRef = useInfiniteScroll({ disabled: loading, onLoadMore });

  const isXs = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const isSm = useMediaQuery((theme) => theme.breakpoints.between("sm", "md"));
  const isMd = useMediaQuery((theme) => theme.breakpoints.between("md", "lg"));

  const cols = isXs ? 1 : 3;
  const rowHeight = isXs ? 250 : isSm ? 160 : isMd ? 200 : 250;

  const isEmpty = !loading && !error && projects.length < 1;
  const showSkeletons = !!loading && (hasMore || !projects.length);

  /** Callbacks */

  const renderEmpty = () => (
    <StatusCard
      status="empty"
      title="No projects."
      message="Nothing to show here."
      sx={{ m: 2 }}
    />
  );

  const renderError = (error: Error) => (
    <StatusCard
      status="error"
      message={error.message}
      action={
        <Button variant="contained" loading={loading} onClick={onRefetch}>
          Try again
        </Button>
      }
      sx={{ m: 2 }}
    />
  );

  return (
    <Stack {...props}>
      {error ? (
        renderError(error)
      ) : isEmpty ? (
        renderEmpty()
      ) : (
        <ImageList
          variant="quilted"
          cols={cols}
          rowHeight={rowHeight}
          gap={1}
          sx={{ overflow: "visible" }}
        >
          {projects.map((project) => (
            <ProjectGridItem
              cols={Math.min(Math.max(1, project.priority), cols)}
              rows={project.priority > 2 ? 2 : 1}
              key={project.id}
              project={project}
              disabled={loading || disabled}
              {...slotProps?.card?.(project)}
            />
          ))}
          {showSkeletons &&
            Array.from({ length: 20 }).map((_, i) => (
              <ImageListItem key={`skeleton-${i}`}>
                <Skeleton
                  variant="rectangular"
                  animation="wave"
                  sx={{ width: "100%", height: "100%" }}
                />
              </ImageListItem>
            ))}
          {hasMore && <div ref={scrollRef} />}
        </ImageList>
      )}
    </Stack>
  );
};

export default ProjectGrid;
