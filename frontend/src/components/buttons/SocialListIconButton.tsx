import React from "react";
import MenuOptionsIconButton, {
  type MenuOptionsIconButtonProps,
} from "./MenuOptionsIconButton";
import { Share as ShareIcon } from "@mui/icons-material";
import { AUTHOR_DETAILS } from "@/constants/app";
import type { MenuOption } from "@/types/basic";

const options: MenuOption[] = Object.values(AUTHOR_DETAILS.social.items).map(
  ({ label, href, Icon }) => ({
    id: href,
    title: label,
    Icon: Icon,
    onClick: () => window.open(href, "_blank", "noopener,noreferrer"),
  }),
);

const SocialListIconButton: React.FC<Partial<MenuOptionsIconButtonProps>> = (
  props,
) => {
  return (
    <MenuOptionsIconButton
      title="Social"
      options={options}
      Icon={ShareIcon}
      {...props}
    />
  );
};

export default SocialListIconButton;
