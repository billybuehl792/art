import React from "react";
import { useColorScheme } from "@mui/material/styles";
import {
  FormControlLabel,
  FormGroup,
  Stack,
  Tooltip,
  type StackProps,
  type SwitchProps,
} from "@mui/material";
import ColorModeSwitch from "../buttons/ColorModeSwitch";

const SettingsForm: React.FC<StackProps> = (props) => {
  /** Values */

  const colorMode = useColorScheme();
  const isDark = colorMode.mode === "dark";

  /** Callbacks */

  const handleThemeOnChange: SwitchProps["onChange"] = (_, checked) =>
    colorMode.setMode(checked ? "dark" : "light");

  return (
    <Stack {...props}>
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
  );
};

export default SettingsForm;
