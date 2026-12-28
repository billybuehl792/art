import React from "react";
import {
  Grow,
  IconButton,
  Tooltip,
  useScrollTrigger,
  type IconButtonProps,
} from "@mui/material";
import { ControlIcons } from "@/constants/icons";
import { sxArray } from "@/utils/sx";

interface ScrollTopIconButtonProps extends IconButtonProps {
  target?: Node | Window | null;
  disableHysteresis?: boolean;
  threshold?: number;
}

const ScrollTopIconButton: React.FC<ScrollTopIconButtonProps> = ({
  target,
  threshold = 400,
  disableHysteresis = true,
  onClick,
  ...props
}) => {
  /** Values */

  const trigger = useScrollTrigger({
    target,
    threshold,
    disableHysteresis,
  });

  /** Callbacks */

  const handleOnClick: IconButtonProps["onClick"] = (event) => {
    if (onClick) onClick(event);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Grow in={trigger} mountOnEnter unmountOnExit>
      <Tooltip title="Back to top">
        <IconButton
          variant="outlined"
          aria-label="scroll top"
          onClick={handleOnClick}
          {...props}
          sx={sxArray(
            (theme) => ({
              ":after": {
                content: '""',
                position: "absolute",
                width: "100%",
                height: "100%",
                borderRadius: "inherit",
                backgroundColor: theme.palette.background.paper,
                zIndex: -1,
              },
            }),
            props?.sx,
          )}
        >
          <ControlIcons.Expand sx={{ transform: `rotate(180deg)` }} />
        </IconButton>
      </Tooltip>
    </Grow>
  );
};

export default ScrollTopIconButton;
