import { Box, type BoxProps } from "@mui/material";
import { getYouTubeVideoId } from "@/utils/links";
import { sxArray } from "@/utils/sx";

interface YouTubePlayerProps extends BoxProps {
  url: string;
  title?: string;
}

const YouTubePlayer: React.FC<YouTubePlayerProps> = ({
  url,
  title = "YouTube video",
  ...props
}) => {
  /** Values */

  const videoId = getYouTubeVideoId(url);
  const src = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}`
    : null;

  if (!src) return null;
  return (
    <Box
      {...props}
      sx={sxArray(
        {
          width: "100%",
          aspectRatio: "16 / 9",
          overflow: "hidden",
          borderRadius: 2,
          bgcolor: "black",
        },
        props?.sx,
      )}
    >
      <Box
        component="iframe"
        src={src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        sx={{
          display: "block",
          width: "100%",
          height: "100%",
          border: 0,
        }}
      />
    </Box>
  );
};

export default YouTubePlayer;
