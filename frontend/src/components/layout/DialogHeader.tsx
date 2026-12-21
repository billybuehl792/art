import React, { type ReactNode } from "react";
import {
  Box,
  Container,
  containerClasses,
  Stack,
  styled,
  Typography,
  type BoxProps,
  type ContainerProps,
} from "@mui/material";
import MenuOptionsIconButton from "../buttons/MenuOptionsIconButton";
import CloseIconButton from "../buttons/CloseIconButton";
import { truncateText } from "@/utils/sx";
import type { MenuOption } from "@/types/basic";

interface DialogHeaderProps extends Omit<BoxProps, "title"> {
  title?: ReactNode;
  subheader?: ReactNode;
  maxWidth?: ContainerProps["maxWidth"];
  options?: MenuOption[];
  onClose?: VoidFunction | (() => Promise<void>);
}

export const dialogHeaderClasses = {
  root: "dialog-header-root",
  actions: "dialog-header-actions",
};

const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyItems: "center",
  height: theme.layout.dialog.header.height,
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  [`> .${containerClasses.root}`]: {
    display: "flex",
    alignItems: "center",
    [`> .${dialogHeaderClasses.actions}`]: { alignItems: "center" },
  },
}));

const DialogHeader: React.FC<DialogHeaderProps> = ({
  title,
  subheader,
  maxWidth,
  options,
  onClose,
  ...props
}) => {
  return (
    <StyledBox className={dialogHeaderClasses.root} {...props}>
      <Container maxWidth={maxWidth}>
        <Stack sx={{ flexGrow: 1, overflow: "hidden" }}>
          {!!title &&
            (typeof title === "string" || typeof title === "number" ? (
              <Typography variant="h1" sx={truncateText()}>
                {title}
              </Typography>
            ) : (
              title
            ))}
          {!!subheader &&
            (typeof subheader === "string" || typeof subheader === "number" ? (
              <Typography variant="h2" sx={truncateText()}>
                {subheader}
              </Typography>
            ) : (
              subheader
            ))}
        </Stack>
        <Stack className={dialogHeaderClasses.actions} direction="row">
          {!!options?.length && <MenuOptionsIconButton options={options} />}
          <CloseIconButton onClick={onClose} />
        </Stack>
      </Container>
    </StyledBox>
  );
};

export default DialogHeader;
