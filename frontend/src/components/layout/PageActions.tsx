import { Paper, styled } from "@mui/material";

const PageActions = styled(Paper)(({ theme }) => ({
  position: "fixed",
  top: 0,
  right: 0,
  zIndex: theme.zIndex.appBar,
  margin: theme.spacing(1.5),
  [theme.breakpoints.down("sm")]: { top: theme.layout.appBar.height },
}));

export default PageActions;
