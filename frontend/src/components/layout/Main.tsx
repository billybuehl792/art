import { styled } from "@mui/material/styles";

const Main = styled("main")(({ theme }) => ({
  position: "relative",
  top: theme.layout.appBar.height,
  marginLeft: "var(--nav-panel-width)",
  paddingBottom: theme.layout.footer.height,
  transition: theme.transitions.create("margin-left"),
  [theme.breakpoints.up("sm")]: { top: 0 },
}));

export default Main;
