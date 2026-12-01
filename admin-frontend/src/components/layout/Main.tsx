import { styled } from "@mui/material/styles";

const Main = styled("main")(({ theme }) => ({
  position: "relative",
  top: theme.layout.appBarHeight,
  marginLeft: 0,
}));

export default Main;
