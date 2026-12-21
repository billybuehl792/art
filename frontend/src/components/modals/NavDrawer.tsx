import React from "react";
import {
  styled,
  CardHeader,
  Drawer,
  type DrawerProps,
  paperClasses,
} from "@mui/material";
import NavList from "../lists/NavList";
import CloseIconButton from "../buttons/CloseIconButton";
import { APP_TITLE } from "../../constants/app";

const StyledDrawer = styled(Drawer)(() => ({
  [`& .${paperClasses.root}`]: { height: "calc(100dvh - 40px)" },
}));

const NavDrawer: React.FC<DrawerProps> = ({ onClose, ...props }) => {
  /** Callbacks */

  const handleOnClose = () => onClose?.({}, "backdropClick");

  return (
    <StyledDrawer anchor="bottom" onClose={onClose} {...props}>
      <CardHeader
        title={APP_TITLE}
        action={<CloseIconButton onClick={handleOnClose} />}
      />
      <NavList
        onNavigate={handleOnClose}
        sx={{ overflow: "hidden", overflowY: "auto" }}
      />
    </StyledDrawer>
  );
};

export default NavDrawer;
