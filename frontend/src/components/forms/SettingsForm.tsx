import React from "react";
import { useColorScheme } from "@mui/material/styles";
import {
  Divider,
  FormControlLabel,
  FormGroup,
  Stack,
  Tooltip,
  Typography,
  type StackProps,
  type SwitchProps,
} from "@mui/material";
import ColorModeSwitch from "../buttons/ColorModeSwitch";
import { truncateText } from "@/utils/sx";

const SettingsForm: React.FC<StackProps> = (props) => {
  /** Values */

  const colorMode = useColorScheme();
  const isDark = colorMode.mode === "dark";

  /** Callbacks */

  const handleThemeOnChange: SwitchProps["onChange"] = (_, checked) =>
    colorMode.setMode(checked ? "dark" : "light");

  return (
    <Stack spacing={2} divider={<Divider />} {...props}>
      <Typography variant="h3" sx={truncateText}>
        App Settings
      </Typography>
      <Stack>
        <FormGroup>
          <Tooltip title={`${isDark ? "Dark" : "Light"} mode enabled`}>
            <FormControlLabel
              label="Theme"
              control={
                <ColorModeSwitch
                  checked={isDark}
                  onChange={handleThemeOnChange}
                />
              }
              sx={{ alignSelf: "flex-start" }}
            />
          </Tooltip>
        </FormGroup>
      </Stack>
    </Stack>
  );
};

export default SettingsForm;
