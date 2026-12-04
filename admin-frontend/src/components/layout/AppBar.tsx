import React, { type ReactNode } from "react";
import { styled } from "@mui/material/styles";
import {
  Container,
  Stack,
  type ContainerProps,
  type StackProps,
} from "@mui/material";
import MenuOptionsIconButton, {
  type MenuOptionsIconButtonProps,
} from "../buttons/MenuOptionsIconButton";
import type { MenuOption } from "@/types/basic";

const StyledStack = styled(Stack)(({ theme }) => ({
  position: "fixed",
  display: "flex",
  top: 0,
  left: 0,
  right: 0,
  height: theme.layout.appBarHeight,
  justifyContent: "center",
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  zIndex: theme.zIndex.appBar,
}));

interface AppBarProps extends Omit<StackProps, "title"> {
  title: ReactNode;
  options?: MenuOption[];
  startContent?: ReactNode;
  endContent?: ReactNode;
  bottomContent?: ReactNode;
  slotProps?: {
    container?: ContainerProps;
    options?: Partial<MenuOptionsIconButtonProps>;
  };
}

const AppBar: React.FC<AppBarProps> = ({
  title,
  options,
  startContent,
  endContent,
  bottomContent,
  slotProps,
  ...props
}) => {
  return (
    <StyledStack component="header" {...props}>
      <Container {...slotProps?.container}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ justifyContent: "space-between" }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", overflow: "hidden" }}
          >
            {title}
            {startContent}
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            {endContent}
            {!!options && (
              <MenuOptionsIconButton
                title="Menu"
                options={options}
                {...slotProps?.options}
              />
            )}
          </Stack>
        </Stack>
      </Container>
      {!!bottomContent && <Container disableGutters>{bottomContent}</Container>}
    </StyledStack>
  );
};

export default AppBar;
