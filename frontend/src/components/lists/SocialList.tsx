import React from "react";
import { Stack, type StackProps } from "@mui/material";
import SocialIconButton, {
  type SocialIconButtonProps,
} from "../buttons/SocialIconButton";
import { AUTHOR_DETAILS } from "@/constants/app";

interface SocialListProps extends StackProps {
  slotProps?: { iconButton?: Partial<SocialIconButtonProps> };
}

const SocialList: React.FC<SocialListProps> = ({ slotProps, ...props }) => {
  return (
    <Stack direction="row" spacing={0.5} {...props}>
      {Object.values(AUTHOR_DETAILS.social.items).map((i) => (
        <SocialIconButton key={i.label} {...i} {...slotProps?.iconButton} />
      ))}
    </Stack>
  );
};

export default SocialList;
