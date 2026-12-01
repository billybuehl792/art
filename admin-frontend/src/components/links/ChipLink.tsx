import { forwardRef } from "react";
import { createLink } from "@tanstack/react-router";
import { Chip, type ChipProps } from "@mui/material";

const ChipLink = createLink(
  forwardRef<HTMLAnchorElement, ChipProps>((props, ref) => (
    <Chip ref={ref} component="a" {...props} />
  )),
);

export default ChipLink;
