import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="static" elevation={2}>
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
          }}
        >
          Bag Learning Dashboard
        </Typography>

        <Button
          color="inherit"
          component={Link}
          to="/"
        >
          Dashboard
        </Button>

        <Button
          color="inherit"
          component={Link}
          to="/students"
        >
          Students
        </Button>

        <Button
          color="inherit"
          component={Link}
          to="/activities"
        >
          Activities
        </Button>


      </Toolbar>
    </AppBar>
  );
}

export default Navbar;