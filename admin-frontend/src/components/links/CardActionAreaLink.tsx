import { forwardRef } from "react";
import { createLink } from "@tanstack/react-router";
import CardActionArea, {
  type CardActionAreaProps,
} from "@mui/material/CardActionArea";

const CardActionAreaLink = createLink(
  forwardRef<HTMLAnchorElement, CardActionAreaProps>((props, ref) => (
    <CardActionArea ref={ref} component="a" {...props} />
  )),
);

export default CardActionAreaLink;
