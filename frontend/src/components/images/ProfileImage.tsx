import React from "react";
import { Box, styled, type BoxProps } from "@mui/material";
import profileImage from "../../assets/profile.png";

const StyledProfileImage = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "flex",
  width: "100%",
  minWidth: 0,
  maxWidth: 200,
  aspectRatio: 1,
  flexShrink: 1,
  boxSizing: "border-box",
  borderRadius: "50%",
  border: `1px solid ${theme.palette.divider}`,
  overflow: "hidden",

  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transform: "scale(1.05)",
  },
}));

const ProfileImage: React.FC<BoxProps> = (props) => {
  return (
    <StyledProfileImage {...props}>
      <Box component="img" src={profileImage} alt="Profile Picture" />
    </StyledProfileImage>
  );
};

export default ProfileImage;
