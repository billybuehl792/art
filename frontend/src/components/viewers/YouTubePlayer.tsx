import { styled, Box, type BoxProps } from "@mui/material";

interface YouTubePlayerProps extends BoxProps {
  videoId: string;
  title?: string;
}

const StyledBox = styled(Box)(({ theme }) => ({
  width: "min(100%, 720px)",
  aspectRatio: "16 / 9",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  overflow: "hidden",
  iframe: { width: "100%", height: "100%", border: 0 },
}));

const getEmbedSrc = (videoId: string) =>
  `https://www.youtube-nocookie.com/embed/${videoId}`;

const YouTubePlayer: React.FC<YouTubePlayerProps> = ({
  videoId,
  title = "YouTube Video",
  ...props
}) => {
  return (
    <StyledBox {...props}>
      <Box
        component="iframe"
        src={getEmbedSrc(videoId)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </StyledBox>
  );
};

export default YouTubePlayer;
