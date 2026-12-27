import { useMemo } from "react";
import { Box, Link, type BoxProps } from "@mui/material";
import YouTubePlayer from "./YouTubePlayer";
import StatusCard from "../cards/StatusCard";
import { getExternalUrl, getYouTubeVideoId } from "@/utils/links";
import { ControlIcons } from "@/constants/icons";

interface ExternalUrlPlayerProps extends BoxProps {
  href: string;
  title?: string;
}

const ExternalUrlPlayer: React.FC<ExternalUrlPlayerProps> = ({
  href,
  title,
  ...props
}) => {
  /** Values */

  const urlConfig = useMemo(() => getExternalUrl(href), [href]);

  /** Callbacks */

  const renderYouTubeUrl = (href: string) => {
    const videoId = getYouTubeVideoId(href);
    return videoId ? (
      <YouTubePlayer videoId={videoId} title={title} />
    ) : (
      renderUnrecognizedUrl(href)
    );
  };

  const renderUnrecognizedUrl = (href: string) => (
    <StatusCard
      status="error"
      title="Unrecognized URL"
      action={
        <Link
          href={href}
          variant="caption"
          target="_blank"
          rel="noopener noreferrer"
        >
          View
          <ControlIcons.Link fontSize="inherit" />
        </Link>
      }
    />
  );

  return (
    <Box {...props}>
      {urlConfig
        ? urlConfig.id === "youtube"
          ? renderYouTubeUrl(href)
          : renderUnrecognizedUrl(href)
        : renderUnrecognizedUrl(href)}
    </Box>
  );
};

export default ExternalUrlPlayer;
