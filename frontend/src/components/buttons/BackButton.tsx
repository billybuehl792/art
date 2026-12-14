import React from "react";
import { useCanGoBack, useNavigate, useRouter } from "@tanstack/react-router";
import {
  Box,
  Button,
  IconButton,
  Tooltip,
  type ButtonProps,
} from "@mui/material";
import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";

interface BackButtonProps extends Omit<ButtonProps, "children" | "onClick"> {
  label?: string | false;
}

const BackButton: React.FC<BackButtonProps> = ({
  label = "Back",
  ...props
}) => {
  /** Values */

  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();

  const title = label === false ? "Back" : label;
  const isIconButton = label === false;

  /** Callbacks */

  const handleBack = async () => {
    if (canGoBack) router.history.back();
    else await navigate({ to: "/" });
  };

  return (
    <Tooltip title={title}>
      <Box
        {...(isIconButton
          ? { component: IconButton, children: <ArrowBackIcon /> }
          : {
              component: Button,
              startIcon: <ArrowBackIcon />,
              children: title,
            })}
        aria-label={title}
        onClick={handleBack}
        {...props}
      />
    </Tooltip>
  );
};

export default BackButton;
