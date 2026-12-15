import React, { type ReactNode } from "react";
import {
  Box,
  Container,
  Stack,
  styled,
  Typography,
  type BoxProps,
  type ContainerProps,
} from "@mui/material";
import MenuOptionsIconButton from "../buttons/MenuOptionsIconButton";
import CloseIconButton from "../buttons/CloseIconButton";
import type { MenuOption } from "@/types/basic";

interface DialogHeaderProps extends Omit<BoxProps, "title"> {
  title?: ReactNode;
  subheader?: ReactNode;
  maxWidth?: ContainerProps["maxWidth"];
  options?: MenuOption[];
  onClose?: VoidFunction | (() => Promise<void>);
}

const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyItems: "center",
  height: theme.layout.dialog.header.height,
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  "& .MuiContainer-root": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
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
    <StyledBox {...props}>
      <Container maxWidth={maxWidth}>
        <Stack>
          {!!title &&
            (typeof title === "string" || typeof title === "number" ? (
              <Typography variant="h1">{title}</Typography>
            ) : (
              title
            ))}
          {!!subheader &&
            (typeof subheader === "string" || typeof subheader === "number" ? (
              <Typography variant="h2">{subheader}</Typography>
            ) : (
              subheader
            ))}
        </Stack>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          {!!options?.length && <MenuOptionsIconButton options={options} />}
          <CloseIconButton onClick={onClose} />
        </Stack>
      </Container>
    </StyledBox>
  );
};

export default DialogHeader;
