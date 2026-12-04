import { forwardRef } from "react";
import { createLink } from "@tanstack/react-router";
import { Button, type ButtonProps } from "@mui/material";

const ButtonLink = createLink(
  forwardRef<HTMLAnchorElement, ButtonProps>((props, ref) => (
    <Button ref={ref} component="a" {...props} />
  )),
);

export default ButtonLink;
