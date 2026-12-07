import React from "react";
import { Avatar, type AvatarProps } from "@mui/material";
import logoImage from "../../assets/logo.png";
import { sxArray } from "@/utils/sx";

const LogoAvatar: React.FC<AvatarProps> = (props) => {
  return (
    <Avatar
      src={logoImage}
      alt="Logo"
      {...props}
      sx={sxArray(
        (theme) => ({
          width: 32,
          height: 32,
          border: `1px solid ${theme.palette.divider}`,
        }),
        props?.sx,
      )}
    />
  );
};

export default LogoAvatar;
