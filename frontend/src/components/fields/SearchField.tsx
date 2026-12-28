import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  styled,
  useForkRef,
  circularProgressClasses,
  inputAdornmentClasses,
  inputBaseClasses,
  outlinedInputClasses,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
  type TextFieldProps,
  type IconButtonProps,
} from "@mui/material";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { ControlIcons } from "@/constants/icons";

export interface SearchFieldProps extends Omit<
  TextFieldProps,
  "value" | "onChange"
> {
  value?: string;
  collapsible?: boolean;
  loading?: boolean;
  debounce?: number;
  maxLength?: number;
  onChange?: (value: string) => void;
}

const CollapsibleTextField = styled(TextField)(({ theme, value }) => {
  const width = { open: theme.spacing(24), closed: theme.spacing(5.25) };
  const border = `1px solid ${theme.palette.divider}`;
  const borderError = `1px solid ${theme.palette.error.main}`;
  const borderFocused = `2px solid ${
    theme.palette.mode === "light"
      ? theme.palette.common.black
      : theme.palette.common.white
  }`;

  return {
    [`> .${inputBaseClasses.root}`]: {
      width: value ? width.open : width.closed,
      height: width.closed,
      paddingLeft: 0,
      paddingRight: 0,
      borderRadius: 9999,
      cursor: "pointer",
      overflow: "hidden",
      transition: theme.transitions.create("width", {
        duration: theme.transitions.duration.shorter,
        easing: theme.transitions.easing.easeOut,
      }),
      ":after": {
        content: '""',
        position: "absolute",
        width: "100%",
        height: "100%",
        borderRadius: "inherit",
        backgroundColor: theme.palette.background.paper,
        zIndex: -1,
      },
      [`> .${inputBaseClasses.input}`]: { "::placeholder": { opacity: 0 } },
      [`> .${inputAdornmentClasses.positionStart}`]: {
        margin: theme.spacing(0, 1.5),
      },
      [`> .${inputAdornmentClasses.positionEnd}`]: {
        margin: theme.spacing(0, 1.25),
        [`> .${circularProgressClasses.root}`]: {
          marginRight: theme.spacing(0.5),
        },
      },
      [`> .${outlinedInputClasses.notchedOutline}`]: { border },
      ":hover:not(.Mui-focused):not(.Mui-error):not(.Mui-disabled)": {
        backgroundColor: theme.palette.action.hover,
        [`> .${outlinedInputClasses.notchedOutline}`]: { border },
      },
    },

    [`> .${inputBaseClasses.focused}`]: {
      width: width.open,
      [`> .${outlinedInputClasses.notchedOutline}`]: { border: borderFocused },
      [`> .${inputBaseClasses.input}`]: { "::placeholder": { opacity: 0.5 } },
    },
    [`> .${inputBaseClasses.error}`]: {
      [`> .${outlinedInputClasses.notchedOutline}`]: { border: borderError },
    },
    [`> .${inputBaseClasses.disabled}`]: {
      cursor: "default",
      [`> .${inputAdornmentClasses.positionStart}`]: {
        color: theme.palette.text.disabled,
      },
    },
  };
});

const SearchField: React.FC<SearchFieldProps> = ({
  inputRef,
  value: valueProp = "",
  collapsible,
  loading,
  disabled,
  debounce,
  maxLength = 25,
  onChange,
  onKeyDown,
  ...props
}) => {
  /** Values */

  const internalInputRef = useRef<HTMLInputElement>(null);
  const mergedInputRef = useForkRef(inputRef, internalInputRef);

  const [value, setValue] = useState(valueProp);
  const debouncedValue = useDebouncedValue(value, debounce);

  const FieldComponent = useMemo(
    () => (collapsible ? CollapsibleTextField : TextField),
    [collapsible],
  );

  /** Callbacks */

  const handleOnChange: TextFieldProps["onChange"] = (event) => {
    setValue(event.target.value);
  };

  const handleOnKeyDown: TextFieldProps["onKeyDown"] = (event) => {
    onKeyDown?.(event);
    if (event.key === "Escape" && !event.defaultPrevented)
      internalInputRef.current?.blur();
  };

  const handleOnMouseDown: TextFieldProps["onMouseDown"] = (event) => {
    event.preventDefault();
    internalInputRef.current?.focus();
  };

  const handleOnClose: IconButtonProps["onClick"] = (event) => {
    event.preventDefault();
    internalInputRef.current?.blur();
    setValue("");
  };

  /** Effects */

  useEffect(() => {
    if (debouncedValue !== valueProp) onChange?.(debouncedValue);
  }, [debouncedValue, valueProp, onChange]);

  return (
    <FieldComponent
      value={value}
      inputRef={mergedInputRef}
      type="search"
      size="small"
      placeholder="Search..."
      disabled={disabled}
      onChange={handleOnChange}
      onMouseDown={handleOnMouseDown}
      onKeyDown={handleOnKeyDown}
      {...props}
      slotProps={{
        ...props?.slotProps,
        htmlInput: {
          "aria-label": "Search",
          maxLength,
          ...props?.slotProps?.htmlInput,
        },
        input: {
          ...props?.slotProps?.input,
          startAdornment: (
            <InputAdornment position="start" disablePointerEvents>
              <ControlIcons.Search fontSize="small" color="inherit" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {loading && <CircularProgress size={12} />}
              <IconButton
                size="small"
                edge="end"
                aria-label="Clear search"
                disabled={disabled}
                onClick={handleOnClose}
              >
                <ControlIcons.Close fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
};

export default SearchField;
